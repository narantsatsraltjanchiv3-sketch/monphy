import { formulas, tex, v } from './build'

export const molecular = formulas('molecular', [
  {
    id: 'kelvin',
    name: ['Абсолют температур', 'Absolute temperature'],
    latex: tex`T = t + 273`,
    vars: [
      v('T', 'абсолют температур', 'absolute temperature', 'K'),
      v('t', 'Цельсийн хэмээрх температур', 'temperature in Celsius', '°C'),
    ],
    usage: [
      'Цельсийн хэмийг Кельвин рүү шилжүүлнэ. Хийн хуулиудад үргэлж Кельвин хэрэглэнэ.',
      'Converts Celsius to kelvin. Always use kelvin in gas laws.',
    ],
    example: [
      '$t = 27$ °C бол $T = 27 + 273 = 300$ К.',
      'If $t = 27$ °C, then $T = 27 + 273 = 300$ K.',
    ],
    grades: [8, 11],
  },
  {
    id: 'heat-capacity',
    name: ['Халаахад шаардлагатай дулааны тоо хэмжээ', 'Heat to change temperature'],
    latex: tex`Q = c m \Delta t`,
    vars: [
      v('Q', 'дулааны тоо хэмжээ', 'heat', 'J'),
      v('c', 'хувийн дулаан багтаамж', 'specific heat capacity', 'J/(kg·°C)'),
      v('m', 'масс', 'mass', 'kg'),
      v('\\Delta t', 'температурын өөрчлөлт', 'temperature change', '°C'),
    ],
    usage: [
      'Бодисыг халаах эсвэл хөргөхөд шингээх/ялгаруулах дулааныг олно.',
      'Use to find the heat needed to warm (or released when cooling) a substance.',
    ],
    example: [
      '2 кг усыг ($c = 4200$) 20 °C-аар халаахад $Q = 4200 \\cdot 2 \\cdot 20 = 168\\,000$ Дж.',
      'Warming 2 kg of water ($c = 4200$) by 20 °C: $Q = 4200 \\cdot 2 \\cdot 20 = 168\\,000$ J.',
    ],
    grades: [8],
  },
  {
    id: 'melting',
    name: ['Хайлахад шаардлагатай дулаан', 'Heat of melting'],
    latex: tex`Q = \lambda m`,
    vars: [
      v('Q', 'дулааны тоо хэмжээ', 'heat', 'J'),
      v('\\lambda', 'хайлахын хувийн дулаан', 'specific latent heat of fusion', 'J/kg'),
      v('m', 'масс', 'mass', 'kg'),
    ],
    usage: [
      'Хайлах температуртаа байгаа хатуу биеийг бүрэн хайлуулахад хэрэгтэй дулааныг олно.',
      'Use to find the heat needed to melt a solid that is already at its melting point.',
    ],
    example: [
      '0 °C-ийн 0,5 кг мөсийг ($\\lambda = 3{,}4 \\cdot 10^5$ Дж/кг) хайлуулахад $Q = 3{,}4 \\cdot 10^5 \\cdot 0{,}5 = 1{,}7 \\cdot 10^5$ Дж.',
      'Melting 0.5 kg of ice at 0 °C ($\\lambda = 3.4 \\times 10^5$ J/kg): $Q = 3.4 \\times 10^5 \\cdot 0.5 = 1.7 \\times 10^5$ J.',
    ],
    grades: [8],
  },
  {
    id: 'vaporization',
    name: ['Уураар хувирахад шаардлагатай дулаан', 'Heat of vaporisation'],
    latex: tex`Q = L m`,
    vars: [
      v('Q', 'дулааны тоо хэмжээ', 'heat', 'J'),
      v('L', 'уураар хувирахын хувийн дулаан', 'specific latent heat of vaporisation', 'J/kg'),
      v('m', 'масс', 'mass', 'kg'),
    ],
    usage: [
      'Буцлах температуртаа байгаа шингэнийг уур болгоход хэрэгтэй дулааныг олно.',
      'Use to find the heat needed to turn a liquid at its boiling point into vapour.',
    ],
    example: [
      '100 °C-ийн 0,2 кг усыг ($L = 2{,}3 \\cdot 10^6$ Дж/кг) ууршуулахад $Q = 2{,}3 \\cdot 10^6 \\cdot 0{,}2 = 4{,}6 \\cdot 10^5$ Дж.',
      'Boiling away 0.2 kg of water at 100 °C ($L = 2.3 \\times 10^6$ J/kg): $Q = 2.3 \\times 10^6 \\cdot 0.2 = 4.6 \\times 10^5$ J.',
    ],
    grades: [8],
  },
  {
    id: 'amount-of-substance',
    name: ['Бодисын тоо хэмжээ', 'Amount of substance'],
    latex: tex`\nu = \frac{m}{M} = \frac{N}{N_A}`,
    vars: [
      v('\\nu', 'бодисын тоо хэмжээ', 'amount of substance', 'mol'),
      v('m', 'масс', 'mass', 'kg'),
      v('M', 'молийн масс', 'molar mass', 'kg/mol'),
      v('N', 'молекулын тоо', 'number of molecules'),
      v(
        'N_A',
        'Авогадрын тоо ($6{,}02 \\cdot 10^{23}$)',
        'Avogadro constant ($6.02 \\times 10^{23}$)',
        'mol⁻¹',
      ),
    ],
    usage: [
      'Масс эсвэл молекулын тооноос моль олоход хэрэглэнэ.',
      'Use to get moles from mass or from the number of molecules.',
    ],
    example: [
      '36 г ус ($M = 0{,}018$ кг/моль): $\\nu = 0{,}036 / 0{,}018 = 2$ моль.',
      '36 g of water ($M = 0.018$ kg/mol): $\\nu = 0.036 / 0.018 = 2$ mol.',
    ],
    grades: [11],
  },
  {
    id: 'ideal-gas-law',
    name: ['Идеал хийн төлөвийн тэгшитгэл (Менделеев–Клапейрон)', 'Ideal gas law'],
    latex: tex`pV = \nu R T`,
    vars: [
      v('p', 'даралт', 'pressure', 'Pa'),
      v('V', 'эзлэхүүн', 'volume', 'm³'),
      v('\\nu', 'бодисын тоо хэмжээ', 'amount of substance', 'mol'),
      v('R', 'хийн универсал тогтмол ($8{,}31$)', 'gas constant ($8.31$)', 'J/(mol·K)'),
      v('T', 'абсолют температур', 'absolute temperature', 'K'),
    ],
    usage: [
      'Хийн даралт, эзлэхүүн, температурыг холбоно.',
      'Links the pressure, volume and temperature of a gas.',
    ],
    example: [
      '1 моль хий 300 К-д 0,025 м³ эзэлбэл $p = 1 \\cdot 8{,}31 \\cdot 300 / 0{,}025 \\approx 1{,}0 \\cdot 10^5$ Па.',
      '1 mol of gas at 300 K in 0.025 m³: $p = 1 \\cdot 8.31 \\cdot 300 / 0.025 \\approx 1.0 \\times 10^5$ Pa.',
    ],
    grades: [11],
  },
  {
    id: 'mean-kinetic-energy',
    name: ['Молекулын дундаж кинетик энерги', 'Mean kinetic energy of a molecule'],
    latex: tex`\overline{E} = \frac{3}{2} k T`,
    vars: [
      v('\\overline{E}', 'дундаж кинетик энерги', 'mean kinetic energy', 'J'),
      v(
        'k',
        'Больцманы тогтмол ($1{,}38 \\cdot 10^{-23}$)',
        'Boltzmann constant ($1.38 \\times 10^{-23}$)',
        'J/K',
      ),
      v('T', 'абсолют температур', 'absolute temperature', 'K'),
    ],
    usage: [
      'Температур нь молекулуудын дундаж хөдөлгөөний энергийн хэмжүүр болохыг харуулна.',
      'Shows that temperature measures the average energy of molecular motion.',
    ],
    example: [
      '$T = 300$ К-д $\\overline{E} = 1{,}5 \\cdot 1{,}38 \\cdot 10^{-23} \\cdot 300 \\approx 6{,}2 \\cdot 10^{-21}$ Дж.',
      'At $T = 300$ K: $\\overline{E} = 1.5 \\cdot 1.38 \\times 10^{-23} \\cdot 300 \\approx 6.2 \\times 10^{-21}$ J.',
    ],
    grades: [11],
  },
  {
    id: 'gas-work',
    name: ['Хийн хийх ажил', 'Work done by a gas'],
    latex: tex`A' = p \Delta V`,
    vars: [
      v("A'", 'хийн хийсэн ажил', 'work done by the gas', 'J'),
      v('p', 'тогтмол даралт', 'constant pressure', 'Pa'),
      v('\\Delta V', 'эзлэхүүний өөрчлөлт', 'change in volume', 'm³'),
    ],
    usage: [
      'Даралт тогтмол үед тэлж буй хийн хийх ажлыг олно.',
      'Use for a gas expanding at constant pressure.',
    ],
    example: [
      "$p = 10^5$ Па, $\\Delta V = 0{,}002$ м³ бол $A' = 200$ Дж.",
      "With $p = 10^5$ Pa and $\\Delta V = 0.002$ m³: $A' = 200$ J.",
    ],
    grades: [11],
  },
  {
    id: 'first-law',
    name: ['Термодинамикийн I хууль', 'First law of thermodynamics'],
    latex: tex`Q = \Delta U + A'`,
    vars: [
      v('Q', 'хийд өгсөн дулаан', 'heat given to the gas', 'J'),
      v('\\Delta U', 'дотоод энергийн өөрчлөлт', 'change in internal energy', 'J'),
      v("A'", 'хийн хийсэн ажил', 'work done by the gas', 'J'),
    ],
    usage: [
      'Өгсөн дулаан нь дотоод энерги нэмэгдэх болон ажил хийхэд зарцуулагдана.',
      'Heat given to a gas goes into raising its internal energy and doing work.',
    ],
    example: [
      'Хийд 500 Дж дулаан өгөхөд 200 Дж ажил хийсэн бол $\\Delta U = 500 - 200 = 300$ Дж.',
      'A gas receives 500 J and does 200 J of work: $\\Delta U = 500 - 200 = 300$ J.',
    ],
    grades: [11],
  },
  {
    id: 'efficiency',
    name: ['Дулааны хөдөлгүүрийн АҮК', 'Efficiency of a heat engine'],
    latex: tex`\eta = \frac{Q_1 - Q_2}{Q_1}`,
    vars: [
      v('\\eta', 'ашигт үйлийн коэффициент', 'efficiency'),
      v('Q_1', 'халаагуураас авсан дулаан', 'heat taken from the hot source', 'J'),
      v('Q_2', 'хөргөгчид өгсөн дулаан', 'heat given to the cold sink', 'J'),
    ],
    usage: [
      'Авсан дулааны хэдэн хувь нь ажил болсныг олно.',
      'Use to find what fraction of the heat taken in becomes work.',
    ],
    example: [
      '$Q_1 = 1000$ Дж, $Q_2 = 600$ Дж бол $\\eta = 400 / 1000 = 0{,}4 = 40\\%$.',
      'With $Q_1 = 1000$ J and $Q_2 = 600$ J: $\\eta = 400 / 1000 = 0.4 = 40\\%$.',
    ],
    grades: [11],
  },
  {
    id: 'carnot',
    name: ['Хамгийн их АҮК (Карногийн мөчлөг)', 'Maximum (Carnot) efficiency'],
    latex: tex`\eta_{\max} = \frac{T_1 - T_2}{T_1}`,
    vars: [
      v('\\eta_{\\max}', 'хамгийн их АҮК', 'maximum efficiency'),
      v('T_1', 'халаагуурын температур', 'hot source temperature', 'K'),
      v('T_2', 'хөргөгчийн температур', 'cold sink temperature', 'K'),
    ],
    usage: [
      'Өгөгдсөн температуруудад ямар ч хөдөлгүүр давж чадахгүй АҮК-ийг олно.',
      'Gives the highest efficiency any engine can have between two temperatures.',
    ],
    example: [
      '$T_1 = 600$ К, $T_2 = 300$ К бол $\\eta_{\\max} = 300 / 600 = 50\\%$.',
      'With $T_1 = 600$ K and $T_2 = 300$ K: $\\eta_{\\max} = 300 / 600 = 50\\%$.',
    ],
    grades: [11],
  },
])
