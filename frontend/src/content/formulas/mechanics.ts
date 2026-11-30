import { formulas, tex, v } from './build'

export const mechanics = formulas('mechanics', [
  {
    id: 'speed',
    name: ['Хурд', 'Speed'],
    latex: tex`v = \frac{s}{t}`,
    vars: [
      v('v', 'хурд', 'speed', 'm/s'),
      v('s', 'туулсан зам', 'distance travelled', 'm'),
      v('t', 'хугацаа', 'time', 's'),
    ],
    usage: [
      'Жигд хөдөлгөөнд биеийн хурдыг олоход хэрэглэнэ.',
      'Use for uniform motion to find how fast an object moves.',
    ],
    example: [
      'Машин 100 м замыг 20 с-д туулсан бол $v = 100 / 20 = 5$ м/с.',
      'A car covers 100 m in 20 s, so $v = 100 / 20 = 5$ m/s.',
    ],
    grades: [7],
  },
  {
    id: 'acceleration',
    name: ['Хурдатгал', 'Acceleration'],
    latex: tex`a = \frac{v - v_0}{t}`,
    vars: [
      v('a', 'хурдатгал', 'acceleration', 'm/s²'),
      v('v', 'эцсийн хурд', 'final velocity', 'm/s'),
      v('v_0', 'анхны хурд', 'initial velocity', 'm/s'),
      v('t', 'хугацаа', 'time', 's'),
    ],
    usage: [
      'Жигд хувьсах хөдөлгөөнд хурд хэр хурдан өөрчлөгдөхийг олоход хэрэглэнэ.',
      'Use for uniformly accelerated motion to find how quickly velocity changes.',
    ],
    example: [
      'Дугуй 4 с-д 2 м/с-ээс 10 м/с хүртэл хурдсав: $a = (10 - 2) / 4 = 2$ м/с².',
      'A bike speeds up from 2 m/s to 10 m/s in 4 s: $a = (10 - 2) / 4 = 2$ m/s².',
    ],
    grades: [9, 10],
  },
  {
    id: 'displacement',
    name: ['Жигд хувьсах хөдөлгөөний шилжилт', 'Displacement with constant acceleration'],
    latex: tex`s = v_0 t + \frac{a t^2}{2}`,
    vars: [
      v('s', 'шилжилт', 'displacement', 'm'),
      v('v_0', 'анхны хурд', 'initial velocity', 'm/s'),
      v('a', 'хурдатгал', 'acceleration', 'm/s²'),
      v('t', 'хугацаа', 'time', 's'),
    ],
    usage: [
      'Хурдатгал тогтмол үед тодорхой хугацаанд хэр хол явсныг олно.',
      'Use when acceleration is constant to find how far an object goes in a given time.',
    ],
    example: [
      'Тайван байдлаас 2 м/с² хурдатгалтай 4 с хөдөлбөл $s = 0 + 2 \\cdot 4^2 / 2 = 16$ м.',
      'Starting from rest with 2 m/s² for 4 s: $s = 0 + 2 \\cdot 4^2 / 2 = 16$ m.',
    ],
    grades: [10],
  },
  {
    id: 'newton-2',
    name: ['Ньютоны II хууль', "Newton's second law"],
    latex: tex`F = m a`,
    vars: [
      v('F', 'биед үйлчлэх тэнцүү үйлчлэгч хүч', 'net force', 'N'),
      v('m', 'масс', 'mass', 'kg'),
      v('a', 'хурдатгал', 'acceleration', 'm/s²'),
    ],
    usage: [
      'Хүч, масс, хурдатгалын аль нэгийг нөгөө хоёроор нь олоход хэрэглэнэ.',
      'Use to find force, mass or acceleration when you know the other two.',
    ],
    example: [
      '2 кг масстай биед 3 м/с² хурдатгал өгөхөд $F = 2 \\cdot 3 = 6$ Н хүч хэрэгтэй.',
      'To give a 2 kg object an acceleration of 3 m/s² you need $F = 2 \\cdot 3 = 6$ N.',
    ],
    grades: [9, 10],
  },
  {
    id: 'gravity-force',
    name: ['Хүндийн хүч', 'Force of gravity (weight)'],
    latex: tex`F = m g`,
    vars: [
      v('F', 'хүндийн хүч', 'force of gravity', 'N'),
      v('m', 'масс', 'mass', 'kg'),
      v(
        'g',
        'чөлөөт уналтын хурдатгал ($\\approx 9{,}8$ м/с²)',
        'free-fall acceleration ($\\approx 9.8$ m/s²)',
        'm/s²',
      ),
    ],
    usage: [
      'Дэлхий биеийг ямар хүчээр татахыг олоход хэрэглэнэ.',
      'Use to find how strongly the Earth pulls on an object.',
    ],
    example: [
      '5 кг масстай биед $F = 5 \\cdot 10 = 50$ Н хүндийн хүч үйлчилнэ ($g \\approx 10$ м/с² гэж авав).',
      'A 5 kg object has $F = 5 \\cdot 10 = 50$ N of gravity acting on it (taking $g \\approx 10$ m/s²).',
    ],
    grades: [7],
  },
  {
    id: 'universal-gravitation',
    name: ['Бүх ертөнцийн таталцлын хууль', "Newton's law of universal gravitation"],
    latex: tex`F = G \frac{m_1 m_2}{r^2}`,
    vars: [
      v('F', 'таталцлын хүч', 'gravitational force', 'N'),
      v(
        'G',
        'таталцлын тогтмол ($6{,}67 \\cdot 10^{-11}$)',
        'gravitational constant ($6.67 \\times 10^{-11}$)',
        'N·m²/kg²',
      ),
      v('m_1, m_2', 'биеүдийн масс', 'masses of the two bodies', 'kg'),
      v('r', 'төвүүдийн хоорондох зай', 'distance between their centres', 'm'),
    ],
    usage: [
      'Масстай хоёр бие бие биеэ ямар хүчээр татахыг олно.',
      'Use to find the attraction between any two masses.',
    ],
    example: [
      'Тус бүр 1000 кг, 10 м зайтай хоёр биеийн хооронд $F = 6{,}67 \\cdot 10^{-11} \\cdot 10^6 / 10^2 \\approx 6{,}7 \\cdot 10^{-7}$ Н.',
      'Two 1000 kg bodies 10 m apart: $F = 6.67 \\times 10^{-11} \\cdot 10^6 / 10^2 \\approx 6.7 \\times 10^{-7}$ N.',
    ],
    grades: [10],
  },
  {
    id: 'friction',
    name: ['Гулсалтын үрэлтийн хүч', 'Sliding friction'],
    latex: tex`F = \mu N`,
    vars: [
      v('F', 'үрэлтийн хүч', 'friction force', 'N'),
      v('\\mu', 'үрэлтийн коэффициент', 'coefficient of friction'),
      v('N', 'тулгуурын урвалын хүч', 'normal force', 'N'),
    ],
    usage: [
      'Гадаргуу дээгүүр гулсах биед үйлчлэх үрэлтийг олоход хэрэглэнэ.',
      'Use to find the friction on an object sliding over a surface.',
    ],
    example: [
      '$\\mu = 0{,}3$, $N = 50$ Н бол $F = 0{,}3 \\cdot 50 = 15$ Н.',
      'With $\\mu = 0.3$ and $N = 50$ N, $F = 0.3 \\cdot 50 = 15$ N.',
    ],
    grades: [7, 10],
  },
  {
    id: 'hooke',
    name: ['Гукийн хууль', "Hooke's law"],
    latex: tex`F = k x`,
    vars: [
      v('F', 'уян харимхайн хүч', 'elastic force', 'N'),
      v('k', 'пүршний хатуулаг', 'spring constant', 'N/m'),
      v('x', 'сунилт (хэв гажилт)', 'extension', 'm'),
    ],
    usage: [
      'Пүрш сунах буюу шахагдахад үүсэх хүчийг олно (уян харимхай хязгаарт).',
      'Use for the force of a stretched or compressed spring (within its elastic limit).',
    ],
    example: [
      '$k = 200$ Н/м пүршийг 0,05 м сунгахад $F = 200 \\cdot 0{,}05 = 10$ Н.',
      'Stretching a $k = 200$ N/m spring by 0.05 m: $F = 200 \\cdot 0.05 = 10$ N.',
    ],
    grades: [7, 10],
  },
  {
    id: 'momentum',
    name: ['Биеийн импульс', 'Momentum'],
    latex: tex`p = m v`,
    vars: [
      v('p', 'импульс', 'momentum', 'kg·m/s'),
      v('m', 'масс', 'mass', 'kg'),
      v('v', 'хурд', 'velocity', 'm/s'),
    ],
    usage: [
      'Мөргөлдөөн, түлхэлтийн бодлогод хэрэглэнэ.',
      'Use in collision and push-off problems.',
    ],
    example: [
      '60 кг хүн 2 м/с хурдтай гүйхэд $p = 60 \\cdot 2 = 120$ кг·м/с.',
      'A 60 kg runner at 2 m/s has $p = 60 \\cdot 2 = 120$ kg·m/s.',
    ],
    grades: [10],
  },
  {
    id: 'work',
    name: ['Механик ажил', 'Work'],
    latex: tex`A = F s \cos\alpha`,
    vars: [
      v('A', 'ажил', 'work', 'J'),
      v('F', 'хүч', 'force', 'N'),
      v('s', 'шилжилт', 'displacement', 'm'),
      v('\\alpha', 'хүч ба шилжилтийн хоорондох өнцөг', 'angle between force and displacement'),
    ],
    usage: [
      'Хүч биеийг шилжүүлэхэд хийсэн ажлыг олно.',
      'Use to find the work a force does when it moves an object.',
    ],
    example: [
      '20 Н хүчээр хайрцгийг хүчний чиглэлд 5 м түлхэхэд $A = 20 \\cdot 5 \\cdot \\cos 0^\\circ = 100$ Дж.',
      'Pushing a box 5 m with 20 N in the direction of motion: $A = 20 \\cdot 5 \\cdot \\cos 0^\\circ = 100$ J.',
    ],
    grades: [8, 10],
  },
  {
    id: 'power',
    name: ['Чадал', 'Power'],
    latex: tex`P = \frac{A}{t}`,
    vars: [
      v('P', 'чадал', 'power', 'W'),
      v('A', 'ажил', 'work', 'J'),
      v('t', 'хугацаа', 'time', 's'),
    ],
    usage: ['Ажил хэр хурдан хийгдэж байгааг олно.', 'Use to find how fast work is done.'],
    example: [
      '600 Дж ажлыг 30 с-д хийвэл $P = 600 / 30 = 20$ Вт.',
      'Doing 600 J of work in 30 s: $P = 600 / 30 = 20$ W.',
    ],
    grades: [8],
  },
  {
    id: 'kinetic-energy',
    name: ['Кинетик энерги', 'Kinetic energy'],
    latex: tex`E_k = \frac{m v^2}{2}`,
    vars: [
      v('E_k', 'кинетик энерги', 'kinetic energy', 'J'),
      v('m', 'масс', 'mass', 'kg'),
      v('v', 'хурд', 'speed', 'm/s'),
    ],
    usage: ['Хөдөлж буй биеийн энергийг олно.', 'Use to find the energy of a moving object.'],
    example: [
      '2 кг бөмбөг 3 м/с хурдтай бол $E_k = 2 \\cdot 3^2 / 2 = 9$ Дж.',
      'A 2 kg ball at 3 m/s has $E_k = 2 \\cdot 3^2 / 2 = 9$ J.',
    ],
    grades: [8, 10],
  },
  {
    id: 'potential-energy',
    name: ['Потенциал энерги', 'Gravitational potential energy'],
    latex: tex`E_p = m g h`,
    vars: [
      v('E_p', 'потенциал энерги', 'potential energy', 'J'),
      v('m', 'масс', 'mass', 'kg'),
      v('g', 'чөлөөт уналтын хурдатгал', 'free-fall acceleration', 'm/s²'),
      v('h', 'өндөр', 'height', 'm'),
    ],
    usage: [
      'Газраас дээш өргөгдсөн биеийн энергийг олно.',
      'Use for the energy of an object raised above the ground.',
    ],
    example: [
      '3 кг номыг 2 м өндөрт өргөхөд $E_p = 3 \\cdot 10 \\cdot 2 = 60$ Дж.',
      'Lifting a 3 kg book 2 m: $E_p = 3 \\cdot 10 \\cdot 2 = 60$ J.',
    ],
    grades: [8, 10],
  },
  {
    id: 'centripetal-acceleration',
    name: ['Төвд тэмүүлэх хурдатгал', 'Centripetal acceleration'],
    latex: tex`a = \frac{v^2}{R}`,
    vars: [
      v('a', 'төвд тэмүүлэх хурдатгал', 'centripetal acceleration', 'm/s²'),
      v('v', 'шугаман хурд', 'speed', 'm/s'),
      v('R', 'тойргийн радиус', 'radius of the circle', 'm'),
    ],
    usage: [
      'Тойрог замаар хөдлөх биеийн төв рүү чиглэсэн хурдатгалыг олно.',
      'Use for an object moving in a circle; the acceleration points to the centre.',
    ],
    example: [
      '$R = 10$ м тойрогт 5 м/с хурдтай бол $a = 5^2 / 10 = 2{,}5$ м/с².',
      'On a 10 m circle at 5 m/s: $a = 5^2 / 10 = 2.5$ m/s².',
    ],
    grades: [10],
  },
])
