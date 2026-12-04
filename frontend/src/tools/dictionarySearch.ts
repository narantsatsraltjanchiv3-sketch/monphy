import { type DictTopic, type Term, TERMS } from '../content/dictionary'

/** Lower-case, no accents/punctuation, so "Кинетик" matches "кинетик" and "Archimedes'" matches "archimedes". */
const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ'’.,()-]/g, '')
    .replace(/ё/g, 'е')

export function searchTerms(query: string, topic: DictTopic | 'all' = 'all'): Term[] {
  const q = norm(query.trim())
  const inTopic = TERMS.filter((x) => topic === 'all' || x.topic === topic)
  if (!q) return inTopic
  const starts: Term[] = []
  const contains: Term[] = []
  for (const x of inTopic) {
    const names = [norm(x.mn), norm(x.en)]
    if (names.some((n) => n.startsWith(q))) starts.push(x)
    else if (names.some((n) => n.includes(q)) || norm(`${x.def.mn} ${x.def.en}`).includes(q))
      contains.push(x)
  }
  return [...starts, ...contains]
}
