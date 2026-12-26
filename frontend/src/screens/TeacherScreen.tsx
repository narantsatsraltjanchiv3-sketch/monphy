import type { TFunction } from 'i18next'
import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/useAuth'
import { Button } from '../components/Button'
import { Logo } from '../components/Logo'
import { Markdown } from '../components/Markdown'
import { ReportAnswer, type ReportContent } from '../components/ReportAnswer'
import { Tex } from '../components/Tex'
import { getFormula } from '../content/formulaRepo'
import { formulaTex, symbolTex } from '../content/formulaText'
import { getImage } from '../content/imageRepo'
import type { AiEngine } from '../ai/engine'
import { useAi } from '../ai/useAi'
import { apiEnabled } from '../lib/api'
import { budgetUsedUp, hasQuestionLimit, isMonthly, questionsLeft, useUsage } from '../lib/usage'
import { useOnline } from '../lib/useOnline'
import { imageFromFile, imageFromUrl } from '../teacher/imageData'
import { readTeacherLaunch } from '../teacher/launch'
import {
  ANSWER_STYLES,
  quickPrompt,
  TEACHER_GRADES,
  type Attachment,
  type ChatMsg,
  type Difficulty,
  type Lang,
  type QuickAction,
} from '../teacher/prompt'
import { useTeacherSettings } from '../teacher/settings'
import { useTeacherChat } from '../teacher/useTeacherChat'
import { pickSample } from '../visuals/samples'
import { VisualsPanel } from '../visuals/VisualsPanel'
import { ConnectGeminiScreen } from './ConnectGeminiScreen'

const MAX_PHOTOS = 3
const QUICK_ACTIONS: QuickAction[] = ['similar']
const DIFFICULTIES: Difficulty[] = ['easy', 'hard']

/** AI Teacher: MonPhy AI by default, or the student's own Gemini key. */
export function TeacherScreen() {
  const { t } = useTranslation()
  const ai = useAi()
  const { user } = useAuth()

  if (ai.status === 'loading') {
    return (
      <div role="status" className="flex items-center gap-3 text-muted">
        <span
          className="h-5 w-5 animate-spin rounded-full border-2 border-line border-t-accent"
          aria-hidden
        />
        {t('app.loading')}
      </div>
    )
  }
  if (ai.status !== 'ready' || !ai.engine || !user) {
    return (
      <div className="flex flex-col gap-4">
        {ai.monphyAvailable && (
          <section className="rounded-3xl border border-accent/30 bg-accent/5 p-5">
            <h2 className="text-lg font-semibold">{t('ai.monphyTitle')}</h2>
            <p className="mt-1 text-muted">{t('ai.monphyAbout')}</p>
            <Button className="mt-3" onClick={() => ai.choose('monphy')}>
              {t('ai.useMonphy')}
            </Button>
          </section>
        )}
        <p className="rounded-2xl border border-accent/30 bg-accent/5 p-4 font-medium">
          {t(ai.monphyAvailable ? 'ai.orOwnKey' : 'teacher.needKey')}
        </p>
        <ConnectGeminiScreen />
      </div>
    )
  }
  return <TeacherChat engine={ai.engine} userId={user.id} />
}

/** Errors about the MonPhy AI plan get a link to the plans. */
const PLAN_ERRORS = new Set(['limit', 'plan-required', 'free-cap', 'budget'])

function errorText(kind: string, t: TFunction, monthly = false) {
  if (kind === 'limit' && monthly) return t('gemini.errors.limitMonthly')
  return kind === 'empty'
    ? t('teacher.empty')
    : t(`gemini.errors.${kind}`, { defaultValue: t('gemini.errors.unknown') })
}

function AttachmentView({ a, onRemove }: { a: Attachment; onRemove?: () => void }) {
  const { t } = useTranslation()
  return (
    <div className="relative inline-flex max-w-full items-center gap-2 rounded-2xl border border-line bg-surface p-1.5 pr-3 text-ink">
      {a.kind === 'image' ? (
        <img
          src={`data:${a.mimeType};base64,${a.data}`}
          alt={a.title ?? t('teacher.photo')}
          className="h-14 w-14 rounded-xl object-cover"
        />
      ) : (
        <span className="max-w-56 overflow-x-auto px-2 py-1 text-sm">
          <Tex latex={a.latex} />
        </span>
      )}
      <span className="min-w-0 truncate text-sm font-medium">
        {a.kind === 'image' ? (a.title ?? t('teacher.photo')) : a.name}
      </span>
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          aria-label={t('teacher.removeAttachment')}
          className="ml-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-card text-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-accent"
        >
          ×
        </button>
      )}
    </div>
  )
}

function Message({
  m,
  last,
  streaming,
  onRetry,
  onAnimate,
  report,
  onReported,
  monthly,
}: {
  m: ChatMsg
  last: boolean
  streaming: boolean
  onRetry: () => void
  /** Turn this answer's problem into an animation. */
  onAnimate?: () => void
  /** What "Report a mistake" would send. Missing: no button. */
  report?: ReportContent
  onReported: () => void
  /** free plan: questions count per month */
  monthly?: boolean
}) {
  const { t } = useTranslation()
  const { signOut } = useAuth()
  const navigate = useNavigate()
  if (m.role === 'user') {
    return (
      <li className="flex flex-col items-end gap-2" aria-label={t('teacher.you')}>
        {m.attachments?.map((a, i) => (
          <AttachmentView key={i} a={a} />
        ))}
        {m.text && (
          <div className="max-w-[85%] rounded-3xl rounded-br-md bg-ink px-4 py-3 whitespace-pre-wrap text-white dark:bg-line dark:text-ink">
            {m.text}
          </div>
        )}
      </li>
    )
  }
  const live = last && streaming
  return (
    <li className="flex gap-2" aria-label={t('teacher.teacherName')}>
      <span className="mt-1 shrink-0">
        <Logo size={28} />
      </span>
      <div className="min-w-0 flex-1 rounded-3xl rounded-tl-md border border-line bg-surface px-4 py-3">
        {m.text ? (
          <Markdown text={m.text} />
        ) : (
          live && <span className="text-muted">{t('teacher.thinking')}</span>
        )}
        {live && m.text && <span className="typing-cursor ml-0.5 text-accent" aria-hidden />}
        {onAnimate && !live && m.text && !m.error && (
          <button
            type="button"
            onClick={onAnimate}
            className="mt-3 inline-flex min-h-9 items-center gap-1.5 rounded-full border border-accent/40 bg-accent/5 px-3 text-sm font-semibold text-accent hover:border-accent focus-visible:outline-2 focus-visible:outline-accent"
          >
            <span aria-hidden>▶</span>
            {t('teacher.animateThis')}
          </button>
        )}
        {report && !live && m.text && !m.error && (
          <div>
            <ReportAnswer content={report} sent={!!m.reported} onSent={onReported} />
          </div>
        )}
        {m.error && (
          <div role="alert" className="mt-2 rounded-2xl bg-accent/5 p-3">
            <p>
              {errorText(m.error, t, monthly)}
              {PLAN_ERRORS.has(m.error) && (
                <>
                  {' '}
                  <Link to="/plans" className="font-semibold text-accent underline">
                    {t('plans.link')}
                  </Link>
                </>
              )}
            </p>
            {m.error === 'signin' ? (
              <Button
                className="mt-2 min-h-10"
                onClick={() => {
                  signOut()
                  navigate('/welcome')
                }}
              >
                {t('teacher.signInAgain')}
              </Button>
            ) : (
              last &&
              !streaming && (
                <Button variant="secondary" className="mt-2 min-h-10" onClick={onRetry}>
                  {t('teacher.retry')}
                </Button>
              )
            )}
          </div>
        )}
      </div>
    </li>
  )
}

function TeacherChat({ engine, userId }: { engine: AiEngine; userId: string }) {
  const { t, i18n } = useTranslation()
  const lang: Lang = i18n.resolvedLanguage === 'en' ? 'en' : 'mn'
  const online = useOnline()
  const location = useLocation()
  const navigate = useNavigate()
  const { grade, difficulty, style, change } = useTeacherSettings()
  const chat = useTeacherChat({ userId, engine, lang, grade, difficulty, style })
  const monphy = engine.source === 'monphy'
  const usage = useUsage(monphy)
  const monthUsedUp = monphy && !!usage && budgetUsedUp(usage)
  const outOfQuestions = monphy && !!usage && (questionsLeft(usage) === 0 || monthUsedUp)

  const reportFor = (i: number): ReportContent => {
    const asked = chat.messages
      .slice(0, i)
      .filter((x) => x.role === 'user')
      .pop()
    return {
      grade,
      style,
      photo: !!asked?.attachments?.some((a) => a.kind === 'image'),
      question: asked?.text ?? '',
      answer: chat.messages[i].text,
    }
  }

  const [text, setText] = useState('')
  const [pending, setPending] = useState<Attachment[]>([])
  const [attaching, setAttaching] = useState(false)
  const [notice, setNotice] = useState<string | null>(null)
  const [confirmClear, setConfirmClear] = useState(false)
  const [visualTopic, setVisualTopic] = useState<string | null>(null)
  const [visualMode, setVisualMode] = useState<'animation' | undefined>(undefined)

  /** The problem behind answer number `i`: the student's question, or the answer if it was only a photo. */
  const animateAnswer = (i: number) => {
    const question = chat.messages
      .slice(0, i)
      .reverse()
      .find((x) => x.role === 'user')
    const topic = (question?.text.trim() || chat.messages[i].text).slice(0, 480)
    setVisualMode('animation')
    setVisualTopic(topic)
  }
  const fileInput = useRef<HTMLInputElement>(null)
  const bottom = useRef<HTMLDivElement>(null)

  // Opened from an image or a formula: attach it
  useEffect(() => {
    const launch = readTeacherLaunch(location.state)
    if (!launch) return
    navigate(location.pathname, { replace: true, state: null })
    const l = (x: { mn: string; en: string }) => x[lang]
    const run = async () => {
      setAttaching(true)
      try {
        if (launch.kind === 'formula') {
          const f = await getFormula(launch.formulaId)
          if (f)
            setPending([
              {
                kind: 'formula',
                formulaId: f.id,
                name: l(f.name),
                latex: formulaTex(f, lang),
                symbols: f.variables.map(
                  (v) =>
                    `$${symbolTex(v, lang)}$ — ${l(v.meaning)}${v.unit.en !== '—' ? ` (${l(v.unit)})` : ''}`,
                ),
              },
            ])
        } else {
          const img = await getImage(launch.imageId)
          if (img)
            setPending([
              {
                kind: 'image',
                ...(await imageFromUrl(img.src)),
                title: l(img.title),
                caption: l(img.description),
              },
            ])
        }
      } catch {
        setNotice(t('teacher.photoFailed'))
      } finally {
        setAttaching(false)
      }
    }
    void run()
  }, [location.state, location.pathname, navigate, lang, t])

  // Keep the newest message in view
  useEffect(() => {
    bottom.current?.scrollIntoView?.({ block: 'end', behavior: 'smooth' })
  }, [chat.messages])

  const canSend = online && chat.loaded && !chat.streaming && !attaching && !outOfQuestions
  const submit = (message: string) => {
    if (!canSend || (!message.trim() && !pending.length)) return
    void chat.send(message, pending)
    setText('')
    setPending([])
    setNotice(null)
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    submit(text)
  }

  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault()
      submit(text)
    }
  }

  const onPickPhoto = async (files: FileList | null) => {
    if (!files?.length) return
    const photos = pending.filter((a) => a.kind === 'image').length
    if (photos + files.length > MAX_PHOTOS) {
      setNotice(t('teacher.tooManyPhotos'))
      return
    }
    setAttaching(true)
    setNotice(null)
    try {
      const added: Attachment[] = []
      for (const f of Array.from(files)) added.push({ kind: 'image', ...(await imageFromFile(f)) })
      setPending((p) => [...p, ...added])
    } catch {
      setNotice(t('teacher.photoFailed'))
    } finally {
      setAttaching(false)
      if (fileInput.current) fileInput.current.value = ''
    }
  }

  const segBtn = (active: boolean) =>
    `min-h-9 rounded-full px-3 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-accent ${active ? 'bg-ink text-surface' : 'text-muted hover:text-ink'}`

  return (
    <div className="flex min-h-[calc(100svh-11rem)] flex-col">
      {/* Header: level settings + delete */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2">
          <h1 className="text-3xl font-bold tracking-tight">{t('teacher.title')}</h1>
          {chat.messages.length > 0 &&
            (confirmClear ? (
              <div
                className="flex items-center gap-1"
                role="group"
                aria-label={t('teacher.confirmDelete')}
              >
                <span className="mr-1 hidden text-sm text-muted sm:inline">
                  {t('teacher.confirmDelete')}
                </span>
                <Button
                  variant="ghost"
                  className="min-h-10 px-3 text-accent"
                  onClick={() => void chat.clear().then(() => setConfirmClear(false))}
                >
                  {t('teacher.yesDelete')}
                </Button>
                <Button
                  variant="ghost"
                  className="min-h-10 px-3"
                  onClick={() => setConfirmClear(false)}
                >
                  {t('teacher.cancel')}
                </Button>
              </div>
            ) : (
              <Button
                variant="ghost"
                className="min-h-10 px-3 text-sm text-muted"
                onClick={() => setConfirmClear(true)}
              >
                {t('teacher.deleteHistory')}
              </Button>
            ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <label className="sr-only" htmlFor="teacher-grade">
            {t('teacher.grade')}
          </label>
          <select
            id="teacher-grade"
            value={grade}
            onChange={(e) => change({ grade: Number(e.target.value) as typeof grade })}
            className="min-h-10 rounded-full border border-line bg-surface px-3 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-accent"
          >
            {TEACHER_GRADES.map((g) => (
              <option key={g} value={g}>
                {t('images.grade', { grade: g })}
              </option>
            ))}
          </select>
          <div
            role="group"
            aria-label={t('teacher.difficulty')}
            className="inline-flex rounded-full border border-line bg-surface p-0.5"
          >
            {DIFFICULTIES.map((d) => (
              <button
                key={d}
                type="button"
                aria-pressed={difficulty === d}
                className={segBtn(difficulty === d)}
                onClick={() => change({ difficulty: d })}
              >
                {t(`teacher.${d}`)}
              </button>
            ))}
          </div>
          {monphy && usage && hasQuestionLimit(usage) && (
            <Link
              to="/plans"
              className="ml-auto min-h-10 content-center rounded-full border border-line bg-surface px-3 text-sm font-semibold hover:border-neutral-400 focus-visible:outline-2 focus-visible:outline-accent"
              aria-label={t(
                isMonthly(usage) ? 'usage.questionsLeftLongMonthly' : 'usage.questionsLeftLong',
                {
                  left: questionsLeft(usage),
                  limit: usage.questions.limit,
                },
              )}
            >
              {t('usage.questionsLeft', {
                left: questionsLeft(usage),
                limit: usage.questions.limit,
              })}
            </Link>
          )}
        </div>
        <div
          role="group"
          aria-label={t('teacher.styleLabel')}
          className="flex w-full rounded-full border border-line bg-surface p-0.5 sm:w-fit"
        >
          {ANSWER_STYLES.map((st) => (
            <button
              key={st}
              type="button"
              aria-pressed={style === st}
              className={`flex-1 whitespace-nowrap sm:flex-none ${segBtn(style === st)}`}
              onClick={() => change({ style: st })}
              title={t(`teacher.styleHints.${st}`)}
            >
              {t(`teacher.styles.${st}`)}
            </button>
          ))}
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 py-5">
        {chat.loaded && chat.messages.length === 0 && (
          <div className="flex flex-col items-center gap-3 py-6 text-center">
            <Logo size={56} />
            <p className="text-xl font-semibold">{t('teacher.greeting')}</p>
            <p className="max-w-sm text-balance text-muted">{t('teacher.intro')}</p>
            <p className="text-xs text-muted">{t('teacher.historyNote')}</p>
            <div className="mt-2 flex flex-col gap-2">
              {(['example1', 'example2', 'example3'] as const).map((k) => (
                <button
                  key={k}
                  type="button"
                  disabled={!canSend}
                  onClick={() => submit(t(`teacher.${k}`))}
                  className="rounded-2xl border border-line bg-card px-4 py-2 text-left hover:border-neutral-300 focus-visible:outline-2 focus-visible:outline-accent disabled:opacity-50"
                >
                  {t(`teacher.${k}`)}
                </button>
              ))}
            </div>
          </div>
        )}
        <ol className="flex flex-col gap-4" aria-live="polite" aria-busy={chat.streaming}>
          {chat.messages.map((m, i) => (
            <Message
              key={m.id}
              m={m}
              monthly={!!usage && isMonthly(usage)}
              last={i === chat.messages.length - 1}
              streaming={chat.streaming}
              onRetry={() => void chat.retry()}
              onAnimate={m.role === 'model' ? () => animateAnswer(i) : undefined}
              report={m.role === 'model' && apiEnabled() ? reportFor(i) : undefined}
              onReported={() => chat.markReported(m.id)}
            />
          ))}
        </ol>
        <div ref={bottom} />
      </div>

      {/* Composer, kept above the bottom navigation */}
      <div className="sticky bottom-[calc(4rem+env(safe-area-inset-bottom))] -mx-4 border-t border-line bg-surface/95 px-4 pt-2 pb-3 backdrop-blur">
        {!online && (
          <p
            role="status"
            className="mb-2 rounded-xl bg-amber-50 dark:bg-amber-950/40 px-3 py-2 text-sm text-amber-900 dark:text-amber-200"
          >
            {t('teacher.offline')}
          </p>
        )}
        {outOfQuestions && (
          <p role="status" className="mb-2 rounded-xl bg-accent/5 px-3 py-2 text-sm">
            {t(
              monthUsedUp
                ? 'usage.outMonth'
                : usage && isMonthly(usage)
                  ? 'usage.outMonthly'
                  : 'usage.outToday',
            )}{' '}
            <Link to="/plans" className="font-semibold text-accent underline">
              {t('plans.link')}
            </Link>
          </p>
        )}
        {notice && (
          <p role="alert" className="mb-2 rounded-xl bg-accent/5 px-3 py-2 text-sm">
            {notice}
          </p>
        )}

        <div
          role="group"
          aria-label={t('teacher.quickLabel')}
          className="-mx-4 mb-2 flex gap-2 overflow-x-auto px-4 pb-1"
        >
          <button
            type="button"
            onClick={() => {
              const lastQuestion =
                [...chat.messages].reverse().find((m) => m.role === 'user' && m.text)?.text ?? ''
              setVisualMode(undefined)
              setVisualTopic(text.trim() || lastQuestion)
            }}
            className="min-h-9 shrink-0 rounded-full border border-accent/40 bg-accent/5 px-3 text-sm font-semibold whitespace-nowrap text-accent hover:border-accent focus-visible:outline-2 focus-visible:outline-accent"
          >
            {t('visuals.visualize')}
          </button>
          {QUICK_ACTIONS.map((a) => (
            <button
              key={a}
              type="button"
              disabled={!canSend}
              onClick={() => submit(quickPrompt(a, lang, text))}
              className="min-h-9 shrink-0 rounded-full border border-line bg-surface px-3 text-sm font-medium whitespace-nowrap hover:border-neutral-400 focus-visible:outline-2 focus-visible:outline-accent disabled:opacity-50"
            >
              {t(`teacher.quick.${a}`)}
            </button>
          ))}
        </div>

        {(pending.length > 0 || attaching) && (
          <div className="mb-2 flex flex-wrap gap-2">
            {pending.map((a, i) => (
              <AttachmentView
                key={i}
                a={a}
                onRemove={() => setPending((p) => p.filter((_, j) => j !== i))}
              />
            ))}
            {attaching && (
              <span className="self-center text-sm text-muted">{t('teacher.attaching')}</span>
            )}
          </div>
        )}

        <form onSubmit={onSubmit} className="flex items-end gap-2">
          <input
            ref={fileInput}
            type="file"
            accept="image/*"
            multiple
            hidden
            onChange={(e) => void onPickPhoto(e.target.files)}
            data-testid="photo-input"
          />
          <button
            type="button"
            onClick={() => fileInput.current?.click()}
            disabled={chat.streaming || attaching}
            aria-label={t('teacher.attachPhoto')}
            title={t('teacher.attachPhoto')}
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-line text-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-accent disabled:opacity-50"
          >
            <svg
              aria-hidden
              viewBox="0 0 24 24"
              width="22"
              height="22"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 8h3l2-3h6l2 3h3v11H4z" />
              <circle cx="12" cy="13" r="3.5" />
            </svg>
          </button>
          <label htmlFor="teacher-input" className="sr-only">
            {t('teacher.inputLabel')}
          </label>
          <textarea
            id="teacher-input"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={onKeyDown}
            rows={1}
            placeholder={t('teacher.placeholder')}
            className="max-h-40 min-h-12 flex-1 resize-none rounded-2xl border border-line bg-surface px-4 py-3 [field-sizing:content] focus-visible:outline-2 focus-visible:outline-accent"
          />
          {chat.streaming ? (
            <button
              type="button"
              onClick={chat.stop}
              aria-label={t('teacher.stop')}
              title={t('teacher.stop')}
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-ink hover:border-neutral-400 focus-visible:outline-2 focus-visible:outline-accent"
            >
              <span aria-hidden className="h-4 w-4 rounded-sm bg-current" />
            </button>
          ) : (
            <button
              type="submit"
              disabled={!canSend || (!text.trim() && !pending.length)}
              aria-label={t('teacher.send')}
              title={t('teacher.send')}
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent-fill text-white hover:bg-accent-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:bg-card disabled:text-neutral-400"
            >
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                width="22"
                height="22"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 19V5M5 12l7-7 7 7" />
              </svg>
            </button>
          )}
        </form>
        <p className="mt-1.5 text-center text-xs text-muted">{t('teacher.disclaimer')}</p>
      </div>

      {visualTopic !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t('visuals.title')}
          className="fixed inset-0 z-40 overflow-y-auto bg-surface"
        >
          <div className="mx-auto flex max-w-3xl flex-col gap-4 px-4 pt-[calc(1rem+env(safe-area-inset-top))] pb-[calc(2rem+env(safe-area-inset-bottom))]">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold tracking-tight">{t('visuals.title')}</h2>
              <Button
                variant="secondary"
                className="min-h-10 px-4"
                onClick={() => setVisualTopic(null)}
              >
                {t('visuals.close')}
              </Button>
            </div>
            <VisualsPanel
              topic={visualTopic}
              suggestedSample={pickSample(visualTopic)}
              initialMode={visualMode}
            />
          </div>
        </div>
      )}
    </div>
  )
}
