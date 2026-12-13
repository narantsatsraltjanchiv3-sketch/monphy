import { useTranslation } from 'react-i18next'
import { Navigate, useParams } from 'react-router-dom'
import { BackLink } from '../../components/BackLink'
import { VideoGrid, VideoPlayer } from '../../components/VideoGallery'
import { getAnimationLessons } from '../../content/animations'
import { isGrade, type Grade } from '../../content/types'
import { useAsync } from '../../lib/useAsync'
import { useLocalized } from '../../lib/useLocalized'

/** /images/:grade/animations/:lessonId/:animationId? — one lesson's animations and the player. */
export function AnimationsScreen() {
  const { grade: raw, lessonId = '' } = useParams()
  const grade = Number(raw)
  if (!isGrade(grade)) return <Navigate to="/images" replace />
  return <LessonAnimations grade={grade} lessonId={lessonId} />
}

function LessonAnimations({ grade, lessonId }: { grade: Grade; lessonId: string }) {
  const { t } = useTranslation()
  const l = useLocalized()
  const { animationId } = useParams()
  const lessons = useAsync(`animations:${grade}`, () => getAnimationLessons(grade))
  const lesson = lessons.data?.find((x) => x.id === lessonId)
  const basePath = `/images/${grade}/animations/${lessonId}`

  if (lessons.data && !lesson) return <Navigate to={`/images/${grade}`} replace />

  return (
    <div className="flex flex-col gap-4">
      <BackLink to={`/images/${grade}`} label={t('images.grade', { grade })} />
      {lesson && (
        <>
          <h1 className="text-3xl font-bold tracking-tight">
            <span className="text-muted">{lesson.id}</span> {l(lesson.title)}
          </h1>

          <VideoGrid items={lesson.items} basePath={basePath} />

          {animationId && (
            <VideoPlayer items={lesson.items} basePath={basePath} key={animationId} />
          )}
        </>
      )}
    </div>
  )
}
