/** English SI unit symbols → Mongolian school notation. */
const UNIT_MN: Record<string, string> = {
  m: 'м',
  s: 'с',
  kg: 'кг',
  g: 'г',
  N: 'Н',
  J: 'Дж',
  W: 'Вт',
  Pa: 'Па',
  K: 'К',
  mol: 'моль',
  A: 'А',
  V: 'В',
  Ω: 'Ом',
  C: 'Кл',
  T: 'Тл',
  Wb: 'Вб',
  H: 'Гн',
  F: 'Ф',
  Hz: 'Гц',
  rad: 'рад',
  eV: 'эВ',
  MeV: 'МэВ',
  '°C': '°C',
  dpt: 'дптр',
  u: 'а.м.н',
}

export function unitMn(en: string): string {
  if (en === '—') return '—'
  return en.replace(/°C|[A-Za-zΩ]+/g, (token) => {
    const mn = UNIT_MN[token]
    if (mn === undefined) throw new Error(`Unknown unit "${token}" in "${en}"`)
    return mn
  })
}
