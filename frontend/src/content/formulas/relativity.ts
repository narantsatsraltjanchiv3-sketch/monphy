import { formulas, tex, v } from './build'

const C = (mn: boolean) =>
  mn ? 'гэрлийн хурд ($3 \\cdot 10^8$)' : 'speed of light ($3 \\times 10^8$)'

export const relativity = formulas('relativity', [
  {
    id: 'lorentz-factor',
    name: ['Лоренцын коэффициент', 'Lorentz factor'],
    latex: tex`\gamma = \frac{1}{\sqrt{1 - \dfrac{v^2}{c^2}}}`,
    vars: [
      v('\\gamma', 'Лоренцын коэффициент', 'Lorentz factor'),
      v('v', 'биеийн хурд', 'speed of the object', 'm/s'),
      v('c', C(true), C(false), 'm/s'),
    ],
    usage: [
      'Харьцангуйн бүх нөлөөг энэ коэффициентээр тооцно. Бага хурдад $\\gamma \\approx 1$.',
      'All relativistic effects use this factor. At everyday speeds $\\gamma \\approx 1$.',
    ],
    example: [
      '$v = 0{,}6c$ бол $\\gamma = 1 / \\sqrt{1 - 0{,}36} = 1 / 0{,}8 = 1{,}25$.',
      'For $v = 0.6c$: $\\gamma = 1 / \\sqrt{1 - 0.36} = 1 / 0.8 = 1.25$.',
    ],
    grades: [12, 13],
  },
  {
    id: 'time-dilation',
    name: ['Хугацааны сунал', 'Time dilation'],
    latex: tex`\Delta t = \gamma \, \Delta t_0`,
    vars: [
      v('\\Delta t', 'ажиглагчийн хэмжсэн хугацаа', 'time measured by the observer', 's'),
      v(
        '\\Delta t_0',
        'хөдөлж буй цагийн хэмжсэн (өөрийн) хугацаа',
        'proper time (on the moving clock)',
        's',
      ),
      v('\\gamma', 'Лоренцын коэффициент', 'Lorentz factor'),
    ],
    usage: ['Хөдөлж буй цаг удаан явдаг.', 'Moving clocks run slow.'],
    example: [
      '$\\Delta t_0 = 2$ с, $\\gamma = 1{,}25$ бол ажиглагч $\\Delta t = 2{,}5$ с гэж хэмжинэ.',
      '$\\Delta t_0 = 2$ s and $\\gamma = 1.25$: the observer measures $\\Delta t = 2.5$ s.',
    ],
    grades: [12, 13],
  },
  {
    id: 'length-contraction',
    name: ['Уртын агшилт', 'Length contraction'],
    latex: tex`l = l_0 \sqrt{1 - \frac{v^2}{c^2}}`,
    vars: [
      v('l', 'ажиглагчийн хэмжсэн урт', 'length measured by the observer', 'm'),
      v('l_0', 'өөрийн урт (тайван байхад)', 'proper length (at rest)', 'm'),
      v('v', 'хурд', 'speed', 'm/s'),
      v('c', C(true), C(false), 'm/s'),
    ],
    usage: [
      'Хөдөлж буй бие хөдөлгөөний чиглэлдээ богиносож харагдана.',
      'A moving object is shorter along its direction of motion.',
    ],
    example: [
      '$l_0 = 10$ м, $v = 0{,}6c$ бол $l = 10 \\cdot 0{,}8 = 8$ м.',
      '$l_0 = 10$ m, $v = 0.6c$: $l = 10 \\cdot 0.8 = 8$ m.',
    ],
    grades: [12, 13],
  },
  {
    id: 'rest-energy',
    name: ['Тайвны энерги', 'Rest energy'],
    latex: tex`E_0 = m c^2`,
    vars: [
      v('E_0', 'тайвны энерги', 'rest energy', 'J'),
      v('m', 'масс', 'mass', 'kg'),
      v('c', C(true), C(false), 'm/s'),
    ],
    usage: [
      'Масс бол энергийн нэг хэлбэр. Цөмийн урвалд хэрэглэнэ.',
      'Mass is a form of energy. Used in nuclear reactions.',
    ],
    example: [
      '1 г ($10^{-3}$ кг) массын энерги $E_0 = 10^{-3} \\cdot 9 \\cdot 10^{16} = 9 \\cdot 10^{13}$ Дж.',
      '1 g ($10^{-3}$ kg) of mass: $E_0 = 10^{-3} \\cdot 9 \\times 10^{16} = 9 \\times 10^{13}$ J.',
    ],
    grades: [12, 13],
  },
  {
    id: 'total-energy',
    name: ['Бүтэн энерги', 'Total energy'],
    latex: tex`E = \gamma m c^2`,
    vars: [
      v('E', 'бүтэн энерги', 'total energy', 'J'),
      v('\\gamma', 'Лоренцын коэффициент', 'Lorentz factor'),
      v('m', 'масс', 'mass', 'kg'),
      v('c', C(true), C(false), 'm/s'),
    ],
    usage: [
      'Хөдөлж буй бөөмийн нийт энергийг олно.',
      'Use for the total energy of a moving particle.',
    ],
    example: [
      'Протон ($1{,}67 \\cdot 10^{-27}$ кг), $\\gamma = 2$: $E = 2 \\cdot 1{,}67 \\cdot 10^{-27} \\cdot 9 \\cdot 10^{16} \\approx 3{,}0 \\cdot 10^{-10}$ Дж.',
      'A proton ($1.67 \\times 10^{-27}$ kg) with $\\gamma = 2$: $E = 2 \\cdot 1.67 \\times 10^{-27} \\cdot 9 \\times 10^{16} \\approx 3.0 \\times 10^{-10}$ J.',
    ],
    grades: [13],
  },
  {
    id: 'relativistic-momentum',
    name: ['Харьцангуйн импульс', 'Relativistic momentum'],
    latex: tex`p = \gamma m v`,
    vars: [
      v('p', 'импульс', 'momentum', 'kg·m/s'),
      v('\\gamma', 'Лоренцын коэффициент', 'Lorentz factor'),
      v('m', 'масс', 'mass', 'kg'),
      v('v', 'хурд', 'speed', 'm/s'),
    ],
    usage: [
      'Гэрлийн хурдад ойр хурдтай бөөмийн импульсийг олно.',
      'Use for momentum at speeds close to light.',
    ],
    example: [
      'Электрон ($9{,}1 \\cdot 10^{-31}$ кг) $0{,}6c$ хурдтай: $p = 1{,}25 \\cdot 9{,}1 \\cdot 10^{-31} \\cdot 1{,}8 \\cdot 10^8 \\approx 2{,}0 \\cdot 10^{-22}$ кг·м/с.',
      'An electron ($9.1 \\times 10^{-31}$ kg) at $0.6c$: $p = 1.25 \\cdot 9.1 \\times 10^{-31} \\cdot 1.8 \\times 10^8 \\approx 2.0 \\times 10^{-22}$ kg·m/s.',
    ],
    grades: [13],
  },
  {
    id: 'energy-momentum',
    name: ['Энерги ба импульсийн холбоо', 'Energy–momentum relation'],
    latex: tex`E^2 = (p c)^2 + (m c^2)^2`,
    vars: [
      v('E', 'бүтэн энерги', 'total energy', 'J'),
      v('p', 'импульс', 'momentum', 'kg·m/s'),
      v('m', 'масс', 'mass', 'kg'),
      v('c', C(true), C(false), 'm/s'),
    ],
    usage: [
      'Энерги, импульс, массыг холбоно. Фотоны хувьд $m = 0$ тул $E = pc$.',
      'Links energy, momentum and mass. For a photon $m = 0$, so $E = pc$.',
    ],
    example: [
      '$pc = 3$ МэВ, $mc^2 = 4$ МэВ бол $E = \\sqrt{9 + 16} = 5$ МэВ.',
      'If $pc = 3$ MeV and $mc^2 = 4$ MeV: $E = \\sqrt{9 + 16} = 5$ MeV.',
    ],
    grades: [13],
  },
  {
    id: 'relativistic-kinetic',
    name: ['Харьцангуйн кинетик энерги', 'Relativistic kinetic energy'],
    latex: tex`E_k = (\gamma - 1) m c^2`,
    vars: [
      v('E_k', 'кинетик энерги', 'kinetic energy', 'J'),
      v('\\gamma', 'Лоренцын коэффициент', 'Lorentz factor'),
      v('m c^2', 'тайвны энерги', 'rest energy', 'J'),
    ],
    usage: [
      'Их хурдтай бөөмийн кинетик энерги. Бага хурдад $mv^2/2$ болно.',
      'Kinetic energy at high speed; at low speed it becomes $mv^2/2$.',
    ],
    example: [
      'Электрон ($mc^2 = 0{,}511$ МэВ), $\\gamma = 1{,}25$: $E_k = 0{,}25 \\cdot 0{,}511 \\approx 0{,}13$ МэВ.',
      'An electron ($mc^2 = 0.511$ MeV) with $\\gamma = 1.25$: $E_k = 0.25 \\cdot 0.511 \\approx 0.13$ MeV.',
    ],
    grades: [13],
  },
  {
    id: 'velocity-addition',
    name: ['Харьцангуйн хурд нэмэх дүрэм', 'Relativistic velocity addition'],
    latex: tex`u = \frac{u' + v}{1 + \dfrac{u' v}{c^2}}`,
    vars: [
      v('u', 'ажиглагчийн хэмжсэн хурд', 'speed seen by the observer', 'm/s'),
      v("u'", 'хөдөлж буй системд хэмжсэн хурд', 'speed in the moving frame', 'm/s'),
      v('v', 'системийн хурд', 'speed of the moving frame', 'm/s'),
      v('c', C(true), C(false), 'm/s'),
    ],
    usage: [
      'Хурдуудыг нэмэхэд үр дүн хэзээ ч $c$-ээс хэтрэхгүй.',
      'Adding velocities never gives more than $c$.',
    ],
    example: [
      "$u' = 0{,}5c$, $v = 0{,}5c$: $u = c / 1{,}25 = 0{,}8c$ (харин $c$ биш).",
      "$u' = 0.5c$, $v = 0.5c$: $u = c / 1.25 = 0.8c$ (not $c$).",
    ],
    grades: [13],
  },
])
