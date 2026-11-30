import { formulas, tex, v } from './build'

export const atomic = formulas('atomic', [
  {
    id: 'photon-energy',
    name: ['Фотоны энерги (Планкийн томьёо)', 'Photon energy (Planck)'],
    latex: tex`E = h \nu`,
    vars: [
      v('E', 'фотоны энерги', 'photon energy', 'J'),
      v(
        'h',
        'Планкийн тогтмол ($6{,}63 \\cdot 10^{-34}$)',
        'Planck constant ($6.63 \\times 10^{-34}$)',
        'J·s',
      ),
      v('\\nu', 'давтамж', 'frequency', 'Hz'),
    ],
    usage: [
      'Гэрлийн нэг квант (фотон)-ын энергийг олно.',
      'Use for the energy of one quantum (photon) of light.',
    ],
    example: [
      '$\\nu = 5 \\cdot 10^{14}$ Гц бол $E = 6{,}63 \\cdot 10^{-34} \\cdot 5 \\cdot 10^{14} \\approx 3{,}3 \\cdot 10^{-19}$ Дж.',
      'For $\\nu = 5 \\times 10^{14}$ Hz: $E = 6.63 \\times 10^{-34} \\cdot 5 \\times 10^{14} \\approx 3.3 \\times 10^{-19}$ J.',
    ],
    grades: [12],
  },
  {
    id: 'photoelectric',
    name: ['Фотоэффектийн Эйнштейны тэгшитгэл', "Einstein's photoelectric equation"],
    latex: tex`h\nu = A + \frac{m v^2}{2}`,
    vars: [
      v('h\\nu', 'фотоны энерги', 'photon energy', 'J'),
      v('A', 'электроны гарах ажил', 'work function', 'J'),
      v(
        'm v^2/2',
        'фотоэлектроны хамгийн их кинетик энерги',
        'maximum kinetic energy of the electron',
        'J',
      ),
    ],
    usage: [
      'Гэрэл металлаас электрон сугалахад энерги хэрхэн хуваарилагдахыг харуулна.',
      'Shows how the photon’s energy is shared when light knocks electrons out of a metal.',
    ],
    example: [
      '5 эВ фотон, гарах ажил 2 эВ бол электроны кинетик энерги $5 - 2 = 3$ эВ.',
      'A 5 eV photon on a metal with a 2 eV work function gives electrons up to $5 - 2 = 3$ eV.',
    ],
    grades: [12],
  },
  {
    id: 'red-limit',
    name: ['Фотоэффектийн улаан хил', 'Threshold frequency of the photoelectric effect'],
    latex: tex`\nu_{\min} = \frac{A}{h}`,
    vars: [
      v('\\nu_{\\min}', 'хамгийн бага давтамж', 'threshold frequency', 'Hz'),
      v('A', 'гарах ажил', 'work function', 'J'),
      v('h', 'Планкийн тогтмол', 'Planck constant', 'J·s'),
    ],
    usage: [
      'Үүнээс бага давтамжтай гэрэл ямар ч гэрэлтэй байсан фотоэффект үүсгэхгүй.',
      'Light below this frequency cannot cause the photoelectric effect, however bright it is.',
    ],
    example: [
      '$A = 3{,}3 \\cdot 10^{-19}$ Дж бол $\\nu_{\\min} = 3{,}3 \\cdot 10^{-19} / (6{,}63 \\cdot 10^{-34}) \\approx 5 \\cdot 10^{14}$ Гц.',
      'If $A = 3.3 \\times 10^{-19}$ J: $\\nu_{\\min} = 3.3 \\times 10^{-19} / (6.63 \\times 10^{-34}) \\approx 5 \\times 10^{14}$ Hz.',
    ],
    grades: [12],
  },
  {
    id: 'photon-momentum',
    name: ['Фотоны импульс', 'Photon momentum'],
    latex: tex`p = \frac{h}{\lambda}`,
    vars: [
      v('p', 'импульс', 'momentum', 'kg·m/s'),
      v('h', 'Планкийн тогтмол', 'Planck constant', 'J·s'),
      v('\\lambda', 'долгионы урт', 'wavelength', 'm'),
    ],
    usage: [
      'Гэрэл даралт үзүүлдэг, учир нь фотон импульстэй.',
      'Light can push on things because photons carry momentum.',
    ],
    example: [
      '$\\lambda = 6{,}63 \\cdot 10^{-7}$ м бол $p = 10^{-27}$ кг·м/с.',
      'For $\\lambda = 6.63 \\times 10^{-7}$ m: $p = 10^{-27}$ kg·m/s.',
    ],
    grades: [12],
  },
  {
    id: 'de-broglie',
    name: ['Де Бройлийн долгионы урт', 'de Broglie wavelength'],
    latex: tex`\lambda = \frac{h}{m v}`,
    vars: [
      v('\\lambda', 'долгионы урт', 'wavelength', 'm'),
      v('h', 'Планкийн тогтмол', 'Planck constant', 'J·s'),
      v('m', 'бөөмийн масс', 'mass of the particle', 'kg'),
      v('v', 'хурд', 'speed', 'm/s'),
    ],
    usage: [
      'Хөдөлж буй бөөм (электрон гэх мэт) долгионы шинжтэй болохыг харуулна.',
      'Shows that moving particles such as electrons behave like waves.',
    ],
    example: [
      '$10^6$ м/с хурдтай электрон ($9{,}1 \\cdot 10^{-31}$ кг): $\\lambda \\approx 7{,}3 \\cdot 10^{-10}$ м.',
      'An electron ($9.1 \\times 10^{-31}$ kg) at $10^6$ m/s: $\\lambda \\approx 7.3 \\times 10^{-10}$ m.',
    ],
    grades: [12, 13],
  },
  {
    id: 'bohr-transition',
    name: ['Борын II постулат (цацаргалт)', "Bohr's frequency condition"],
    latex: tex`h\nu = E_k - E_n`,
    vars: [
      v('h\\nu', 'цацруулсан фотоны энерги', 'energy of the emitted photon', 'J'),
      v('E_k', 'өндөр түвшний энерги', 'energy of the higher level', 'J'),
      v('E_n', 'нам түвшний энерги', 'energy of the lower level', 'J'),
    ],
    usage: [
      'Атом нэг энергийн түвшнээс нөгөөд шилжихэд ялгаруулах гэрлийг олно.',
      'Use for the light an atom emits when an electron drops to a lower level.',
    ],
    example: [
      'Устөрөгч: $E_3 = -1{,}51$ эВ-ээс $E_2 = -3{,}40$ эВ рүү шилжихэд $h\\nu = 1{,}89$ эВ (улаан гэрэл).',
      'Hydrogen from $E_3 = -1.51$ eV to $E_2 = -3.40$ eV: $h\\nu = 1.89$ eV (red light).',
    ],
    grades: [12],
  },
  {
    id: 'mass-number',
    name: ['Цөмийн массын тоо', 'Mass number of a nucleus'],
    latex: tex`A = Z + N`,
    vars: [
      v('A', 'массын тоо (нуклоны тоо)', 'mass number (nucleons)'),
      v('Z', 'протоны тоо (цэнэгийн тоо)', 'number of protons'),
      v('N', 'нейтроны тоо', 'number of neutrons'),
    ],
    usage: [
      'Цөмд хэдэн протон, нейтрон байгааг олно.',
      'Use to count protons and neutrons in a nucleus.',
    ],
    example: [
      'Нүүрстөрөгч-12 ($Z = 6$): $N = 12 - 6 = 6$ нейтрон.',
      'Carbon-12 ($Z = 6$): $N = 12 - 6 = 6$ neutrons.',
    ],
    grades: [12],
  },
  {
    id: 'mass-defect',
    name: ['Массын дефект', 'Mass defect'],
    latex: tex`\Delta m = Z m_p + N m_n - M`,
    vars: [
      v('\\Delta m', 'массын дефект', 'mass defect', 'u'),
      v('m_p', 'протоны масс', 'proton mass', 'u'),
      v('m_n', 'нейтроны масс', 'neutron mass', 'u'),
      v('M', 'цөмийн масс', 'mass of the nucleus', 'u'),
    ],
    usage: [
      'Цөм нь бүрдүүлэгч хэсгүүдийнхээ нийлбэрээс хөнгөн байдаг. Энэ зөрүүг олно.',
      'A nucleus is lighter than its parts added up. This finds the difference.',
    ],
    example: [
      'Гели-4: $\\Delta m = 2 \\cdot 1{,}00728 + 2 \\cdot 1{,}00866 - 4{,}00151 \\approx 0{,}0304$ а.м.н.',
      'Helium-4: $\\Delta m = 2 \\cdot 1.00728 + 2 \\cdot 1.00866 - 4.00151 \\approx 0.0304$ u.',
    ],
    grades: [12],
  },
  {
    id: 'binding-energy',
    name: ['Цөмийн холбоосын энерги', 'Nuclear binding energy'],
    latex: tex`E_b = \Delta m \, c^2`,
    vars: [
      v('E_b', 'холбоосын энерги', 'binding energy', 'J'),
      v('\\Delta m', 'массын дефект', 'mass defect', 'kg'),
      v('c', 'гэрлийн хурд', 'speed of light', 'm/s'),
    ],
    usage: [
      'Цөмийг протон, нейтрон болгон задлахад шаардлагатай энергийг олно. 1 а.м.н $\\approx 931{,}5$ МэВ.',
      'Energy needed to split a nucleus into its protons and neutrons. 1 u $\\approx 931.5$ MeV.',
    ],
    example: [
      'Гели-4: $E \\approx 0{,}0304 \\cdot 931{,}5 \\approx 28{,}3$ МэВ.',
      'Helium-4: $E \\approx 0.0304 \\cdot 931.5 \\approx 28.3$ MeV.',
    ],
    grades: [12],
  },
  {
    id: 'radioactive-decay',
    name: ['Цацраг идэвхт задралын хууль', 'Law of radioactive decay'],
    latex: tex`N = N_0 \cdot 2^{-t/T}`,
    vars: [
      v('N', 'задраагүй үлдсэн цөмийн тоо', 'nuclei not yet decayed'),
      v('N_0', 'анхны цөмийн тоо', 'initial number of nuclei'),
      v('t', 'хугацаа', 'time', 's'),
      v('T', 'хагас задралын хугацаа', 'half-life', 's'),
    ],
    usage: [
      'Тодорхой хугацааны дараа хэдэн цөм үлдэхийг олно.',
      'Use to find how many nuclei remain after some time.',
    ],
    example: [
      '$N_0 = 8000$, $T = 5$ хоног, $t = 15$ хоног: $N = 8000 \\cdot 2^{-3} = 1000$.',
      '$N_0 = 8000$, $T = 5$ days, $t = 15$ days: $N = 8000 \\cdot 2^{-3} = 1000$.',
    ],
    grades: [12],
  },
])
