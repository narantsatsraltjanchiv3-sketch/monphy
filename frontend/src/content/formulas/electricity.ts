import { formulas, tex, v } from './build'

export const electricity = formulas('electricity', [
  {
    id: 'coulomb',
    name: ['Кулоны хууль', "Coulomb's law"],
    latex: tex`F = k \frac{|q_1| \, |q_2|}{r^2}`,
    vars: [
      v('F', 'цэнэгүүдийн харилцан үйлчлэлийн хүч', 'force between the charges', 'N'),
      v(
        'k',
        'пропорционалийн коэффициент ($9 \\cdot 10^9$)',
        'Coulomb constant ($9 \\times 10^9$)',
        'N·m²/C²',
      ),
      v('q_1, q_2', 'цэнэгүүд', 'charges', 'C'),
      v('r', 'цэнэгүүдийн хоорондох зай', 'distance between the charges', 'm'),
    ],
    usage: [
      'Хоёр цэгэн цэнэг бие биедээ ямар хүчээр үйлчлэхийг олно.',
      'Use to find the force between two point charges.',
    ],
    example: [
      '1 мкКл-ийн хоёр цэнэг 0,1 м зайтай бол $F = 9 \\cdot 10^9 \\cdot 10^{-12} / 0{,}01 = 0{,}9$ Н.',
      'Two 1 μC charges 0.1 m apart: $F = 9 \\times 10^9 \\cdot 10^{-12} / 0.01 = 0.9$ N.',
    ],
    grades: [11],
  },
  {
    id: 'field-strength',
    name: ['Цахилгаан орны хүчлэг', 'Electric field strength'],
    latex: tex`E = \frac{F}{q}`,
    vars: [
      v('E', 'орны хүчлэг', 'field strength', 'N/C'),
      v('F', 'цэнэгт үйлчлэх хүч', 'force on the charge', 'N'),
      v('q', 'туршилтын цэнэг', 'test charge', 'C'),
    ],
    usage: [
      'Цахилгаан орон цэнэгт хэр хүчтэй үйлчлэхийг тодорхойлно.',
      'Use to describe how strongly a field pushes on a charge.',
    ],
    example: [
      '$q = 4 \\cdot 10^{-6}$ Кл цэнэгт 0,02 Н хүч үйлчилбэл $E = 0{,}02 / (4 \\cdot 10^{-6}) = 5000$ Н/Кл.',
      'A $4 \\times 10^{-6}$ C charge feels 0.02 N: $E = 0.02 / (4 \\times 10^{-6}) = 5000$ N/C.',
    ],
    grades: [11],
  },
  {
    id: 'voltage',
    name: ['Хүчдэл', 'Voltage (potential difference)'],
    latex: tex`U = \frac{A}{q}`,
    vars: [
      v('U', 'хүчдэл', 'voltage', 'V'),
      v('A', 'цахилгаан орны хийсэн ажил', 'work done by the field', 'J'),
      v('q', 'шилжүүлсэн цэнэг', 'charge moved', 'C'),
    ],
    usage: [
      'Нэгж цэнэгийг шилжүүлэхэд орны хийх ажлыг илэрхийлнэ.',
      'Voltage is the work done per unit charge.',
    ],
    example: [
      '2 Кл цэнэгийг шилжүүлэхэд 12 Дж ажил хийсэн бол $U = 12 / 2 = 6$ В.',
      'Moving 2 C takes 12 J of work: $U = 12 / 2 = 6$ V.',
    ],
    grades: [9, 11],
  },
  {
    id: 'capacitance',
    name: ['Цахилгаан багтаамж', 'Capacitance'],
    latex: tex`C = \frac{q}{U}`,
    vars: [
      v('C', 'багтаамж', 'capacitance', 'F'),
      v('q', 'конденсаторын цэнэг', 'charge on the capacitor', 'C'),
      v('U', 'хүчдэл', 'voltage', 'V'),
    ],
    usage: [
      'Конденсатор хэр их цэнэг хуримтлуулж чадахыг олно.',
      'Use to find how much charge a capacitor stores per volt.',
    ],
    example: [
      '100 В-д $2 \\cdot 10^{-4}$ Кл цэнэг авсан бол $C = 2 \\cdot 10^{-6}$ Ф $= 2$ мкФ.',
      'It stores $2 \\times 10^{-4}$ C at 100 V: $C = 2 \\times 10^{-6}$ F $= 2$ μF.',
    ],
    grades: [11],
  },
  {
    id: 'capacitor-energy',
    name: ['Конденсаторын энерги', 'Energy stored in a capacitor'],
    latex: tex`W = \frac{C U^2}{2}`,
    vars: [
      v('W', 'энерги', 'energy', 'J'),
      v('C', 'багтаамж', 'capacitance', 'F'),
      v('U', 'хүчдэл', 'voltage', 'V'),
    ],
    usage: [
      'Цэнэглэгдсэн конденсаторт хуримтлагдсан энергийг олно.',
      'Use for the energy in a charged capacitor.',
    ],
    example: [
      '$C = 10^{-5}$ Ф, $U = 200$ В бол $W = 10^{-5} \\cdot 200^2 / 2 = 0{,}2$ Дж.',
      'With $C = 10^{-5}$ F and $U = 200$ V: $W = 10^{-5} \\cdot 200^2 / 2 = 0.2$ J.',
    ],
    grades: [11],
  },
  {
    id: 'current',
    name: ['Гүйдлийн хүч', 'Electric current'],
    latex: tex`I = \frac{q}{t}`,
    vars: [
      v('I', 'гүйдлийн хүч', 'current', 'A'),
      v('q', 'дамжсан цэнэг', 'charge that passes', 'C'),
      v('t', 'хугацаа', 'time', 's'),
    ],
    usage: [
      'Дамжуулагчийн хөндлөн огтлолоор нэгж хугацаанд өнгөрөх цэнэгийг олно.',
      'Current is the charge passing a point each second.',
    ],
    example: [
      '60 с-д 30 Кл цэнэг дамжвал $I = 30 / 60 = 0{,}5$ А.',
      '30 C passes in 60 s: $I = 30 / 60 = 0.5$ A.',
    ],
    grades: [9],
  },
  {
    id: 'ohm',
    name: ['Хэлхээний хэсгийн Омын хууль', "Ohm's law"],
    latex: tex`I = \frac{U}{R}`,
    vars: [
      v('I', 'гүйдлийн хүч', 'current', 'A'),
      v('U', 'хүчдэл', 'voltage', 'V'),
      v('R', 'эсэргүүцэл', 'resistance', 'Ω'),
    ],
    usage: [
      'Гүйдэл, хүчдэл, эсэргүүцлийн аль нэгийг олоход хэрэглэнэ.',
      'Use to find current, voltage or resistance from the other two.',
    ],
    example: [
      '12 В хүчдэлд 4 Ом эсэргүүцэлтэй бол $I = 12 / 4 = 3$ А.',
      '12 V across 4 Ω: $I = 12 / 4 = 3$ A.',
    ],
    grades: [9, 11],
  },
  {
    id: 'resistance',
    name: ['Дамжуулагчийн эсэргүүцэл', 'Resistance of a wire'],
    latex: tex`R = \rho \frac{l}{S}`,
    vars: [
      v('R', 'эсэргүүцэл', 'resistance', 'Ω'),
      v('\\rho', 'хувийн эсэргүүцэл', 'resistivity', 'Ω·m'),
      v('l', 'дамжуулагчийн урт', 'length of the wire', 'm'),
      v('S', 'хөндлөн огтлолын талбай', 'cross-sectional area', 'm²'),
    ],
    usage: [
      'Утасны материал, урт, зузаанаас эсэргүүцлийг олно.',
      "Use to find a wire's resistance from its material, length and thickness.",
    ],
    example: [
      '100 м урт, 1 мм² ($10^{-6}$ м²) огтлолтой зэс утас ($\\rho = 1{,}7 \\cdot 10^{-8}$): $R = 1{,}7 \\cdot 10^{-8} \\cdot 100 / 10^{-6} = 1{,}7$ Ом.',
      'A 100 m copper wire ($\\rho = 1.7 \\times 10^{-8}$) with 1 mm² ($10^{-6}$ m²) cross-section: $R = 1.7 \\times 10^{-8} \\cdot 100 / 10^{-6} = 1.7$ Ω.',
    ],
    grades: [9, 11],
  },
  {
    id: 'electric-power',
    name: ['Цахилгаан гүйдлийн чадал', 'Electric power'],
    latex: tex`P = U I`,
    vars: [
      v('P', 'чадал', 'power', 'W'),
      v('U', 'хүчдэл', 'voltage', 'V'),
      v('I', 'гүйдлийн хүч', 'current', 'A'),
    ],
    usage: [
      'Цахилгаан хэрэгсэл хэр их чадал хэрэглэхийг олно.',
      'Use to find how much power a device uses.',
    ],
    example: [
      '220 В-д 0,5 А гүйдэлтэй чийдэн: $P = 220 \\cdot 0{,}5 = 110$ Вт.',
      'A lamp on 220 V drawing 0.5 A: $P = 220 \\cdot 0.5 = 110$ W.',
    ],
    grades: [9],
  },
  {
    id: 'joule-lenz',
    name: ['Жоуль–Ленцийн хууль', 'Joule heating'],
    latex: tex`Q = I^2 R t`,
    vars: [
      v('Q', 'ялгарсан дулаан', 'heat produced', 'J'),
      v('I', 'гүйдлийн хүч', 'current', 'A'),
      v('R', 'эсэргүүцэл', 'resistance', 'Ω'),
      v('t', 'хугацаа', 'time', 's'),
    ],
    usage: [
      'Гүйдэл гүйхэд дамжуулагчид ялгарах дулааныг олно.',
      'Use for the heat produced in a resistor by a current.',
    ],
    example: [
      '2 А гүйдэл 10 Ом-оор 60 с гүйхэд $Q = 2^2 \\cdot 10 \\cdot 60 = 2400$ Дж.',
      '2 A through 10 Ω for 60 s: $Q = 2^2 \\cdot 10 \\cdot 60 = 2400$ J.',
    ],
    grades: [9],
  },
  {
    id: 'ohm-full-circuit',
    name: ['Бүтэн хэлхээний Омын хууль', "Ohm's law for a complete circuit"],
    latex: tex`I = \frac{\varepsilon}{R + r}`,
    vars: [
      v('I', 'гүйдлийн хүч', 'current', 'A'),
      v('\\varepsilon', 'гүйдлийн үүсгэврийн ЦХХ', 'emf of the source', 'V'),
      v('R', 'гадаад эсэргүүцэл', 'external resistance', 'Ω'),
      v('r', 'үүсгэврийн дотоод эсэргүүцэл', 'internal resistance', 'Ω'),
    ],
    usage: [
      'Батерейн дотоод эсэргүүцлийг тооцож гүйдлийг олно.',
      "Use when the battery's own (internal) resistance matters.",
    ],
    example: [
      '$\\varepsilon = 12$ В, $R = 5$ Ом, $r = 1$ Ом бол $I = 12 / 6 = 2$ А.',
      'With $\\varepsilon = 12$ V, $R = 5$ Ω, $r = 1$ Ω: $I = 12 / 6 = 2$ A.',
    ],
    grades: [11],
  },
  {
    id: 'ampere-force',
    name: ['Амперын хүч', 'Force on a current-carrying wire'],
    latex: tex`F = B I l \sin\alpha`,
    vars: [
      v('F', 'Амперын хүч', 'force on the wire', 'N'),
      v('B', 'соронзон индукц', 'magnetic field (flux density)', 'T'),
      v('I', 'гүйдлийн хүч', 'current', 'A'),
      v('l', 'дамжуулагчийн орон доторх урт', 'length of wire in the field', 'm'),
      v('\\alpha', 'гүйдэл ба $B$-ийн хоорондох өнцөг', 'angle between current and $B$'),
    ],
    usage: [
      'Соронзон орон дотор гүйдэлтэй утсанд үйлчлэх хүчийг олно. Цахилгаан хөдөлгүүр үүн дээр ажилладаг.',
      'Use for the force on a current-carrying wire in a magnetic field. Electric motors work this way.',
    ],
    example: [
      '$B = 0{,}5$ Тл, $I = 2$ А, $l = 0{,}3$ м, $\\alpha = 90^\\circ$: $F = 0{,}5 \\cdot 2 \\cdot 0{,}3 = 0{,}3$ Н.',
      '$B = 0.5$ T, $I = 2$ A, $l = 0.3$ m, $\\alpha = 90^\\circ$: $F = 0.5 \\cdot 2 \\cdot 0.3 = 0.3$ N.',
    ],
    grades: [9, 12],
  },
  {
    id: 'lorentz-force',
    name: ['Лоренцын хүч', 'Magnetic force on a moving charge'],
    latex: tex`F = |q| v B \sin\alpha`,
    vars: [
      v('F', 'Лоренцын хүч', 'magnetic force', 'N'),
      v('q', 'цэнэг', 'charge', 'C'),
      v('v', 'цэнэгийн хурд', 'speed of the charge', 'm/s'),
      v('B', 'соронзон индукц', 'magnetic field', 'T'),
      v('\\alpha', '$v$ ба $B$-ийн хоорондох өнцөг', 'angle between $v$ and $B$'),
    ],
    usage: [
      'Соронзон орон дотор хөдөлж буй цэнэгт үйлчлэх хүчийг олно.',
      'Use for the force on a charge moving through a magnetic field.',
    ],
    example: [
      'Электрон ($1{,}6 \\cdot 10^{-19}$ Кл) $10^6$ м/с хурдтай, $B = 0{,}1$ Тл, $\\alpha = 90^\\circ$: $F = 1{,}6 \\cdot 10^{-14}$ Н.',
      'An electron ($1.6 \\times 10^{-19}$ C) at $10^6$ m/s, $B = 0.1$ T, $\\alpha = 90^\\circ$: $F = 1.6 \\times 10^{-14}$ N.',
    ],
    grades: [12],
  },
  {
    id: 'magnetic-flux',
    name: ['Соронзон урсгал', 'Magnetic flux'],
    latex: tex`\Phi = B S \cos\alpha`,
    vars: [
      v('\\Phi', 'соронзон урсгал', 'magnetic flux', 'Wb'),
      v('B', 'соронзон индукц', 'magnetic field', 'T'),
      v('S', 'хүрээний талбай', 'area of the loop', 'm²'),
      v(
        '\\alpha',
        '$B$ ба хүрээний нормалын хоорондох өнцөг',
        'angle between $B$ and the normal to the loop',
      ),
    ],
    usage: [
      'Хүрээгээр нэвтрэх соронзон орны "хэмжээ"-г олно.',
      'Measures how much magnetic field passes through a loop.',
    ],
    example: [
      '$B = 0{,}2$ Тл, $S = 0{,}05$ м², $\\alpha = 0$: $\\Phi = 0{,}2 \\cdot 0{,}05 = 0{,}01$ Вб.',
      '$B = 0.2$ T, $S = 0.05$ m², $\\alpha = 0$: $\\Phi = 0.2 \\cdot 0.05 = 0.01$ Wb.',
    ],
    grades: [12],
  },
  {
    id: 'faraday',
    name: ['Цахилгаан соронзон индукцийн хууль (Фарадей)', "Faraday's law of induction"],
    latex: tex`\varepsilon_i = -N \frac{\Delta \Phi}{\Delta t}`,
    vars: [
      v('\\varepsilon_i', 'индукцийн ЦХХ', 'induced emf', 'V'),
      v('N', 'ороодсын тоо', 'number of turns'),
      v('\\Delta \\Phi', 'соронзон урсгалын өөрчлөлт', 'change in magnetic flux', 'Wb'),
      v('\\Delta t', 'хугацаа', 'time taken', 's'),
    ],
    usage: [
      'Соронзон урсгал өөрчлөгдөхөд ороомогт үүсэх ЦХХ-ийг олно. Хасах тэмдэг нь Ленцийн дүрэм.',
      'Use for the emf induced when flux through a coil changes. The minus sign is Lenz’s rule.',
    ],
    example: [
      '100 ороодостой ороомогт урсгал 0,5 с-д 0,01 Вб-ээр өөрчлөгдөхөд $|\\varepsilon_i| = 100 \\cdot 0{,}01 / 0{,}5 = 2$ В.',
      'A 100-turn coil, flux changes by 0.01 Wb in 0.5 s: $|\\varepsilon_i| = 100 \\cdot 0.01 / 0.5 = 2$ V.',
    ],
    grades: [12],
  },
])
