/** SI units reference table shown on the Formulas page. */
type L = { mn: string; en: string }

export type SiUnit = {
  quantity: L
  /** symbol of the quantity, LaTeX */
  q: string
  name: L
  symbol: L
  /** how it is made from other units */
  base?: L
}

export const SI_BASE: SiUnit[] = [
  {
    quantity: { mn: 'Урт', en: 'Length' },
    q: 'l',
    name: { mn: 'метр', en: 'metre' },
    symbol: { mn: 'м', en: 'm' },
  },
  {
    quantity: { mn: 'Масс', en: 'Mass' },
    q: 'm',
    name: { mn: 'килограмм', en: 'kilogram' },
    symbol: { mn: 'кг', en: 'kg' },
  },
  {
    quantity: { mn: 'Хугацаа', en: 'Time' },
    q: 't',
    name: { mn: 'секунд', en: 'second' },
    symbol: { mn: 'с', en: 's' },
  },
  {
    quantity: { mn: 'Гүйдлийн хүч', en: 'Electric current' },
    q: 'I',
    name: { mn: 'ампер', en: 'ampere' },
    symbol: { mn: 'А', en: 'A' },
  },
  {
    quantity: { mn: 'Температур', en: 'Temperature' },
    q: 'T',
    name: { mn: 'кельвин', en: 'kelvin' },
    symbol: { mn: 'К', en: 'K' },
  },
  {
    quantity: { mn: 'Бодисын тоо хэмжээ', en: 'Amount of substance' },
    q: '\\nu',
    name: { mn: 'моль', en: 'mole' },
    symbol: { mn: 'моль', en: 'mol' },
  },
  {
    quantity: { mn: 'Гэрлийн хүч', en: 'Luminous intensity' },
    q: 'I_v',
    name: { mn: 'кандела', en: 'candela' },
    symbol: { mn: 'кд', en: 'cd' },
  },
]

export const SI_DERIVED: SiUnit[] = [
  {
    quantity: { mn: 'Хүч', en: 'Force' },
    q: 'F',
    name: { mn: 'ньютон', en: 'newton' },
    symbol: { mn: 'Н', en: 'N' },
    base: { mn: 'кг·м/с²', en: 'kg·m/s²' },
  },
  {
    quantity: { mn: 'Даралт', en: 'Pressure' },
    q: 'p',
    name: { mn: 'паскаль', en: 'pascal' },
    symbol: { mn: 'Па', en: 'Pa' },
    base: { mn: 'Н/м²', en: 'N/m²' },
  },
  {
    quantity: { mn: 'Ажил, энерги', en: 'Work, energy' },
    q: 'A,\\ E',
    name: { mn: 'жоуль', en: 'joule' },
    symbol: { mn: 'Ж', en: 'J' },
    base: { mn: 'Н·м', en: 'N·m' },
  },
  {
    quantity: { mn: 'Чадал', en: 'Power' },
    q: 'N',
    name: { mn: 'ватт', en: 'watt' },
    symbol: { mn: 'Вт', en: 'W' },
    base: { mn: 'Ж/с', en: 'J/s' },
  },
  {
    quantity: { mn: 'Давтамж', en: 'Frequency' },
    q: '\\nu',
    name: { mn: 'герц', en: 'hertz' },
    symbol: { mn: 'Гц', en: 'Hz' },
    base: { mn: 'с⁻¹', en: 's⁻¹' },
  },
  {
    quantity: { mn: 'Цахилгаан цэнэг', en: 'Electric charge' },
    q: 'q',
    name: { mn: 'кулон', en: 'coulomb' },
    symbol: { mn: 'Кл', en: 'C' },
    base: { mn: 'А·с', en: 'A·s' },
  },
  {
    quantity: { mn: 'Хүчдэл', en: 'Voltage' },
    q: 'U',
    name: { mn: 'вольт', en: 'volt' },
    symbol: { mn: 'В', en: 'V' },
    base: { mn: 'Ж/Кл', en: 'J/C' },
  },
  {
    quantity: { mn: 'Эсэргүүцэл', en: 'Resistance' },
    q: 'R',
    name: { mn: 'ом', en: 'ohm' },
    symbol: { mn: 'Ом', en: 'Ω' },
    base: { mn: 'В/А', en: 'V/A' },
  },
  {
    quantity: { mn: 'Цахилгаан багтаамж', en: 'Capacitance' },
    q: 'C',
    name: { mn: 'фарад', en: 'farad' },
    symbol: { mn: 'Ф', en: 'F' },
    base: { mn: 'Кл/В', en: 'C/V' },
  },
  {
    quantity: { mn: 'Соронзон индукц', en: 'Magnetic induction' },
    q: 'B',
    name: { mn: 'тесла', en: 'tesla' },
    symbol: { mn: 'Тл', en: 'T' },
    base: { mn: 'Н/(А·м)', en: 'N/(A·m)' },
  },
  {
    quantity: { mn: 'Соронзон урсгал', en: 'Magnetic flux' },
    q: '\\Phi',
    name: { mn: 'вебер', en: 'weber' },
    symbol: { mn: 'Вб', en: 'Wb' },
    base: { mn: 'Тл·м²', en: 'T·m²' },
  },
  {
    quantity: { mn: 'Индукцлэл', en: 'Inductance' },
    q: 'L',
    name: { mn: 'генри', en: 'henry' },
    symbol: { mn: 'Гн', en: 'H' },
    base: { mn: 'Вб/А', en: 'Wb/A' },
  },
  {
    quantity: { mn: 'Цацраг идэвхт байдал', en: 'Activity (radioactive)' },
    q: 'A',
    name: { mn: 'беккерель', en: 'becquerel' },
    symbol: { mn: 'Бк', en: 'Bq' },
    base: { mn: 'с⁻¹', en: 's⁻¹' },
  },
  {
    quantity: { mn: 'Шингээсэн тун', en: 'Absorbed dose' },
    q: 'D',
    name: { mn: 'грей', en: 'gray' },
    symbol: { mn: 'Гр', en: 'Gy' },
    base: { mn: 'Ж/кг', en: 'J/kg' },
  },
]

export type SiPrefix = { name: L; symbol: L; power: number }

export const SI_PREFIXES: SiPrefix[] = [
  { name: { mn: 'тера', en: 'tera' }, symbol: { mn: 'Т', en: 'T' }, power: 12 },
  { name: { mn: 'гига', en: 'giga' }, symbol: { mn: 'Г', en: 'G' }, power: 9 },
  { name: { mn: 'мега', en: 'mega' }, symbol: { mn: 'М', en: 'M' }, power: 6 },
  { name: { mn: 'кило', en: 'kilo' }, symbol: { mn: 'к', en: 'k' }, power: 3 },
  { name: { mn: 'гекто', en: 'hecto' }, symbol: { mn: 'г', en: 'h' }, power: 2 },
  { name: { mn: 'деци', en: 'deci' }, symbol: { mn: 'д', en: 'd' }, power: -1 },
  { name: { mn: 'санти', en: 'centi' }, symbol: { mn: 'с', en: 'c' }, power: -2 },
  { name: { mn: 'милли', en: 'milli' }, symbol: { mn: 'м', en: 'm' }, power: -3 },
  { name: { mn: 'микро', en: 'micro' }, symbol: { mn: 'мк', en: 'µ' }, power: -6 },
  { name: { mn: 'нано', en: 'nano' }, symbol: { mn: 'н', en: 'n' }, power: -9 },
  { name: { mn: 'пико', en: 'pico' }, symbol: { mn: 'п', en: 'p' }, power: -12 },
]
