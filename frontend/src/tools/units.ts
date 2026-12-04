/**
 * Unit converter data. Each unit is defined by how many SI base units it is
 * (factor), or by a pair of functions for temperature (offset scales).
 */
type L = { mn: string; en: string }

export type Unit = {
  id: string
  name: L
  symbol: L
  /** value_in_SI = value × factor */
  factor?: number
  toSI?: (x: number) => number
  fromSI?: (x: number) => number
}

export type Quantity = { id: string; name: L; units: Unit[] }

const u = (id: string, mn: string, en: string, sMn: string, sEn: string, factor: number): Unit => ({
  id,
  name: { mn, en },
  symbol: { mn: sMn, en: sEn },
  factor,
})

export const QUANTITIES: Quantity[] = [
  {
    id: 'length',
    name: { mn: 'Урт', en: 'Length' },
    units: [
      u('m', 'метр', 'metre', 'м', 'm', 1),
      u('km', 'километр', 'kilometre', 'км', 'km', 1e3),
      u('cm', 'сантиметр', 'centimetre', 'см', 'cm', 1e-2),
      u('mm', 'миллиметр', 'millimetre', 'мм', 'mm', 1e-3),
      u('um', 'микрометр', 'micrometre', 'мкм', 'µm', 1e-6),
      u('nm', 'нанометр', 'nanometre', 'нм', 'nm', 1e-9),
      u('in', 'инч', 'inch', 'инч', 'in', 0.0254),
      u('ft', 'фут', 'foot', 'фут', 'ft', 0.3048),
      u('mi', 'миль', 'mile', 'миль', 'mi', 1609.344),
      u('au', 'одон орны нэгж', 'astronomical unit', 'о.н.', 'au', 1.495978707e11),
      u('ly', 'гэрлийн жил', 'light-year', 'г.ж.', 'ly', 9.4607304725808e15),
      u('pc', 'парсек', 'parsec', 'пк', 'pc', 3.085677581491367e16),
    ],
  },
  {
    id: 'mass',
    name: { mn: 'Масс', en: 'Mass' },
    units: [
      u('kg', 'килограмм', 'kilogram', 'кг', 'kg', 1),
      u('g', 'грамм', 'gram', 'г', 'g', 1e-3),
      u('mg', 'миллиграмм', 'milligram', 'мг', 'mg', 1e-6),
      u('t', 'тонн', 'tonne', 'т', 't', 1e3),
      u('lb', 'фунт', 'pound', 'фунт', 'lb', 0.45359237),
      u('u', 'атомын массын нэгж', 'atomic mass unit', 'а.м.н.', 'u', 1.6605390666e-27),
    ],
  },
  {
    id: 'time',
    name: { mn: 'Хугацаа', en: 'Time' },
    units: [
      u('s', 'секунд', 'second', 'с', 's', 1),
      u('ms', 'миллисекунд', 'millisecond', 'мс', 'ms', 1e-3),
      u('min', 'минут', 'minute', 'мин', 'min', 60),
      u('h', 'цаг', 'hour', 'ц', 'h', 3600),
      u('day', 'хоног', 'day', 'хон', 'd', 86400),
      u('yr', 'жил (365,25 хоног)', 'year (365.25 days)', 'жил', 'yr', 31557600),
    ],
  },
  {
    id: 'speed',
    name: { mn: 'Хурд', en: 'Speed' },
    units: [
      u('mps', 'метр секундэд', 'metre per second', 'м/с', 'm/s', 1),
      u('kmh', 'километр цагт', 'kilometre per hour', 'км/ц', 'km/h', 1 / 3.6),
      u('cms', 'сантиметр секундэд', 'centimetre per second', 'см/с', 'cm/s', 1e-2),
      u('kms', 'километр секундэд', 'kilometre per second', 'км/с', 'km/s', 1e3),
      u('mph', 'миль цагт', 'mile per hour', 'миль/ц', 'mph', 0.44704),
      u('kn', 'зангилаа', 'knot', 'зан', 'kn', 1852 / 3600),
    ],
  },
  {
    id: 'area',
    name: { mn: 'Талбай', en: 'Area' },
    units: [
      u('m2', 'квадрат метр', 'square metre', 'м²', 'm²', 1),
      u('cm2', 'квадрат сантиметр', 'square centimetre', 'см²', 'cm²', 1e-4),
      u('mm2', 'квадрат миллиметр', 'square millimetre', 'мм²', 'mm²', 1e-6),
      u('km2', 'квадрат километр', 'square kilometre', 'км²', 'km²', 1e6),
      u('ha', 'гектар', 'hectare', 'га', 'ha', 1e4),
    ],
  },
  {
    id: 'volume',
    name: { mn: 'Эзлэхүүн', en: 'Volume' },
    units: [
      u('m3', 'куб метр', 'cubic metre', 'м³', 'm³', 1),
      u('l', 'литр', 'litre', 'л', 'L', 1e-3),
      u('ml', 'миллилитр', 'millilitre', 'мл', 'mL', 1e-6),
      u('cm3', 'куб сантиметр', 'cubic centimetre', 'см³', 'cm³', 1e-6),
      u('dm3', 'куб дециметр', 'cubic decimetre', 'дм³', 'dm³', 1e-3),
    ],
  },
  {
    id: 'density',
    name: { mn: 'Нягт', en: 'Density' },
    units: [
      u('kgm3', 'килограмм куб метрт', 'kilogram per cubic metre', 'кг/м³', 'kg/m³', 1),
      u('gcm3', 'грамм куб сантиметрт', 'gram per cubic centimetre', 'г/см³', 'g/cm³', 1e3),
      u('kgl', 'килограмм литрт', 'kilogram per litre', 'кг/л', 'kg/L', 1e3),
    ],
  },
  {
    id: 'force',
    name: { mn: 'Хүч', en: 'Force' },
    units: [
      u('N', 'ньютон', 'newton', 'Н', 'N', 1),
      u('kN', 'килоньютон', 'kilonewton', 'кН', 'kN', 1e3),
      u('mN', 'миллиньютон', 'millinewton', 'мН', 'mN', 1e-3),
      u('kgf', 'килограмм-хүч', 'kilogram-force', 'кгх', 'kgf', 9.80665),
      u('dyn', 'дин', 'dyne', 'дин', 'dyn', 1e-5),
    ],
  },
  {
    id: 'pressure',
    name: { mn: 'Даралт', en: 'Pressure' },
    units: [
      u('Pa', 'паскаль', 'pascal', 'Па', 'Pa', 1),
      u('kPa', 'килопаскаль', 'kilopascal', 'кПа', 'kPa', 1e3),
      u('MPa', 'мегапаскаль', 'megapascal', 'МПа', 'MPa', 1e6),
      u('atm', 'физик атмосфер', 'standard atmosphere', 'атм', 'atm', 101325),
      u('bar', 'бар', 'bar', 'бар', 'bar', 1e5),
      u(
        'mmHg',
        'мөнгөн усны баганын миллиметр',
        'millimetre of mercury',
        'мм м.у.б.',
        'mmHg',
        133.322387415,
      ),
    ],
  },
  {
    id: 'energy',
    name: { mn: 'Энерги, ажил', en: 'Energy, work' },
    units: [
      u('J', 'жоуль', 'joule', 'Ж', 'J', 1),
      u('kJ', 'киложоуль', 'kilojoule', 'кЖ', 'kJ', 1e3),
      u('MJ', 'мегажоуль', 'megajoule', 'МЖ', 'MJ', 1e6),
      u('cal', 'калори', 'calorie', 'кал', 'cal', 4.184),
      u('kcal', 'килокалори', 'kilocalorie', 'ккал', 'kcal', 4184),
      u('Wh', 'ватт-цаг', 'watt-hour', 'Вт·ц', 'Wh', 3600),
      u('kWh', 'киловатт-цаг', 'kilowatt-hour', 'кВт·ц', 'kWh', 3.6e6),
      u('eV', 'электронвольт', 'electronvolt', 'эВ', 'eV', 1.602176634e-19),
    ],
  },
  {
    id: 'power',
    name: { mn: 'Чадал', en: 'Power' },
    units: [
      u('W', 'ватт', 'watt', 'Вт', 'W', 1),
      u('kW', 'киловатт', 'kilowatt', 'кВт', 'kW', 1e3),
      u('MW', 'мегаватт', 'megawatt', 'МВт', 'MW', 1e6),
      u('hp', 'морин хүч (метрийн)', 'metric horsepower', 'м.х.', 'hp', 735.49875),
    ],
  },
  {
    id: 'temperature',
    name: { mn: 'Температур', en: 'Temperature' },
    units: [
      { id: 'K', name: { mn: 'кельвин', en: 'kelvin' }, symbol: { mn: 'К', en: 'K' }, factor: 1 },
      {
        id: 'C',
        name: { mn: 'Цельсийн хэм', en: 'degree Celsius' },
        symbol: { mn: '°C', en: '°C' },
        toSI: (x) => x + 273.15,
        fromSI: (x) => x - 273.15,
      },
      {
        id: 'F',
        name: { mn: 'Фаренгейтийн хэм', en: 'degree Fahrenheit' },
        symbol: { mn: '°F', en: '°F' },
        toSI: (x) => ((x - 32) * 5) / 9 + 273.15,
        fromSI: (x) => ((x - 273.15) * 9) / 5 + 32,
      },
    ],
  },
  {
    id: 'angle',
    name: { mn: 'Өнцөг', en: 'Angle' },
    units: [
      u('rad', 'радиан', 'radian', 'рад', 'rad', 1),
      u('deg', 'градус', 'degree', '°', '°', Math.PI / 180),
      u('rev', 'бүтэн эргэлт', 'revolution', 'эрг', 'rev', 2 * Math.PI),
    ],
  },
  {
    id: 'charge',
    name: { mn: 'Цахилгаан цэнэг', en: 'Electric charge' },
    units: [
      u('C', 'кулон', 'coulomb', 'Кл', 'C', 1),
      u('mAh', 'миллиампер-цаг', 'milliampere-hour', 'мА·ц', 'mAh', 3.6),
      u('Ah', 'ампер-цаг', 'ampere-hour', 'А·ц', 'Ah', 3600),
      u('e', 'электроны цэнэг', 'elementary charge', 'e', 'e', 1.602176634e-19),
    ],
  },
]

/** Converts a value between two units of the same quantity. */
export function convert(value: number, from: Unit, to: Unit): number {
  const si = from.toSI ? from.toSI(value) : value * (from.factor ?? 1)
  return to.fromSI ? to.fromSI(si) : si / (to.factor ?? 1)
}

/** Reads "1,5", "1.5", "2e3", "6,02e23". Empty or invalid → null. */
export function parseInput(text: string): number | null {
  const s = text.trim().replace(/\s/g, '').replace(',', '.').replace(/[−–]/, '-')
  if (!s || !/^-?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i.test(s)) return null
  return Number(s)
}
