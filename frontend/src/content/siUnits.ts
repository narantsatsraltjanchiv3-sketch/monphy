/** SI units reference table shown on the Formulas page. */
type L = { mn: string; en: string }

export type SiUnit = {
  quantity: L
  /** symbol of the quantity, LaTeX */
  q: string
  name: L
  symbol: L
  /** how it is made from other units (shown after "=") */
  base?: L
  /** a relation shown as it is, e.g. T = t + 273 K */
  rel?: L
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
  {
    quantity: { mn: 'Эквивалент тун', en: 'Equivalent dose' },
    q: 'H',
    name: { mn: 'зиверт', en: 'sievert' },
    symbol: { mn: 'Зв', en: 'Sv' },
    base: { mn: 'Ж/кг', en: 'J/kg' },
  },
]

/** Common units with no name of their own, made from base units. */
export const SI_COMMON: SiUnit[] = [
  {
    quantity: { mn: 'Хурд', en: 'Speed, velocity' },
    q: 'v',
    name: { mn: 'метр секундэд', en: 'metre per second' },
    symbol: { mn: 'м/с', en: 'm/s' },
  },
  {
    quantity: { mn: 'Хурдатгал', en: 'Acceleration' },
    q: 'a',
    name: { mn: 'метр секунд квадратад', en: 'metre per second squared' },
    symbol: { mn: 'м/с²', en: 'm/s²' },
  },
  {
    quantity: { mn: 'Талбай', en: 'Area' },
    q: 'S',
    name: { mn: 'квадрат метр', en: 'square metre' },
    symbol: { mn: 'м²', en: 'm²' },
  },
  {
    quantity: { mn: 'Эзэлхүүн', en: 'Volume' },
    q: 'V',
    name: { mn: 'куб метр', en: 'cubic metre' },
    symbol: { mn: 'м³', en: 'm³' },
  },
  {
    quantity: { mn: 'Нягт', en: 'Density' },
    q: '\\rho',
    name: { mn: 'килограмм куб метрт', en: 'kilogram per cubic metre' },
    symbol: { mn: 'кг/м³', en: 'kg/m³' },
  },
  {
    quantity: { mn: 'Импульс', en: 'Momentum' },
    q: 'p',
    name: { mn: 'килограмм·метр секундэд', en: 'kilogram metre per second' },
    symbol: { mn: 'кг·м/с', en: 'kg·m/s' },
    base: { mn: 'Н·с', en: 'N·s' },
  },
  {
    quantity: { mn: 'Хүчний момент', en: 'Torque' },
    q: 'M',
    name: { mn: 'ньютон·метр', en: 'newton metre' },
    symbol: { mn: 'Н·м', en: 'N·m' },
  },
  {
    quantity: { mn: 'Пүршний хатуулаг', en: 'Spring constant' },
    q: 'k',
    name: { mn: 'ньютон метрт', en: 'newton per metre' },
    symbol: { mn: 'Н/м', en: 'N/m' },
  },
  {
    quantity: { mn: 'Хавтгай өнцөг', en: 'Plane angle' },
    q: '\\varphi',
    name: { mn: 'радиан', en: 'radian' },
    symbol: { mn: 'рад', en: 'rad' },
  },
  {
    quantity: { mn: 'Өнцөг хурд', en: 'Angular velocity' },
    q: '\\omega',
    name: { mn: 'радиан секундэд', en: 'radian per second' },
    symbol: { mn: 'рад/с', en: 'rad/s' },
  },
  {
    quantity: { mn: 'Хувийн дулаан багтаамж', en: 'Specific heat capacity' },
    q: 'c',
    name: { mn: 'жоуль килограмм·кельвинд', en: 'joule per kilogram kelvin' },
    symbol: { mn: 'Ж/(кг·К)', en: 'J/(kg·K)' },
    base: { mn: 'Ж/(кг·°С)', en: 'J/(kg·°C)' },
  },
  {
    quantity: { mn: 'Хайлах, уурших хувийн дулаан', en: 'Specific latent heat' },
    q: '\\lambda,\\ L',
    name: { mn: 'жоуль килограммд', en: 'joule per kilogram' },
    symbol: { mn: 'Ж/кг', en: 'J/kg' },
  },
  {
    quantity: { mn: 'Цахилгаан орны хүчлэг', en: 'Electric field strength' },
    q: 'E',
    name: { mn: 'ньютон кулонд', en: 'newton per coulomb' },
    symbol: { mn: 'Н/Кл', en: 'N/C' },
    base: { mn: 'В/м', en: 'V/m' },
  },
  {
    quantity: { mn: 'Хувийн эсэргүүцэл', en: 'Resistivity' },
    q: '\\rho',
    name: { mn: 'ом·метр', en: 'ohm metre' },
    symbol: { mn: 'Ом·м', en: 'Ω·m' },
  },
  {
    quantity: { mn: 'Линзний оптик хүч', en: 'Optical power of a lens' },
    q: 'D',
    name: { mn: 'диоптр', en: 'dioptre' },
    symbol: { mn: 'дптр', en: 'D' },
    base: { mn: 'м⁻¹', en: 'm⁻¹' },
  },
]

/** Units outside SI that school problems use, with their value in SI. */
export const NON_SI: SiUnit[] = [
  {
    quantity: { mn: 'Масс', en: 'Mass' },
    q: 'm',
    name: { mn: 'тонн', en: 'tonne' },
    symbol: { mn: 'т', en: 't' },
    base: { mn: '1000 кг', en: '1000 kg' },
  },
  {
    quantity: { mn: 'Масс', en: 'Mass' },
    q: 'm',
    name: { mn: 'атомын масс нэгж', en: 'atomic mass unit' },
    symbol: { mn: 'а.м.н', en: 'u' },
    base: { mn: '1,66·10⁻²⁷ кг', en: '1.66·10⁻²⁷ kg' },
  },
  {
    quantity: { mn: 'Эзэлхүүн', en: 'Volume' },
    q: 'V',
    name: { mn: 'литр', en: 'litre' },
    symbol: { mn: 'л', en: 'L' },
    base: { mn: '10⁻³ м³ = 1 дм³', en: '10⁻³ m³ = 1 dm³' },
  },
  {
    quantity: { mn: 'Хугацаа', en: 'Time' },
    q: 't',
    name: { mn: 'минут', en: 'minute' },
    symbol: { mn: 'мин', en: 'min' },
    base: { mn: '60 с', en: '60 s' },
  },
  {
    quantity: { mn: 'Хугацаа', en: 'Time' },
    q: 't',
    name: { mn: 'цаг', en: 'hour' },
    symbol: { mn: 'ц', en: 'h' },
    base: { mn: '3600 с', en: '3600 s' },
  },
  {
    quantity: { mn: 'Хугацаа', en: 'Time' },
    q: 't',
    name: { mn: 'хоног', en: 'day' },
    symbol: { mn: 'хон', en: 'd' },
    base: { mn: '86 400 с', en: '86 400 s' },
  },
  {
    quantity: { mn: 'Хурд', en: 'Speed' },
    q: 'v',
    name: { mn: 'километр цагт', en: 'kilometre per hour' },
    symbol: { mn: 'км/ц', en: 'km/h' },
    base: { mn: '1/3,6 м/с (36 км/ц = 10 м/с)', en: '1/3.6 m/s (36 km/h = 10 m/s)' },
  },
  {
    quantity: { mn: 'Температур', en: 'Temperature' },
    q: 't',
    name: { mn: 'Цельсийн градус', en: 'degree Celsius' },
    symbol: { mn: '°С', en: '°C' },
    rel: { mn: 'T = t + 273 К', en: 'T = t + 273 K' },
  },
  {
    quantity: { mn: 'Даралт', en: 'Pressure' },
    q: 'p',
    name: { mn: 'физик атмосфер', en: 'standard atmosphere' },
    symbol: { mn: 'атм', en: 'atm' },
    base: { mn: '1,013·10⁵ Па', en: '1.013·10⁵ Pa' },
  },
  {
    quantity: { mn: 'Даралт', en: 'Pressure' },
    q: 'p',
    name: { mn: 'мөнгөн усны баганын миллиметр', en: 'millimetre of mercury' },
    symbol: { mn: 'мм м.у.б.', en: 'mmHg' },
    base: { mn: '133 Па', en: '133 Pa' },
  },
  {
    quantity: { mn: 'Энерги', en: 'Energy' },
    q: 'E',
    name: { mn: 'киловатт-цаг', en: 'kilowatt-hour' },
    symbol: { mn: 'кВт·ц', en: 'kWh' },
    base: { mn: '3,6·10⁶ Ж', en: '3.6·10⁶ J' },
  },
  {
    quantity: { mn: 'Энерги', en: 'Energy' },
    q: 'E',
    name: { mn: 'электронвольт', en: 'electronvolt' },
    symbol: { mn: 'эВ', en: 'eV' },
    base: { mn: '1,6·10⁻¹⁹ Ж', en: '1.6·10⁻¹⁹ J' },
  },
  {
    quantity: { mn: 'Дулааны тоо хэмжээ', en: 'Heat' },
    q: 'Q',
    name: { mn: 'калори', en: 'calorie' },
    symbol: { mn: 'кал', en: 'cal' },
    base: { mn: '4,19 Ж', en: '4.19 J' },
  },
  {
    quantity: { mn: 'Хавтгай өнцөг', en: 'Plane angle' },
    q: '\\varphi',
    name: { mn: 'градус', en: 'degree' },
    symbol: { mn: '°', en: '°' },
    base: { mn: 'π/180 рад', en: 'π/180 rad' },
  },
]

export type SiPrefix = { name: L; symbol: L; power: number }

export const SI_PREFIXES: SiPrefix[] = [
  { name: { mn: 'тера', en: 'tera' }, symbol: { mn: 'Т', en: 'T' }, power: 12 },
  { name: { mn: 'гига', en: 'giga' }, symbol: { mn: 'Г', en: 'G' }, power: 9 },
  { name: { mn: 'мега', en: 'mega' }, symbol: { mn: 'М', en: 'M' }, power: 6 },
  { name: { mn: 'кило', en: 'kilo' }, symbol: { mn: 'к', en: 'k' }, power: 3 },
  { name: { mn: 'гекто', en: 'hecto' }, symbol: { mn: 'г', en: 'h' }, power: 2 },
  { name: { mn: 'дека', en: 'deca' }, symbol: { mn: 'да', en: 'da' }, power: 1 },
  { name: { mn: 'деци', en: 'deci' }, symbol: { mn: 'д', en: 'd' }, power: -1 },
  { name: { mn: 'санти', en: 'centi' }, symbol: { mn: 'с', en: 'c' }, power: -2 },
  { name: { mn: 'милли', en: 'milli' }, symbol: { mn: 'м', en: 'm' }, power: -3 },
  { name: { mn: 'микро', en: 'micro' }, symbol: { mn: 'мк', en: 'µ' }, power: -6 },
  { name: { mn: 'нано', en: 'nano' }, symbol: { mn: 'н', en: 'n' }, power: -9 },
  { name: { mn: 'пико', en: 'pico' }, symbol: { mn: 'п', en: 'p' }, power: -12 },
]
