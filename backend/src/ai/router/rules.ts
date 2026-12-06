/** Fixed rules that don't need the model (LABELING.md rule 4). */

// a) b) c) d) e) · A. B. C. D. E. · А) Б) В) Г) Д) · а. б. в. г. д. → position 0–4
const CHOICE = /(?:^|[\s(])([a-eA-Eа-дА-Д])[).]/gu
const POSITION: Record<string, number> = { a: 0, b: 1, c: 2, d: 3, e: 4, а: 0, б: 1, в: 2, г: 3, д: 4 }

/** At least 3 different answer choices (A, B, C …) → a test question. */
export function isMultipleChoice(text: string): boolean {
  const seen = new Set<number>()
  for (const m of text.matchAll(CHOICE)) {
    const pos = POSITION[m[1].toLowerCase()]
    if (pos !== undefined) seen.add(pos)
  }
  return seen.size >= 3
}
