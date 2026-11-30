import { formulas, tex, v } from './build'

export const statics = formulas('statics', [
  {
    id: 'moment',
    name: ['Хүчний момент', 'Moment of a force (torque)'],
    latex: tex`M = F l`,
    vars: [
      v('M', 'хүчний момент', 'moment (torque)', 'N·m'),
      v('F', 'хүч', 'force', 'N'),
      v(
        'l',
        'хүчний мөр (тэнхлэгээс хүчний шугам хүртэлх зай)',
        'lever arm (distance from axis to line of force)',
        'm',
      ),
    ],
    usage: [
      'Хүч биеийг хэр хүчтэй эргүүлэхийг олно.',
      'Use to find how strongly a force turns an object.',
    ],
    example: [
      'Түлхүүрийг 0,4 м мөртэй 50 Н хүчээр эргүүлэхэд $M = 50 \\cdot 0{,}4 = 20$ Н·м.',
      'Turning a wrench with 50 N at 0.4 m: $M = 50 \\cdot 0.4 = 20$ N·m.',
    ],
    grades: [8, 10],
  },
  {
    id: 'lever',
    name: ['Хөшүүргийн тэнцвэрийн нөхцөл', 'Law of the lever'],
    latex: tex`F_1 l_1 = F_2 l_2`,
    vars: [
      v('F_1, F_2', 'хөшүүрэгт үйлчлэх хүч', 'forces on the lever', 'N'),
      v('l_1, l_2', 'хүчнүүдийн мөр', 'lever arms', 'm'),
    ],
    usage: [
      'Хөшүүрэг тэнцвэрт байх нөхцөл. Урт мөр нь бага хүч шаарддаг.',
      'Condition for a balanced lever. A longer arm needs less force.',
    ],
    example: [
      '600 Н ачаа 0,5 м мөрт, бид 1,5 м мөрөөр дарвал $F_1 = 600 \\cdot 0{,}5 / 1{,}5 = 200$ Н.',
      'A 600 N load at 0.5 m, pushing at 1.5 m: $F_1 = 600 \\cdot 0.5 / 1.5 = 200$ N.',
    ],
    grades: [8],
  },
  {
    id: 'equilibrium-forces',
    name: ['Тэнцвэрийн I нөхцөл (хүч)', 'First condition of equilibrium (forces)'],
    latex: tex`\vec{F}_1 + \vec{F}_2 + \dots + \vec{F}_n = 0`,
    vars: [v('\\vec{F}_i', 'биед үйлчлэх хүчнүүд (вектор)', 'forces on the body (vectors)', 'N')],
    usage: [
      'Бие давших хөдөлгөөнгүй тэнцвэрт байхын тулд бүх хүчний вектор нийлбэр тэг байна.',
      'For a body not to start moving, all forces must add up (as vectors) to zero.',
    ],
    example: [
      '20 Н жинтэй чийдэн утсанд өлгөөстэй бол утасны татах хүч 20 Н, дээш чиглэнэ.',
      'A 20 N lamp hangs from a cord, so the cord pulls up with 20 N.',
    ],
    grades: [10],
  },
  {
    id: 'equilibrium-moments',
    name: ['Тэнцвэрийн II нөхцөл (момент)', 'Second condition of equilibrium (moments)'],
    latex: tex`M_1 + M_2 + \dots + M_n = 0`,
    vars: [
      v(
        'M_i',
        'тэнхлэгийн хувьд хүчний моментууд (цагийн зүүний дагуу ба эсрэгийг эсрэг тэмдэгтэй)',
        'moments about an axis (clockwise and anticlockwise with opposite signs)',
        'N·m',
      ),
    ],
    usage: ['Бие эргэхгүй тэнцвэрт байх нөхцөл.', 'Condition for a body not to start rotating.'],
    example: [
      'Савлуурт 30 кг хүүхэд тэнхлэгээс 2 м-т сууж байгаа бол нөгөө талд 1,5 м-т $m = 30 \\cdot 2 / 1{,}5 = 40$ кг хүүхэд суувал тэнцвэрждэг.',
      'A 30 kg child sits 2 m from the pivot of a seesaw; it balances with a $m = 30 \\cdot 2 / 1.5 = 40$ kg child at 1.5 m.',
    ],
    grades: [10],
  },
  {
    id: 'angular-velocity',
    name: ['Өнцөг хурд', 'Angular velocity'],
    latex: tex`\omega = \frac{\Delta\varphi}{\Delta t} = \frac{2\pi}{T}`,
    vars: [
      v('\\omega', 'өнцөг хурд', 'angular velocity', 'rad/s'),
      v('\\Delta\\varphi', 'эргэлтийн өнцөг', 'angle turned', 'rad'),
      v('\\Delta t', 'хугацаа', 'time', 's'),
      v('T', 'эргэлтийн үе', 'period of rotation', 's'),
    ],
    usage: ['Бие хэр хурдан эргэж байгааг олно.', 'Use to find how fast something is spinning.'],
    example: [
      'Дугуй 5 с-д 5 бүтэн эргэлт ($10\\pi$ рад) хийвэл $\\omega = 10\\pi / 5 = 2\\pi \\approx 6{,}28$ рад/с.',
      'A wheel makes 5 turns ($10\\pi$ rad) in 5 s: $\\omega = 10\\pi / 5 = 2\\pi \\approx 6.28$ rad/s.',
    ],
    grades: [10],
  },
  {
    id: 'linear-angular',
    name: ['Шугаман ба өнцөг хурдны холбоо', 'Linear and angular speed'],
    latex: tex`v = \omega R`,
    vars: [
      v('v', 'шугаман хурд', 'linear speed', 'm/s'),
      v('\\omega', 'өнцөг хурд', 'angular velocity', 'rad/s'),
      v('R', 'эргэлтийн радиус', 'radius', 'm'),
    ],
    usage: [
      'Эргэлдэж буй биеийн цэгийн хурдыг олно. Ирмэг рүү ойртох тусам хурд их.',
      'Use for the speed of a point on a spinning object. Points further out move faster.',
    ],
    example: [
      '$\\omega = 4$ рад/с, $R = 0{,}5$ м бол $v = 2$ м/с.',
      '$\\omega = 4$ rad/s, $R = 0.5$ m: $v = 2$ m/s.',
    ],
    grades: [10],
  },
  {
    id: 'moment-of-inertia',
    name: ['Материал цэгийн инерцийн момент', 'Moment of inertia of a point mass'],
    latex: tex`I = m r^2`,
    vars: [
      v('I', 'инерцийн момент', 'moment of inertia', 'kg·m²'),
      v('m', 'масс', 'mass', 'kg'),
      v('r', 'тэнхлэг хүртэлх зай', 'distance from the axis', 'm'),
    ],
    usage: [
      'Биеийг эргүүлэхэд хэр хэцүү болохыг илэрхийлнэ. Масс тэнхлэгээс хол байх тусам их.',
      'Measures how hard it is to spin something; mass far from the axis counts more.',
    ],
    example: [
      '2 кг ачаа тэнхлэгээс 0,3 м-т: $I = 2 \\cdot 0{,}09 = 0{,}18$ кг·м².',
      'A 2 kg mass 0.3 m from the axis: $I = 2 \\cdot 0.09 = 0.18$ kg·m².',
    ],
    grades: [13],
  },
  {
    id: 'rotational-newton',
    name: ['Эргэлтийн хөдөлгөөний динамикийн үндсэн тэгшитгэл', "Newton's second law for rotation"],
    latex: tex`M = I \varepsilon`,
    vars: [
      v('M', 'хүчний момент', 'torque', 'N·m'),
      v('I', 'инерцийн момент', 'moment of inertia', 'kg·m²'),
      v('\\varepsilon', 'өнцөг хурдатгал', 'angular acceleration', 'rad/s²'),
    ],
    usage: ['$F = ma$-ийн эргэлтийн хувилбар.', 'The rotational version of $F = ma$.'],
    example: [
      '$I = 0{,}5$ кг·м², $\\varepsilon = 4$ рад/с² бол $M = 2$ Н·м.',
      '$I = 0.5$ kg·m², $\\varepsilon = 4$ rad/s²: $M = 2$ N·m.',
    ],
    grades: [13],
  },
  {
    id: 'angular-momentum',
    name: ['Импульсийн момент', 'Angular momentum'],
    latex: tex`L = I \omega`,
    vars: [
      v('L', 'импульсийн момент', 'angular momentum', 'kg·m²/s'),
      v('I', 'инерцийн момент', 'moment of inertia', 'kg·m²'),
      v('\\omega', 'өнцөг хурд', 'angular velocity', 'rad/s'),
    ],
    usage: [
      'Гадаад момент байхгүй үед хадгалагдана (уран гулгагч гараа татахад хурдан эргэнэ).',
      'Conserved when no outside torque acts (a skater spins faster when pulling in their arms).',
    ],
    example: [
      '$I = 0{,}18$ кг·м², $\\omega = 10$ рад/с: $L = 1{,}8$ кг·м²/с.',
      '$I = 0.18$ kg·m², $\\omega = 10$ rad/s: $L = 1.8$ kg·m²/s.',
    ],
    grades: [13],
  },
  {
    id: 'rotational-energy',
    name: ['Эргэлтийн кинетик энерги', 'Rotational kinetic energy'],
    latex: tex`E_k = \frac{I \omega^2}{2}`,
    vars: [
      v('E_k', 'эргэлтийн кинетик энерги', 'rotational kinetic energy', 'J'),
      v('I', 'инерцийн момент', 'moment of inertia', 'kg·m²'),
      v('\\omega', 'өнцөг хурд', 'angular velocity', 'rad/s'),
    ],
    usage: [
      'Эргэлдэж буй биеийн энергийг олно (дугуй, маховик).',
      'Use for the energy of a spinning object (wheel, flywheel).',
    ],
    example: [
      '$I = 0{,}5$ кг·м², $\\omega = 4$ рад/с: $E_k = 0{,}5 \\cdot 16 / 2 = 4$ Дж.',
      '$I = 0.5$ kg·m², $\\omega = 4$ rad/s: $E_k = 0.5 \\cdot 16 / 2 = 4$ J.',
    ],
    grades: [13],
  },
])
