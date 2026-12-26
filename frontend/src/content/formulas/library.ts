/**
 * MonPhy formula library — GENERATED from the two JSON files in docs/formulas/
 * (fizikiin_tomyoonii_san_mn.json = Mongolian master, physics_formulas_database.json = English).
 * Do not edit by hand: change the JSON and run `npm run formulas` in frontend/.
 */
import type { Formula, FormulaConstant, FormulaTopic } from '../types'

export const FORMULA_TOPICS: FormulaTopic[] = [
  {
    id: 'vectors',
    icon: '→',
    name: {
      mn: 'Вектор',
      en: 'Vectors',
    },
    description: {
      mn: 'Векторын модуль, проекц, нэмэх ба хасах, скаляр ба вектор үржвэр — кинематик, динамикийн суурь.',
      en: 'Magnitude, components, adding and subtracting vectors, dot and cross products: the basis of kinematics and dynamics.',
    },
  },
  {
    id: 'kinematics',
    icon: 'v',
    name: {
      mn: 'Механик: Кинематик',
      en: 'Mechanics: Kinematics',
    },
    description: {
      mn: 'Хүчний үйлчлэлийг тооцохгүйгээр биеийн хөдөлгөөнийг судлах бүлэг.',
      en: 'Describes how objects move, without looking at the forces that cause the motion.',
    },
  },
  {
    id: 'dynamics',
    icon: 'F',
    name: {
      mn: 'Механик: Динамик ба Таталцал',
      en: 'Mechanics: Dynamics & Gravitation',
    },
    description: {
      mn: 'Хүч ба хөдөлгөөний хоорондын хамаарлыг судлах хуулиуд.',
      en: 'The laws that connect forces and motion, including gravitation.',
    },
  },
  {
    id: 'statics-rotation',
    icon: 'M',
    name: {
      mn: 'Статик ба Эргэлдэх хөдөлгөөн',
      en: 'Statics & Rotational Mechanics',
    },
    description: {
      mn: 'Тэнцвэрийн нөхцөл ба хатуу биеийн эргэлдэх хөдөлгөөний томьёонууд.',
      en: 'Conditions for balance and the rotation of rigid bodies.',
    },
  },
  {
    id: 'work-energy',
    icon: 'E',
    name: {
      mn: 'Ажил, Энерги ба Импульс',
      en: 'Work, Energy & Momentum',
    },
    description: {
      mn: 'Хадгалагдах хуулиуд болон механик энергийн хувирал.',
      en: 'Conservation laws and how mechanical energy changes form.',
    },
  },
  {
    id: 'fluids',
    icon: 'ρ',
    name: {
      mn: 'Гидростатик ба Шингэний динамик',
      en: 'Hydrostatics & Fluid Dynamics',
    },
    description: {
      mn: 'Шингэн ба хийн даралт, хөвөх хүч, урсгалын хуулиуд.',
      en: 'Pressure in liquids and gases, buoyancy and the laws of flow.',
    },
  },
  {
    id: 'thermodynamics',
    icon: 'pV',
    name: {
      mn: 'Молекул физик ба Термодинамик',
      en: 'Molecular Physics & Thermodynamics',
    },
    description: {
      mn: 'Дулаан, температур, идеал хийн хуулиуд болон термодинамикийн хуулиуд.',
      en: 'Heat, temperature, the ideal gas laws and the laws of thermodynamics.',
    },
  },
  {
    id: 'waves',
    icon: 'λ',
    name: {
      mn: 'Хэлбэлзэл, Долгион ба Дуу',
      en: 'Oscillations, Waves & Acoustics',
    },
    description: {
      mn: 'Гармоник хэлбэлзэл, дүүжин, долгионы тархалт ба акустик.',
      en: 'Harmonic oscillations, pendulums, wave propagation and acoustics.',
    },
  },
  {
    id: 'electromagnetism',
    icon: 'I',
    name: {
      mn: 'Цахилгаан ба Соронзон',
      en: 'Electricity & Magnetism',
    },
    description: {
      mn: 'Цахилгаан статик, тогтмол ба хувьсах гүйдэл, соронзон орон, Максвеллийн тэгшитгэлүүд.',
      en: 'Electrostatics, direct and alternating current, magnetic fields and Maxwell’s equations.',
    },
  },
  {
    id: 'optics',
    icon: 'n',
    name: {
      mn: 'Оптик',
      en: 'Optics (Geometric & Wave)',
    },
    description: {
      mn: 'Геометр оптик, долгион оптик ба гэрлийн шинж чанарууд.',
      en: 'Geometric optics, wave optics and the properties of light.',
    },
  },
  {
    id: 'relativity',
    icon: 'c',
    name: {
      mn: 'Харьцангуй онол',
      en: 'Special & General Relativity',
    },
    description: {
      mn: 'Эйнштейний тусгай ба ерөнхий харьцангуй онолын томьёонууд.',
      en: 'Formulas from Einstein’s special and general relativity.',
    },
  },
  {
    id: 'quantum',
    icon: 'hν',
    name: {
      mn: 'Квант, Атом ба Цөмийн физик',
      en: 'Quantum, Atomic & Nuclear Physics',
    },
    description: {
      mn: 'Фотоэффект, атомын бүтэц, квант механик ба цөмийн задрал.',
      en: 'The photoelectric effect, atomic structure, quantum mechanics and nuclear decay.',
    },
  },
  {
    id: 'astrophysics',
    icon: '☉',
    name: {
      mn: 'Астрофизик ба Космологи',
      en: 'Astrophysics & Cosmology',
    },
    description: {
      mn: 'Од, хар нүх болон орчлон ертөнцийн тэлэлтийн томьёонууд.',
      en: 'Stars, black holes and the expansion of the universe.',
    },
  },
]

export const FORMULAS: Formula[] = [
  {
    id: 'vectors-magnitude-2d',
    topicId: 'vectors',
    name: {
      mn: 'Векторын модуль (хавтгайд)',
      en: 'Magnitude of a vector (2D)',
    },
    latex: '|\\vec{a}| = \\sqrt{a_x^2 + a_y^2}',
    variables: [
      {
        symbol: '|\\vec{a}|',
        meaning: {
          mn: 'векторын модуль (урт)',
          en: 'magnitude (length) of the vector',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
      {
        symbol: 'a_x, a_y',
        meaning: {
          mn: 'векторын проекцууд',
          en: 'components of the vector',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
    ],
  },
  {
    id: 'vectors-magnitude-3d',
    topicId: 'vectors',
    name: {
      mn: 'Векторын модуль (огторгуйд)',
      en: 'Magnitude of a vector (3D)',
    },
    latex: '|\\vec{a}| = \\sqrt{a_x^2 + a_y^2 + a_z^2}',
    variables: [
      {
        symbol: '|\\vec{a}|',
        meaning: {
          mn: 'векторын модуль',
          en: 'magnitude of the vector',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
      {
        symbol: 'a_x, a_y, a_z',
        meaning: {
          mn: 'векторын проекцууд',
          en: 'components of the vector',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
    ],
  },
  {
    id: 'vectors-components',
    topicId: 'vectors',
    name: {
      mn: 'Векторын проекцууд',
      en: 'Components of a vector',
    },
    latex: 'a_x = a \\cos\\alpha, \\quad a_y = a \\sin\\alpha',
    variables: [
      {
        symbol: 'a_x, a_y',
        meaning: {
          mn: 'тэнхлэг дээрх проекцууд',
          en: 'components along the axes',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
      {
        symbol: 'a',
        meaning: {
          mn: 'векторын модуль',
          en: 'magnitude of the vector',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
      {
        symbol: '\\alpha',
        meaning: {
          mn: 'вектор ба x тэнхлэгийн хоорондох өнцөг',
          en: 'angle between the vector and the x-axis',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
    ],
  },
  {
    id: 'vectors-direction',
    topicId: 'vectors',
    name: {
      mn: 'Векторын чиглэл',
      en: 'Direction of a vector',
    },
    latex: '\\tan\\alpha = \\frac{a_y}{a_x}',
    variables: [
      {
        symbol: '\\alpha',
        meaning: {
          mn: 'вектор ба x тэнхлэгийн хоорондох өнцөг',
          en: 'angle between the vector and the x-axis',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
      {
        symbol: 'a_x, a_y',
        meaning: {
          mn: 'векторын проекцууд',
          en: 'components of the vector',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
    ],
  },
  {
    id: 'vectors-sum-components',
    topicId: 'vectors',
    name: {
      mn: 'Векторуудыг проекцоор нь нэмэх',
      en: 'Adding vectors by components',
    },
    latex: 'c_x = a_x + b_x, \\quad c_y = a_y + b_y',
    variables: [
      {
        symbol: '\\vec{c} = \\vec{a} + \\vec{b}',
        meaning: {
          mn: 'нийлбэр вектор',
          en: 'sum vector',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
      {
        symbol: 'a_x, b_x',
        meaning: {
          mn: 'x тэнхлэг дээрх проекцууд',
          en: 'x-components',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
      {
        symbol: 'a_y, b_y',
        meaning: {
          mn: 'y тэнхлэг дээрх проекцууд',
          en: 'y-components',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
    ],
  },
  {
    id: 'vectors-resultant',
    topicId: 'vectors',
    name: {
      mn: 'Хоёр векторын нийлбэрийн модуль (косинусын теорем)',
      en: 'Magnitude of the sum of two vectors (law of cosines)',
    },
    latex: '|\\vec{a} + \\vec{b}| = \\sqrt{a^2 + b^2 + 2ab\\cos\\theta}',
    variables: [
      {
        symbol: 'a, b',
        meaning: {
          mn: 'векторуудын модуль',
          en: 'magnitudes of the vectors',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
      {
        symbol: '\\theta',
        meaning: {
          mn: 'векторуудын хоорондох өнцөг',
          en: 'angle between the vectors',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
    ],
  },
  {
    id: 'vectors-difference',
    topicId: 'vectors',
    name: {
      mn: 'Векторуудын ялгавар',
      en: 'Difference of two vectors',
    },
    latex: '\\vec{a} - \\vec{b} = \\vec{a} + (-\\vec{b})',
    variables: [
      {
        symbol: '\\vec{a}, \\vec{b}',
        meaning: {
          mn: 'векторууд',
          en: 'vectors',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
      {
        symbol: '-\\vec{b}',
        meaning: {
          mn: '$\\vec{b}$-тэй эсрэг чиглэлтэй, ижил урттай вектор',
          en: 'vector with the same length as $\\vec{b}$, opposite direction',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
    ],
  },
  {
    id: 'vectors-scalar-multiple',
    topicId: 'vectors',
    name: {
      mn: 'Векторыг тоогоор үржүүлэх',
      en: 'Multiplying a vector by a number',
    },
    latex: '|k\\vec{a}| = |k| \\cdot |\\vec{a}|',
    variables: [
      {
        symbol: 'k',
        meaning: {
          mn: 'тоо (k < 0 бол чиглэл эсрэгээрээ болно)',
          en: 'number (if k < 0 the direction reverses)',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
      {
        symbol: '\\vec{a}',
        meaning: {
          mn: 'вектор',
          en: 'vector',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
    ],
  },
  {
    id: 'vectors-unit-vector',
    topicId: 'vectors',
    name: {
      mn: 'Нэгж вектор',
      en: 'Unit vector',
    },
    latex: '\\hat{a} = \\frac{\\vec{a}}{|\\vec{a}|}',
    variables: [
      {
        symbol: '\\hat{a}',
        meaning: {
          mn: '$\\vec{a}$-ийн чиглэлтэй, урт нь 1 вектор',
          en: 'vector of length 1 in the direction of $\\vec{a}$',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
      {
        symbol: '|\\vec{a}|',
        meaning: {
          mn: 'векторын модуль',
          en: 'magnitude of the vector',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
    ],
  },
  {
    id: 'vectors-displacement',
    topicId: 'vectors',
    name: {
      mn: 'Шилжилтийн вектор',
      en: 'Displacement vector',
    },
    latex: '\\Delta\\vec{r} = \\vec{r}_2 - \\vec{r}_1',
    variables: [
      {
        symbol: '\\Delta\\vec{r}',
        meaning: {
          mn: 'шилжилт',
          en: 'displacement',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
      {
        symbol: '\\vec{r}_1, \\vec{r}_2',
        meaning: {
          mn: 'эхний ба эцсийн байрлалын радиус-вектор',
          en: 'initial and final position vectors',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
    ],
  },
  {
    id: 'vectors-dot-product',
    topicId: 'vectors',
    name: {
      mn: 'Скаляр үржвэр',
      en: 'Dot (scalar) product',
    },
    latex: '\\vec{a} \\cdot \\vec{b} = ab\\cos\\theta = a_x b_x + a_y b_y + a_z b_z',
    variables: [
      {
        symbol: 'a, b',
        meaning: {
          mn: 'векторуудын модуль',
          en: 'magnitudes of the vectors',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
      {
        symbol: '\\theta',
        meaning: {
          mn: 'векторуудын хоорондох өнцөг',
          en: 'angle between the vectors',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
      {
        symbol: 'a_x, b_x, …',
        meaning: {
          mn: 'векторуудын проекцууд',
          en: 'components of the vectors',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
    ],
  },
  {
    id: 'vectors-angle-between',
    topicId: 'vectors',
    name: {
      mn: 'Хоёр векторын хоорондох өнцөг',
      en: 'Angle between two vectors',
    },
    latex: '\\cos\\theta = \\frac{\\vec{a} \\cdot \\vec{b}}{ab}',
    variables: [
      {
        symbol: '\\theta',
        meaning: {
          mn: 'векторуудын хоорондох өнцөг',
          en: 'angle between the vectors',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
      {
        symbol: '\\vec{a} \\cdot \\vec{b}',
        meaning: {
          mn: 'скаляр үржвэр',
          en: 'dot product',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
      {
        symbol: 'a, b',
        meaning: {
          mn: 'векторуудын модуль',
          en: 'magnitudes of the vectors',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
    ],
  },
  {
    id: 'vectors-projection',
    topicId: 'vectors',
    name: {
      mn: 'Векторын нөгөө вектор дээрх проекц',
      en: 'Projection of one vector onto another',
    },
    latex: 'a_b = a\\cos\\theta = \\frac{\\vec{a} \\cdot \\vec{b}}{b}',
    variables: [
      {
        symbol: 'a_b',
        meaning: {
          mn: '$\\vec{a}$-ийн $\\vec{b}$ чиглэл дээрх проекц',
          en: 'component of $\\vec{a}$ along $\\vec{b}$',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
      {
        symbol: '\\theta',
        meaning: {
          mn: 'векторуудын хоорондох өнцөг',
          en: 'angle between the vectors',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
      {
        symbol: 'a, b',
        meaning: {
          mn: 'векторуудын модуль',
          en: 'magnitudes of the vectors',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
    ],
  },
  {
    id: 'vectors-cross-product',
    topicId: 'vectors',
    name: {
      mn: 'Вектор үржвэрийн модуль',
      en: 'Magnitude of the cross (vector) product',
    },
    latex: '|\\vec{a} \\times \\vec{b}| = ab\\sin\\theta',
    variables: [
      {
        symbol: 'a, b',
        meaning: {
          mn: 'векторуудын модуль',
          en: 'magnitudes of the vectors',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
      {
        symbol: '\\theta',
        meaning: {
          mn: 'векторуудын хоорондох өнцөг',
          en: 'angle between the vectors',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
    ],
  },
  {
    id: 'vectors-work-dot',
    topicId: 'vectors',
    name: {
      mn: 'Ажлыг скаляр үржвэрээр илэрхийлэх',
      en: 'Work as a dot product',
    },
    latex: 'A = \\vec{F} \\cdot \\Delta\\vec{r} = F s \\cos\\alpha',
    latexEn: 'W = \\vec{F} \\cdot \\Delta\\vec{r} = F s \\cos\\alpha',
    variables: [
      {
        symbol: 'A',
        meaning: {
          mn: 'ажил',
          en: 'work',
        },
        unit: {
          mn: 'Ж',
          en: 'J',
        },
        symbolEn: 'W',
      },
      {
        symbol: 'F',
        meaning: {
          mn: 'хүч',
          en: 'force',
        },
        unit: {
          mn: 'Н',
          en: 'N',
        },
      },
      {
        symbol: 's',
        meaning: {
          mn: 'шилжилтийн модуль',
          en: 'magnitude of displacement',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
      {
        symbol: '\\alpha',
        meaning: {
          mn: 'хүч ба шилжилтийн хоорондох өнцөг',
          en: 'angle between force and displacement',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
    ],
  },
  {
    id: 'vectors-relative-velocity',
    topicId: 'vectors',
    name: {
      mn: 'Харьцангуй хурд',
      en: 'Relative velocity',
    },
    latex: '\\vec{v}_{AB} = \\vec{v}_A - \\vec{v}_B',
    variables: [
      {
        symbol: '\\vec{v}_{AB}',
        meaning: {
          mn: 'A биеийн B биетэй харьцангуй хурд',
          en: 'velocity of A relative to B',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
      {
        symbol: '\\vec{v}_A, \\vec{v}_B',
        meaning: {
          mn: 'биеүдийн газартай харьцангуй хурд',
          en: 'velocities of the bodies relative to the ground',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
    ],
  },
  {
    id: 'kinematics-01',
    topicId: 'kinematics',
    name: {
      mn: 'Жигд хөдөлгөөний хурд',
      en: 'Uniform Velocity',
    },
    latex: 'v = \\frac{s}{t}',
    variables: [
      {
        symbol: 'v',
        meaning: {
          mn: 'хурд',
          en: 'velocity',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
      {
        symbol: 's',
        meaning: {
          mn: 'туулах зам',
          en: 'displacement',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
      {
        symbol: 't',
        meaning: {
          mn: 'хугацаа',
          en: 'time',
        },
        unit: {
          mn: 'с',
          en: 's',
        },
      },
    ],
    usage: {
      mn: 'Жигд хөдөлгөөнд биеийн хурдыг олоход хэрэглэнэ.',
      en: 'Use for uniform motion to find how fast an object moves.',
    },
    example: {
      mn: 'Машин 100 м замыг 20 с-д туулсан бол $v = 100 / 20 = 5$ м/с.',
      en: 'A car covers 100 m in 20 s, so $v = 100 / 20 = 5$ m/s.',
    },
    grades: [7],
  },
  {
    id: 'kinematics-02',
    topicId: 'kinematics',
    name: {
      mn: 'Хурдатгал',
      en: 'Acceleration',
    },
    latex: 'a = \\frac{v - v_0}{t}',
    variables: [
      {
        symbol: 'a',
        meaning: {
          mn: 'хурдатгал',
          en: 'acceleration',
        },
        unit: {
          mn: 'м/с²',
          en: 'm/s²',
        },
      },
      {
        symbol: 'v',
        meaning: {
          mn: 'эцсийн хурд',
          en: 'final velocity',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
      {
        symbol: 'v_0',
        meaning: {
          mn: 'анхны хурд',
          en: 'initial velocity',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
      {
        symbol: 't',
        meaning: {
          mn: 'хугацаа',
          en: 'time',
        },
        unit: {
          mn: 'с',
          en: 's',
        },
      },
    ],
    usage: {
      mn: 'Жигд хувьсах хөдөлгөөнд хурд хэр хурдан өөрчлөгдөхийг олоход хэрэглэнэ.',
      en: 'Use for uniformly accelerated motion to find how quickly velocity changes.',
    },
    example: {
      mn: 'Дугуй 4 с-д 2 м/с-ээс 10 м/с хүртэл хурдсав: $a = (10 - 2) / 4 = 2$ м/с².',
      en: 'A bike speeds up from 2 m/s to 10 m/s in 4 s: $a = (10 - 2) / 4 = 2$ m/s².',
    },
    grades: [9, 10],
  },
  {
    id: 'kinematics-03',
    topicId: 'kinematics',
    name: {
      mn: 'Жигд хувьсах хөдөлгөөний хурд',
      en: 'Velocity (Constant Acceleration)',
    },
    latex: 'v = v_0 + a t',
    variables: [
      {
        symbol: 'v',
        meaning: {
          mn: 'хурд',
          en: 'final velocity',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
      {
        symbol: 'v_0',
        meaning: {
          mn: 'анхны хурд',
          en: 'initial velocity',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
      {
        symbol: 'a',
        meaning: {
          mn: 'хурдатгал',
          en: 'acceleration',
        },
        unit: {
          mn: 'м/с²',
          en: 'm/s²',
        },
      },
      {
        symbol: 't',
        meaning: {
          mn: 'хугацаа',
          en: 'time',
        },
        unit: {
          mn: 'с',
          en: 's',
        },
      },
    ],
  },
  {
    id: 'kinematics-04',
    topicId: 'kinematics',
    name: {
      mn: 'Жигд хувьсах хөдөлгөөний шилжилт',
      en: 'Displacement (Constant Acceleration)',
    },
    latex: 's = v_0 t + \\frac{a t^2}{2}',
    variables: [
      {
        symbol: 's',
        meaning: {
          mn: 'шилжилт',
          en: 'displacement',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
      {
        symbol: 'v_0',
        meaning: {
          mn: 'анхны хурд',
          en: 'initial velocity',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
      {
        symbol: 'a',
        meaning: {
          mn: 'хурдатгал',
          en: 'acceleration',
        },
        unit: {
          mn: 'м/с²',
          en: 'm/s²',
        },
      },
      {
        symbol: 't',
        meaning: {
          mn: 'хугацаа',
          en: 'time',
        },
        unit: {
          mn: 'с',
          en: 's',
        },
      },
    ],
    usage: {
      mn: 'Хурдатгал тогтмол үед тодорхой хугацаанд хэр хол явсныг олно.',
      en: 'Use when acceleration is constant to find how far an object goes in a given time.',
    },
    example: {
      mn: 'Тайван байдлаас 2 м/с² хурдатгалтай 4 с хөдөлбөл $s = 0 + 2 \\cdot 4^2 / 2 = 16$ м.',
      en: 'Starting from rest with 2 m/s² for 4 s: $s = 0 + 2 \\cdot 4^2 / 2 = 16$ m.',
    },
    grades: [10],
  },
  {
    id: 'kinematics-05',
    topicId: 'kinematics',
    name: {
      mn: 'Хугацаанаас хамаарахгүй хурдны томьёо',
      en: 'Time-Independent Velocity',
    },
    latex: 'v^2 - v_0^2 = 2 a s',
    variables: [
      {
        symbol: 'v',
        meaning: {
          mn: 'эцсийн хурд',
          en: 'final velocity',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
      {
        symbol: 'v_0',
        meaning: {
          mn: 'анхны хурд',
          en: 'initial velocity',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
      {
        symbol: 'a',
        meaning: {
          mn: 'хурдатгал',
          en: 'acceleration',
        },
        unit: {
          mn: 'м/с²',
          en: 'm/s²',
        },
      },
      {
        symbol: 's',
        meaning: {
          mn: 'шилжилт',
          en: 'displacement',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
    ],
  },
  {
    id: 'kinematics-06',
    topicId: 'kinematics',
    name: {
      mn: 'Чөлөөт уналтын өндөр',
      en: 'Free Fall Height',
    },
    latex: 'h = \\frac{g t^2}{2}',
    variables: [
      {
        symbol: 'h',
        meaning: {
          mn: 'өндөр',
          en: 'height',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
      {
        symbol: 'g',
        meaning: {
          mn: 'чөлөөт уналтын хурдатгал',
          en: 'gravitational acceleration (9.81 m/s²)',
        },
        unit: {
          mn: 'м/с²',
          en: 'm/s²',
        },
      },
      {
        symbol: 't',
        meaning: {
          mn: 'унах хугацаа',
          en: 'time',
        },
        unit: {
          mn: 'с',
          en: 's',
        },
      },
    ],
  },
  {
    id: 'kinematics-07',
    topicId: 'kinematics',
    name: {
      mn: 'Өнцгөөр шидэгдсэн биеийн хөөрөх өндөр',
      en: 'Projectile Maximum Height',
    },
    latex: 'H = \\frac{v_0^2 \\sin^2\\alpha}{2g}',
    variables: [
      {
        symbol: 'H',
        meaning: {
          mn: 'хамгийн их өндөр',
          en: 'max height',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
      {
        symbol: 'v_0',
        meaning: {
          mn: 'анхны хурд',
          en: 'launch speed',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
      {
        symbol: '\\alpha',
        meaning: {
          mn: 'шидэлтийн өнцөг',
          en: 'launch angle',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
      {
        symbol: 'g',
        meaning: {
          mn: 'чөлөөт уналтын хурдатгал',
          en: 'gravity',
        },
        unit: {
          mn: 'м/с²',
          en: 'm/s²',
        },
      },
    ],
  },
  {
    id: 'kinematics-08',
    topicId: 'kinematics',
    name: {
      mn: 'Өнцгөөр шидэгдсэн биеийн тусгалын зай',
      en: 'Projectile Range',
    },
    latex: 'L = \\frac{v_0^2 \\sin(2\\alpha)}{g}',
    variables: [
      {
        symbol: 'L',
        meaning: {
          mn: 'тусгалын зай',
          en: 'horizontal range',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
      {
        symbol: 'v_0',
        meaning: {
          mn: 'анхны хурд',
          en: 'launch speed',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
      {
        symbol: '\\alpha',
        meaning: {
          mn: 'шидэлтийн өнцөг',
          en: 'launch angle',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
      {
        symbol: 'g',
        meaning: {
          mn: 'чөлөөт уналтын хурдатгал',
          en: 'gravity',
        },
        unit: {
          mn: 'м/с²',
          en: 'm/s²',
        },
      },
    ],
  },
  {
    id: 'kinematics-09',
    topicId: 'kinematics',
    name: {
      mn: 'Тойргоор эргэх хөдөлгөөний шугаман хурд',
      en: 'Linear and Angular Velocity',
    },
    latex: 'v = \\omega R = \\frac{2\\pi R}{T}',
    variables: [
      {
        symbol: 'v',
        meaning: {
          mn: 'шугаман хурд',
          en: 'linear speed',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
      {
        symbol: '\\omega',
        meaning: {
          mn: 'өнцөг хурд',
          en: 'angular velocity',
        },
        unit: {
          mn: 'рад/с',
          en: 'rad/s',
        },
      },
      {
        symbol: 'R',
        meaning: {
          mn: 'радиус',
          en: 'radius',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
      {
        symbol: 'T',
        meaning: {
          mn: 'эргэлтийн үе',
          en: 'period',
        },
        unit: {
          mn: 'с',
          en: 's',
        },
      },
    ],
  },
  {
    id: 'kinematics-10',
    topicId: 'kinematics',
    name: {
      mn: 'Төвд тэмүүлэх хурдатгал',
      en: 'Centripetal Acceleration',
    },
    latex: 'a_n = \\frac{v^2}{R} = \\omega^2 R',
    variables: [
      {
        symbol: 'a_n',
        meaning: {
          mn: 'төвд тэмүүлэх хурдатгал',
          en: 'centripetal acceleration',
        },
        unit: {
          mn: 'м/с²',
          en: 'm/s²',
        },
      },
      {
        symbol: 'v',
        meaning: {
          mn: 'шугаман хурд',
          en: 'speed',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
      {
        symbol: 'R',
        meaning: {
          mn: 'радиус',
          en: 'radius',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
      {
        symbol: '\\omega',
        meaning: {
          mn: 'өнцөг хурд',
          en: 'angular velocity',
        },
        unit: {
          mn: 'рад/с',
          en: 'rad/s',
        },
      },
    ],
  },
  {
    id: 'kinematics-average-speed',
    topicId: 'kinematics',
    name: {
      mn: 'Дундаж хурд',
      en: 'Average speed',
    },
    latex: '\\bar{v} = \\frac{s_1 + s_2}{t_1 + t_2}',
    variables: [
      {
        symbol: '\\bar{v}',
        meaning: {
          mn: 'дундаж хурд',
          en: 'average speed',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
      {
        symbol: 's_1, s_2',
        meaning: {
          mn: 'хэсэг бүрийн зам',
          en: 'distance of each part',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
      {
        symbol: 't_1, t_2',
        meaning: {
          mn: 'хэсэг бүрийн хугацаа',
          en: 'time of each part',
        },
        unit: {
          mn: 'с',
          en: 's',
        },
      },
    ],
  },
  {
    id: 'kinematics-velocity-addition',
    topicId: 'kinematics',
    name: {
      mn: 'Хурд нэмэх дүрэм (сонгодог)',
      en: 'Classical velocity addition',
    },
    latex: '\\vec{v} = \\vec{v}_1 + \\vec{v}_2',
    variables: [
      {
        symbol: 'v',
        meaning: {
          mn: 'үл хөдлөх системтэй харьцангуй хурд',
          en: 'velocity relative to the fixed frame',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
      {
        symbol: 'v_1',
        meaning: {
          mn: 'хөдлөх системтэй харьцангуй хурд',
          en: 'velocity relative to the moving frame',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
      {
        symbol: 'v_2',
        meaning: {
          mn: 'хөдлөх системийн хурд',
          en: 'velocity of the moving frame',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
    ],
  },
  {
    id: 'kinematics-displacement-average',
    topicId: 'kinematics',
    name: {
      mn: 'Шилжилт (дундаж хурдаар)',
      en: 'Displacement from average velocity',
    },
    latex: 's = \\frac{v_0 + v}{2} t',
    variables: [
      {
        symbol: 's',
        meaning: {
          mn: 'шилжилт',
          en: 'displacement',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
      {
        symbol: 'v_0',
        meaning: {
          mn: 'анхны хурд',
          en: 'initial velocity',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
      {
        symbol: 'v',
        meaning: {
          mn: 'эцсийн хурд',
          en: 'final velocity',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
      {
        symbol: 't',
        meaning: {
          mn: 'хугацаа',
          en: 'time',
        },
        unit: {
          mn: 'с',
          en: 's',
        },
      },
    ],
  },
  {
    id: 'kinematics-free-fall-speed',
    topicId: 'kinematics',
    name: {
      mn: 'Чөлөөт уналтын хурд',
      en: 'Free-fall speed',
    },
    latex: 'v = g t = \\sqrt{2 g h}',
    variables: [
      {
        symbol: 'v',
        meaning: {
          mn: 'хурд',
          en: 'speed',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
      {
        symbol: 'g',
        meaning: {
          mn: 'чөлөөт уналтын хурдатгал',
          en: 'free-fall acceleration',
        },
        unit: {
          mn: 'м/с²',
          en: 'm/s²',
        },
      },
      {
        symbol: 't',
        meaning: {
          mn: 'унасан хугацаа',
          en: 'time of fall',
        },
        unit: {
          mn: 'с',
          en: 's',
        },
      },
      {
        symbol: 'h',
        meaning: {
          mn: 'унасан өндөр',
          en: 'height fallen',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
    ],
  },
  {
    id: 'kinematics-flight-time',
    topicId: 'kinematics',
    name: {
      mn: 'Өнцгөөр шидэгдсэн биеийн нислэгийн хугацаа',
      en: 'Projectile flight time',
    },
    latex: 't = \\frac{2 v_0 \\sin\\alpha}{g}',
    variables: [
      {
        symbol: 't',
        meaning: {
          mn: 'нислэгийн хугацаа',
          en: 'time of flight',
        },
        unit: {
          mn: 'с',
          en: 's',
        },
      },
      {
        symbol: 'v_0',
        meaning: {
          mn: 'анхны хурд',
          en: 'launch speed',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
      {
        symbol: '\\alpha',
        meaning: {
          mn: 'шидэлтийн өнцөг',
          en: 'launch angle',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
      {
        symbol: 'g',
        meaning: {
          mn: 'чөлөөт уналтын хурдатгал',
          en: 'free-fall acceleration',
        },
        unit: {
          mn: 'м/с²',
          en: 'm/s²',
        },
      },
    ],
  },
  {
    id: 'kinematics-horizontal-throw',
    topicId: 'kinematics',
    name: {
      mn: 'Хэвтээ шидэлтийн тусгалын зай',
      en: 'Range of a horizontal throw',
    },
    latex: 'L = v_0 \\sqrt{\\frac{2 h}{g}}',
    variables: [
      {
        symbol: 'L',
        meaning: {
          mn: 'тусгалын зай',
          en: 'horizontal range',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
      {
        symbol: 'v_0',
        meaning: {
          mn: 'хэвтээ анхны хурд',
          en: 'horizontal launch speed',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
      {
        symbol: 'h',
        meaning: {
          mn: 'шидсэн өндөр',
          en: 'launch height',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
      {
        symbol: 'g',
        meaning: {
          mn: 'чөлөөт уналтын хурдатгал',
          en: 'free-fall acceleration',
        },
        unit: {
          mn: 'м/с²',
          en: 'm/s²',
        },
      },
    ],
  },
  {
    id: 'kinematics-trajectory',
    topicId: 'kinematics',
    name: {
      mn: 'Шидэгдсэн биеийн траекторын тэгшитгэл',
      en: 'Projectile trajectory equation',
    },
    latex: 'y = x \\tan\\alpha - \\frac{g x^2}{2 v_0^2 \\cos^2\\alpha}',
    variables: [
      {
        symbol: 'x, y',
        meaning: {
          mn: 'хэвтээ ба босоо координат',
          en: 'horizontal and vertical coordinates',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
      {
        symbol: '\\alpha',
        meaning: {
          mn: 'шидэлтийн өнцөг',
          en: 'launch angle',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
      {
        symbol: 'v_0',
        meaning: {
          mn: 'анхны хурд',
          en: 'launch speed',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
      {
        symbol: 'g',
        meaning: {
          mn: 'чөлөөт уналтын хурдатгал',
          en: 'free-fall acceleration',
        },
        unit: {
          mn: 'м/с²',
          en: 'm/s²',
        },
      },
    ],
  },
  {
    id: 'kinematics-angular-velocity',
    topicId: 'kinematics',
    name: {
      mn: 'Өнцөг хурд',
      en: 'Angular velocity',
    },
    latex: '\\omega = \\frac{\\Delta\\varphi}{\\Delta t} = 2\\pi n',
    variables: [
      {
        symbol: '\\omega',
        meaning: {
          mn: 'өнцөг хурд',
          en: 'angular velocity',
        },
        unit: {
          mn: 'рад/с',
          en: 'rad/s',
        },
      },
      {
        symbol: '\\Delta\\varphi',
        meaning: {
          mn: 'эргэлтийн өнцөг',
          en: 'angle turned',
        },
        unit: {
          mn: 'рад',
          en: 'rad',
        },
      },
      {
        symbol: '\\Delta t',
        meaning: {
          mn: 'хугацаа',
          en: 'time',
        },
        unit: {
          mn: 'с',
          en: 's',
        },
      },
      {
        symbol: 'n',
        meaning: {
          mn: 'эргэлтийн давтамж',
          en: 'rotation frequency',
        },
        unit: {
          mn: 'с⁻¹',
          en: 's⁻¹',
        },
      },
    ],
  },
  {
    id: 'kinematics-arc-length',
    topicId: 'kinematics',
    name: {
      mn: 'Нумын урт',
      en: 'Arc length',
    },
    latex: 's = \\varphi R',
    variables: [
      {
        symbol: 's',
        meaning: {
          mn: 'нумын урт (туулсан зам)',
          en: 'arc length (distance travelled)',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
      {
        symbol: '\\varphi',
        meaning: {
          mn: 'эргэлтийн өнцөг',
          en: 'angle turned',
        },
        unit: {
          mn: 'рад',
          en: 'rad',
        },
      },
      {
        symbol: 'R',
        meaning: {
          mn: 'радиус',
          en: 'radius',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
    ],
  },
  {
    id: 'kinematics-rotation-period',
    topicId: 'kinematics',
    name: {
      mn: 'Эргэлтийн үе ба давтамж',
      en: 'Period and frequency of rotation',
    },
    latex: 'T = \\frac{t}{N} = \\frac{1}{n}',
    variables: [
      {
        symbol: 'T',
        meaning: {
          mn: 'эргэлтийн үе',
          en: 'period of rotation',
        },
        unit: {
          mn: 'с',
          en: 's',
        },
      },
      {
        symbol: 't',
        meaning: {
          mn: 'нийт хугацаа',
          en: 'total time',
        },
        unit: {
          mn: 'с',
          en: 's',
        },
      },
      {
        symbol: 'N',
        meaning: {
          mn: 'эргэлтийн тоо',
          en: 'number of turns',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
      {
        symbol: 'n',
        meaning: {
          mn: 'эргэлтийн давтамж',
          en: 'rotation frequency',
        },
        unit: {
          mn: 'с⁻¹',
          en: 's⁻¹',
        },
      },
    ],
  },
  {
    id: 'dynamics-01',
    topicId: 'dynamics',
    name: {
      mn: 'Ньютоны II хууль',
      en: "Newton's Second Law",
    },
    latex: '\\vec{F} = m \\vec{a}',
    variables: [
      {
        symbol: 'F',
        meaning: {
          mn: 'нийлбэр хүч',
          en: 'net force',
        },
        unit: {
          mn: 'Н',
          en: 'N',
        },
      },
      {
        symbol: 'm',
        meaning: {
          mn: 'масс',
          en: 'mass',
        },
        unit: {
          mn: 'кг',
          en: 'kg',
        },
      },
      {
        symbol: 'a',
        meaning: {
          mn: 'хурдатгал',
          en: 'acceleration',
        },
        unit: {
          mn: 'м/с²',
          en: 'm/s²',
        },
      },
    ],
  },
  {
    id: 'dynamics-02',
    topicId: 'dynamics',
    name: {
      mn: 'Хүндийн хүч',
      en: 'Gravitational Force (Weight)',
    },
    latex: 'F_g = m g',
    variables: [
      {
        symbol: 'F_g',
        meaning: {
          mn: 'хүндийн хүч',
          en: 'weight',
        },
        unit: {
          mn: 'Н',
          en: 'N',
        },
      },
      {
        symbol: 'm',
        meaning: {
          mn: 'масс',
          en: 'mass',
        },
        unit: {
          mn: 'кг',
          en: 'kg',
        },
      },
      {
        symbol: 'g',
        meaning: {
          mn: 'чөлөөт уналтын хурдатгал',
          en: 'gravitational field strength',
        },
        unit: {
          mn: 'м/с²',
          en: 'm/s²',
        },
      },
    ],
  },
  {
    id: 'dynamics-03',
    topicId: 'dynamics',
    name: {
      mn: 'Үрэлтийн хүч',
      en: 'Kinetic Friction Force',
    },
    latex: 'F_{\\text{үр}} = \\mu N',
    latexEn: 'F_{\\text{f}} = \\mu N',
    variables: [
      {
        symbol: 'F_{\\text{үр}}',
        symbolEn: 'F_{\\text{f}}',
        meaning: {
          mn: 'үрэлтийн хүч',
          en: 'friction force',
        },
        unit: {
          mn: 'Н',
          en: 'N',
        },
      },
      {
        symbol: '\\mu',
        meaning: {
          mn: 'үрэлтийн коэффициент',
          en: 'coefficient of friction',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
      {
        symbol: 'N',
        meaning: {
          mn: 'тулгуурын реакцын хүч',
          en: 'normal force',
        },
        unit: {
          mn: 'Н',
          en: 'N',
        },
      },
    ],
  },
  {
    id: 'dynamics-04',
    topicId: 'dynamics',
    name: {
      mn: 'Гукийн хууль (Уян харимхайн хүч)',
      en: "Hooke's Law (Elastic Force)",
    },
    latex: 'F_{\\text{ух}} = -k x',
    latexEn: 'F_{\\text{e}} = -k x',
    variables: [
      {
        symbol: 'F_{\\text{ух}}',
        symbolEn: 'F_{\\text{e}}',
        meaning: {
          mn: 'уян харимхайн хүч',
          en: 'elastic (restoring) force',
        },
        unit: {
          mn: 'Н',
          en: 'N',
        },
      },
      {
        symbol: 'k',
        meaning: {
          mn: 'пүршний хат',
          en: 'spring constant',
        },
        unit: {
          mn: 'Н/м',
          en: 'N/m',
        },
      },
      {
        symbol: 'x',
        meaning: {
          mn: 'суналт буюу агшилт',
          en: 'displacement',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
    ],
  },
  {
    id: 'dynamics-05',
    topicId: 'dynamics',
    name: {
      mn: 'Бүх ертөнцийн таталцлын хууль',
      en: 'Universal Law of Gravitation',
    },
    latex: 'F = G \\frac{m_1 m_2}{r^2}',
    variables: [
      {
        symbol: 'F',
        meaning: {
          mn: 'таталцлын хүч',
          en: 'gravitational force',
        },
        unit: {
          mn: 'Н',
          en: 'N',
        },
      },
      {
        symbol: 'G',
        meaning: {
          mn: 'гравитацийн тогтмол (6,674 × 10⁻¹¹)',
          en: 'gravitational constant (6.674 × 10⁻¹¹)',
        },
        unit: {
          mn: 'Н·м²/кг²',
          en: 'N·m²/kg²',
        },
      },
      {
        symbol: 'm_1, m_2',
        meaning: {
          mn: 'биесийн масс',
          en: 'masses',
        },
        unit: {
          mn: 'кг',
          en: 'kg',
        },
      },
      {
        symbol: 'r',
        meaning: {
          mn: 'төвүүдийн хоорондох зай',
          en: 'distance',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
    ],
    usage: {
      mn: 'Масстай хоёр бие бие биеэ ямар хүчээр татахыг олно.',
      en: 'Use to find the attraction between any two masses.',
    },
    example: {
      mn: 'Тус бүр 1000 кг, 10 м зайтай хоёр биеийн хооронд $F = 6{,}67 \\cdot 10^{-11} \\cdot 10^6 / 10^2 \\approx 6{,}7 \\cdot 10^{-7}$ Н.',
      en: 'Two 1000 kg bodies 10 m apart: $F = 6.67 \\times 10^{-11} \\cdot 10^6 / 10^2 \\approx 6.7 \\times 10^{-7}$ N.',
    },
    grades: [10],
  },
  {
    id: 'dynamics-06',
    topicId: 'dynamics',
    name: {
      mn: 'Нэгдүгээр сансрын хурд',
      en: 'First Cosmic Velocity (Orbital Speed)',
    },
    latex: 'v_1 = \\sqrt{\\frac{G M}{R}} = \\sqrt{g R}',
    variables: [
      {
        symbol: 'v_1',
        meaning: {
          mn: 'тойрог замын хурд',
          en: 'orbital speed',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
      {
        symbol: 'G',
        meaning: {
          mn: 'гравитацийн тогтмол (6,674 × 10⁻¹¹)',
          en: 'gravitational constant (6.674 × 10⁻¹¹)',
        },
        unit: {
          mn: 'Н·м²/кг²',
          en: 'N·m²/kg²',
        },
      },
      {
        symbol: 'M',
        meaning: {
          mn: 'гарагийн масс',
          en: 'planet mass',
        },
        unit: {
          mn: 'кг',
          en: 'kg',
        },
      },
      {
        symbol: 'R',
        meaning: {
          mn: 'гарагийн радиус',
          en: 'radius',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
    ],
  },
  {
    id: 'dynamics-07',
    topicId: 'dynamics',
    name: {
      mn: 'Хоёрдугаар сансрын хурд',
      en: 'Second Cosmic Velocity (Escape Speed)',
    },
    latex: 'v_2 = \\sqrt{\\frac{2 G M}{R}} = \\sqrt{2} v_1',
    variables: [
      {
        symbol: 'v_2',
        meaning: {
          mn: 'таталцлаас гарах хурд',
          en: 'escape speed',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
      {
        symbol: 'v_1',
        meaning: {
          mn: 'нэгдүгээр сансрын хурд',
          en: 'first cosmic velocity',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
    ],
  },
  {
    id: 'dynamics-08',
    topicId: 'dynamics',
    name: {
      mn: 'Кеплерийн III хууль',
      en: "Kepler's Third Law",
    },
    latex: '\\frac{T^2}{a^3} = \\frac{4\\pi^2}{G M}',
    variables: [
      {
        symbol: 'T',
        meaning: {
          mn: 'тойрох үе',
          en: 'orbital period',
        },
        unit: {
          mn: 'с',
          en: 's',
        },
      },
      {
        symbol: 'a',
        meaning: {
          mn: 'их хагас тэнхлэг',
          en: 'semi-major axis',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
      {
        symbol: 'M',
        meaning: {
          mn: 'төв биеийн масс',
          en: 'mass of the central body',
        },
        unit: {
          mn: 'кг',
          en: 'kg',
        },
      },
    ],
  },
  {
    id: 'dynamics-newton-3',
    topicId: 'dynamics',
    name: {
      mn: 'Ньютоны III хууль',
      en: "Newton's third law",
    },
    latex: '\\vec{F}_{12} = -\\vec{F}_{21}',
    variables: [
      {
        symbol: '\\vec{F}_{12}',
        meaning: {
          mn: '1-р биед 2-р биеийн үйлчлэх хүч',
          en: 'force of body 2 on body 1',
        },
        unit: {
          mn: 'Н',
          en: 'N',
        },
      },
      {
        symbol: '\\vec{F}_{21}',
        meaning: {
          mn: '2-р биед 1-р биеийн үйлчлэх хүч',
          en: 'force of body 1 on body 2',
        },
        unit: {
          mn: 'Н',
          en: 'N',
        },
      },
    ],
  },
  {
    id: 'dynamics-newton-1',
    topicId: 'dynamics',
    name: {
      mn: 'Ньютоны I хууль (инерцийн хууль)',
      en: "Newton's first law (law of inertia)",
    },
    latex: '\\sum \\vec{F} = 0 \\Rightarrow \\vec{v} = \\text{const}',
    variables: [
      {
        symbol: '\\sum \\vec{F}',
        meaning: {
          mn: 'биед үйлчлэх хүчнүүдийн нийлбэр',
          en: 'sum of the forces on the body',
        },
        unit: {
          mn: 'Н',
          en: 'N',
        },
      },
      {
        symbol: 'v',
        meaning: {
          mn: 'хурд',
          en: 'velocity',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
    ],
  },
  {
    id: 'dynamics-resultant',
    topicId: 'dynamics',
    name: {
      mn: 'Тэнцүү үйлчлэгч хүч',
      en: 'Net (resultant) force',
    },
    latex: '\\vec{F} = \\vec{F}_1 + \\vec{F}_2 + \\dots + \\vec{F}_n',
    variables: [
      {
        symbol: '\\vec{F}',
        meaning: {
          mn: 'тэнцүү үйлчлэгч хүч',
          en: 'net force',
        },
        unit: {
          mn: 'Н',
          en: 'N',
        },
      },
      {
        symbol: '\\vec{F}_i',
        meaning: {
          mn: 'биед үйлчлэх хүчнүүд',
          en: 'individual forces',
        },
        unit: {
          mn: 'Н',
          en: 'N',
        },
      },
    ],
  },
  {
    id: 'dynamics-incline-forces',
    topicId: 'dynamics',
    name: {
      mn: 'Налуу хавтгай дээрх хүндийн хүчний байгуулагчид',
      en: 'Components of gravity on an incline',
    },
    latex: 'F_{\\parallel} = m g \\sin\\alpha, \\quad N = m g \\cos\\alpha',
    variables: [
      {
        symbol: 'F_{\\parallel}',
        meaning: {
          mn: 'налуугийн дагуух байгуулагч',
          en: 'component along the slope',
        },
        unit: {
          mn: 'Н',
          en: 'N',
        },
      },
      {
        symbol: 'N',
        meaning: {
          mn: 'тулгуурын урвалын хүч',
          en: 'normal force',
        },
        unit: {
          mn: 'Н',
          en: 'N',
        },
      },
      {
        symbol: 'm',
        meaning: {
          mn: 'масс',
          en: 'mass',
        },
        unit: {
          mn: 'кг',
          en: 'kg',
        },
      },
      {
        symbol: '\\alpha',
        meaning: {
          mn: 'налуугийн өнцөг',
          en: 'angle of the incline',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
    ],
  },
  {
    id: 'dynamics-incline-acceleration',
    topicId: 'dynamics',
    name: {
      mn: 'Налуу хавтгайгаар гулсах биеийн хурдатгал',
      en: 'Acceleration down an incline with friction',
    },
    latex: 'a = g (\\sin\\alpha - \\mu \\cos\\alpha)',
    variables: [
      {
        symbol: 'a',
        meaning: {
          mn: 'хурдатгал',
          en: 'acceleration',
        },
        unit: {
          mn: 'м/с²',
          en: 'm/s²',
        },
      },
      {
        symbol: '\\alpha',
        meaning: {
          mn: 'налуугийн өнцөг',
          en: 'angle of the incline',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
      {
        symbol: '\\mu',
        meaning: {
          mn: 'үрэлтийн коэффициент',
          en: 'coefficient of friction',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
    ],
  },
  {
    id: 'dynamics-apparent-weight',
    topicId: 'dynamics',
    name: {
      mn: 'Хурдатгалтай хөдлөх биеийн жин',
      en: 'Apparent weight with acceleration (lift)',
    },
    latex: 'P = m (g \\pm a)',
    variables: [
      {
        symbol: 'P',
        meaning: {
          mn: 'биеийн жин',
          en: 'weight (apparent)',
        },
        unit: {
          mn: 'Н',
          en: 'N',
        },
      },
      {
        symbol: 'm',
        meaning: {
          mn: 'масс',
          en: 'mass',
        },
        unit: {
          mn: 'кг',
          en: 'kg',
        },
      },
      {
        symbol: 'a',
        meaning: {
          mn: 'хурдатгал (+ дээш, − доош)',
          en: 'acceleration (+ upward, − downward)',
        },
        unit: {
          mn: 'м/с²',
          en: 'm/s²',
        },
      },
    ],
  },
  {
    id: 'dynamics-centripetal-force',
    topicId: 'dynamics',
    name: {
      mn: 'Төвд тэмүүлэх хүч',
      en: 'Centripetal force',
    },
    latex: 'F = \\frac{m v^2}{R} = m \\omega^2 R',
    variables: [
      {
        symbol: 'F',
        meaning: {
          mn: 'төвд тэмүүлэх хүч',
          en: 'centripetal force',
        },
        unit: {
          mn: 'Н',
          en: 'N',
        },
      },
      {
        symbol: 'm',
        meaning: {
          mn: 'масс',
          en: 'mass',
        },
        unit: {
          mn: 'кг',
          en: 'kg',
        },
      },
      {
        symbol: 'v',
        meaning: {
          mn: 'шугаман хурд',
          en: 'speed',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
      {
        symbol: 'R',
        meaning: {
          mn: 'тойргийн радиус',
          en: 'radius of the circle',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
      {
        symbol: '\\omega',
        meaning: {
          mn: 'өнцөг хурд',
          en: 'angular velocity',
        },
        unit: {
          mn: 'рад/с',
          en: 'rad/s',
        },
      },
    ],
  },
  {
    id: 'dynamics-surface-gravity',
    topicId: 'dynamics',
    name: {
      mn: 'Гарагийн гадарга дээрх чөлөөт уналтын хурдатгал',
      en: "Free-fall acceleration at a planet's surface",
    },
    latex: 'g = \\frac{G M}{R^2}',
    variables: [
      {
        symbol: 'g',
        meaning: {
          mn: 'чөлөөт уналтын хурдатгал',
          en: 'free-fall acceleration',
        },
        unit: {
          mn: 'м/с²',
          en: 'm/s²',
        },
      },
      {
        symbol: 'G',
        meaning: {
          mn: 'гравитацийн тогтмол',
          en: 'gravitational constant',
        },
        unit: {
          mn: 'Н·м²/кг²',
          en: 'N·m²/kg²',
        },
      },
      {
        symbol: 'M',
        meaning: {
          mn: 'гарагийн масс',
          en: 'mass of the planet',
        },
        unit: {
          mn: 'кг',
          en: 'kg',
        },
      },
      {
        symbol: 'R',
        meaning: {
          mn: 'гарагийн радиус',
          en: 'radius of the planet',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
    ],
  },
  {
    id: 'dynamics-gravity-at-height',
    topicId: 'dynamics',
    name: {
      mn: 'Өндөрт чөлөөт уналтын хурдатгал',
      en: 'Free-fall acceleration at height h',
    },
    latex: 'g_h = \\frac{G M}{(R + h)^2}',
    variables: [
      {
        symbol: 'g_h',
        meaning: {
          mn: 'h өндөр дэх хурдатгал',
          en: 'acceleration at height h',
        },
        unit: {
          mn: 'м/с²',
          en: 'm/s²',
        },
      },
      {
        symbol: 'M',
        meaning: {
          mn: 'гарагийн масс',
          en: 'mass of the planet',
        },
        unit: {
          mn: 'кг',
          en: 'kg',
        },
      },
      {
        symbol: 'R',
        meaning: {
          mn: 'гарагийн радиус',
          en: 'radius of the planet',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
      {
        symbol: 'h',
        meaning: {
          mn: 'гадаргаас дээших өндөр',
          en: 'height above the surface',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
    ],
  },
  {
    id: 'dynamics-gravitational-potential-energy',
    topicId: 'dynamics',
    name: {
      mn: 'Таталцлын потенциал энерги (ерөнхий)',
      en: 'Gravitational potential energy (general)',
    },
    latex: 'E_p = -\\frac{G M m}{r}',
    variables: [
      {
        symbol: 'E_p',
        meaning: {
          mn: 'потенциал энерги',
          en: 'potential energy',
        },
        unit: {
          mn: 'Ж',
          en: 'J',
        },
      },
      {
        symbol: 'M, m',
        meaning: {
          mn: 'биеүдийн масс',
          en: 'masses of the bodies',
        },
        unit: {
          mn: 'кг',
          en: 'kg',
        },
      },
      {
        symbol: 'r',
        meaning: {
          mn: 'төвүүдийн хоорондох зай',
          en: 'distance between centres',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
    ],
  },
  {
    id: 'dynamics-orbital-period',
    topicId: 'dynamics',
    name: {
      mn: 'Тойрог замын үе',
      en: 'Orbital period',
    },
    latex: 'T = \\frac{2\\pi r}{v} = 2\\pi \\sqrt{\\frac{r^3}{G M}}',
    variables: [
      {
        symbol: 'T',
        meaning: {
          mn: 'эргэх үе',
          en: 'orbital period',
        },
        unit: {
          mn: 'с',
          en: 's',
        },
      },
      {
        symbol: 'r',
        meaning: {
          mn: 'тойрог замын радиус',
          en: 'orbit radius',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
      {
        symbol: 'v',
        meaning: {
          mn: 'тойрог замын хурд',
          en: 'orbital speed',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
      {
        symbol: 'M',
        meaning: {
          mn: 'төв биеийн масс',
          en: 'mass of the central body',
        },
        unit: {
          mn: 'кг',
          en: 'kg',
        },
      },
    ],
  },
  {
    id: 'dynamics-springs',
    topicId: 'dynamics',
    name: {
      mn: 'Пүршнүүдийн цуваа ба зэрэгцээ холболт',
      en: 'Springs in series and in parallel',
    },
    latex: '\\frac{1}{k} = \\frac{1}{k_1} + \\frac{1}{k_2}, \\quad k = k_1 + k_2',
    variables: [
      {
        symbol: 'k',
        meaning: {
          mn: 'нийт хатуулаг (эхнийх цуваа, хоёр дахь нь зэрэгцээ)',
          en: 'total stiffness (first series, second parallel)',
        },
        unit: {
          mn: 'Н/м',
          en: 'N/m',
        },
      },
      {
        symbol: 'k_1, k_2',
        meaning: {
          mn: 'пүрш тус бүрийн хатуулаг',
          en: 'stiffness of each spring',
        },
        unit: {
          mn: 'Н/м',
          en: 'N/m',
        },
      },
    ],
  },
  {
    id: 'dynamics-stress-strain',
    topicId: 'dynamics',
    name: {
      mn: 'Механик хүчдэл ба харьцангуй суналт',
      en: 'Stress and strain',
    },
    latex: '\\sigma = \\frac{F}{S}, \\quad \\varepsilon = \\frac{\\Delta l}{l_0}',
    variables: [
      {
        symbol: '\\sigma',
        meaning: {
          mn: 'механик хүчдэл',
          en: 'stress',
        },
        unit: {
          mn: 'Па',
          en: 'Pa',
        },
      },
      {
        symbol: 'F',
        meaning: {
          mn: 'хүч',
          en: 'force',
        },
        unit: {
          mn: 'Н',
          en: 'N',
        },
      },
      {
        symbol: 'S',
        meaning: {
          mn: 'хөндлөн огтлолын талбай',
          en: 'cross-sectional area',
        },
        unit: {
          mn: 'м²',
          en: 'm²',
        },
      },
      {
        symbol: '\\varepsilon',
        meaning: {
          mn: 'харьцангуй суналт',
          en: 'strain',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
      {
        symbol: '\\Delta l',
        meaning: {
          mn: 'суналт',
          en: 'extension',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
      {
        symbol: 'l_0',
        meaning: {
          mn: 'анхны урт',
          en: 'original length',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
    ],
  },
  {
    id: 'dynamics-young-modulus',
    topicId: 'dynamics',
    name: {
      mn: 'Гукийн хууль (Юнгийн модуль)',
      en: "Hooke's law with Young's modulus",
    },
    latex: '\\sigma = E \\varepsilon',
    variables: [
      {
        symbol: '\\sigma',
        meaning: {
          mn: 'механик хүчдэл',
          en: 'stress',
        },
        unit: {
          mn: 'Па',
          en: 'Pa',
        },
      },
      {
        symbol: 'E',
        meaning: {
          mn: 'Юнгийн модуль',
          en: "Young's modulus",
        },
        unit: {
          mn: 'Па',
          en: 'Pa',
        },
      },
      {
        symbol: '\\varepsilon',
        meaning: {
          mn: 'харьцангуй суналт',
          en: 'strain',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
    ],
  },
  {
    id: 'dynamics-static-friction',
    topicId: 'dynamics',
    name: {
      mn: 'Тайвны үрэлтийн хүч',
      en: 'Static friction (maximum)',
    },
    latex: 'F \\le \\mu_s N',
    variables: [
      {
        symbol: 'F',
        meaning: {
          mn: 'тайвны үрэлтийн хүч',
          en: 'static friction force',
        },
        unit: {
          mn: 'Н',
          en: 'N',
        },
      },
      {
        symbol: '\\mu_s',
        meaning: {
          mn: 'тайвны үрэлтийн коэффициент',
          en: 'coefficient of static friction',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
      {
        symbol: 'N',
        meaning: {
          mn: 'тулгуурын урвалын хүч',
          en: 'normal force',
        },
        unit: {
          mn: 'Н',
          en: 'N',
        },
      },
    ],
  },
  {
    id: 'statics-rotation-01',
    topicId: 'statics-rotation',
    name: {
      mn: 'Хүчний момент',
      en: 'Torque (Moment of Force)',
    },
    latex: 'M = F \\cdot d = F r \\sin\\theta',
    variables: [
      {
        symbol: 'M',
        meaning: {
          mn: 'хүчний момент',
          en: 'moment of force (torque)',
        },
        unit: {
          mn: 'Н·м',
          en: 'N·m',
        },
      },
      {
        symbol: 'F',
        meaning: {
          mn: 'хүч',
          en: 'force',
        },
        unit: {
          mn: 'Н',
          en: 'N',
        },
      },
      {
        symbol: 'd',
        meaning: {
          mn: 'хүчний мөр',
          en: 'lever arm',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
    ],
  },
  {
    id: 'statics-rotation-02',
    topicId: 'statics-rotation',
    name: {
      mn: 'Хөшүүргийн тэнцвэрийн дүрэм',
      en: 'Lever Equilibrium Condition',
    },
    latex: 'F_1 d_1 = F_2 d_2',
    variables: [
      {
        symbol: 'F_1, F_2',
        meaning: {
          mn: 'үйлчлэх хүчнүүд',
          en: 'forces',
        },
        unit: {
          mn: 'Н',
          en: 'N',
        },
      },
      {
        symbol: 'd_1, d_2',
        meaning: {
          mn: 'хүчний мөрүүд',
          en: 'lever arms',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
    ],
  },
  {
    id: 'statics-rotation-03',
    topicId: 'statics-rotation',
    name: {
      mn: 'Материал цэгийн инерцийн момент',
      en: 'Moment of Inertia (Point Mass)',
    },
    latex: 'I = m R^2',
    variables: [
      {
        symbol: 'I',
        meaning: {
          mn: 'инерцийн момент',
          en: 'moment of inertia',
        },
        unit: {
          mn: 'кг·м²',
          en: 'kg·m²',
        },
      },
      {
        symbol: 'm',
        meaning: {
          mn: 'масс',
          en: 'mass',
        },
        unit: {
          mn: 'кг',
          en: 'kg',
        },
      },
      {
        symbol: 'R',
        meaning: {
          mn: 'эргэлтийн тэнхлэг хүртэлх зай',
          en: 'distance from the axis of rotation',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
    ],
  },
  {
    id: 'statics-rotation-04',
    topicId: 'statics-rotation',
    name: {
      mn: 'Эргэлдэх хөдөлгөөний динамикийн үндсэн хууль',
      en: "Newton's Second Law for Rotation",
    },
    latex: 'M = I \\varepsilon',
    variables: [
      {
        symbol: 'M',
        meaning: {
          mn: 'нийлбэр хүчний момент',
          en: 'net torque',
        },
        unit: {
          mn: 'Н·м',
          en: 'N·m',
        },
      },
      {
        symbol: 'I',
        meaning: {
          mn: 'инерцийн момент',
          en: 'moment of inertia',
        },
        unit: {
          mn: 'кг·м²',
          en: 'kg·m²',
        },
      },
      {
        symbol: '\\varepsilon',
        meaning: {
          mn: 'өнцөг хурдатгал',
          en: 'angular acceleration',
        },
        unit: {
          mn: 'рад/с²',
          en: 'rad/s²',
        },
      },
    ],
    usage: {
      mn: '$F = ma$-ийн эргэлтийн хувилбар.',
      en: 'The rotational version of $F = ma$.',
    },
    example: {
      mn: '$I = 0{,}5$ кг·м², $\\varepsilon = 4$ рад/с² бол $M = 2$ Н·м.',
      en: '$I = 0.5$ kg·m², $\\varepsilon = 4$ rad/s²: $M = 2$ N·m.',
    },
    grades: [13],
  },
  {
    id: 'statics-rotation-05',
    topicId: 'statics-rotation',
    name: {
      mn: 'Импульсийн момент',
      en: 'Angular Momentum',
    },
    latex: 'L = I \\omega',
    variables: [
      {
        symbol: 'L',
        meaning: {
          mn: 'импульсийн момент',
          en: 'angular momentum',
        },
        unit: {
          mn: 'кг·м²/с',
          en: 'kg·m²/s',
        },
      },
      {
        symbol: 'I',
        meaning: {
          mn: 'инерцийн момент',
          en: 'moment of inertia',
        },
        unit: {
          mn: 'кг·м²',
          en: 'kg·m²',
        },
      },
      {
        symbol: '\\omega',
        meaning: {
          mn: 'өнцөг хурд',
          en: 'angular velocity',
        },
        unit: {
          mn: 'рад/с',
          en: 'rad/s',
        },
      },
    ],
    usage: {
      mn: 'Гадаад момент байхгүй үед хадгалагдана (уран гулгагч гараа татахад хурдан эргэнэ).',
      en: 'Conserved when no outside torque acts (a skater spins faster when pulling in their arms).',
    },
    example: {
      mn: '$I = 0{,}18$ кг·м², $\\omega = 10$ рад/с: $L = 1{,}8$ кг·м²/с.',
      en: '$I = 0.18$ kg·m², $\\omega = 10$ rad/s: $L = 1.8$ kg·m²/s.',
    },
    grades: [13],
  },
  {
    id: 'statics-rotation-06',
    topicId: 'statics-rotation',
    name: {
      mn: 'Эргэлдэх хөдөлгөөний кинетик энерги',
      en: 'Rotational Kinetic Energy',
    },
    latex: 'E_k = \\frac{I \\omega^2}{2}',
    variables: [
      {
        symbol: 'E_k',
        meaning: {
          mn: 'кинетик энерги',
          en: 'kinetic energy',
        },
        unit: {
          mn: 'Ж',
          en: 'J',
        },
      },
      {
        symbol: 'I',
        meaning: {
          mn: 'инерцийн момент',
          en: 'moment of inertia',
        },
        unit: {
          mn: 'кг·м²',
          en: 'kg·m²',
        },
      },
      {
        symbol: '\\omega',
        meaning: {
          mn: 'өнцөг хурд',
          en: 'angular velocity',
        },
        unit: {
          mn: 'рад/с',
          en: 'rad/s',
        },
      },
    ],
    usage: {
      mn: 'Эргэлдэж буй биеийн энергийг олно (дугуй, маховик).',
      en: 'Use for the energy of a spinning object (wheel, flywheel).',
    },
    example: {
      mn: '$I = 0{,}5$ кг·м², $\\omega = 4$ рад/с: $E_k = 0{,}5 \\cdot 16 / 2 = 4$ Дж.',
      en: '$I = 0.5$ kg·m², $\\omega = 4$ rad/s: $E_k = 0.5 \\cdot 16 / 2 = 4$ J.',
    },
    grades: [13],
  },
  {
    id: 'statics-rotation-equilibrium',
    topicId: 'statics-rotation',
    name: {
      mn: 'Тэнцвэрийн нөхцөл',
      en: 'Conditions of equilibrium',
    },
    latex: '\\sum \\vec{F}_i = 0, \\quad \\sum M_i = 0',
    variables: [
      {
        symbol: '\\vec{F}_i',
        meaning: {
          mn: 'биед үйлчлэх хүчнүүд',
          en: 'forces on the body',
        },
        unit: {
          mn: 'Н',
          en: 'N',
        },
      },
      {
        symbol: 'M_i',
        meaning: {
          mn: 'хүчний моментууд',
          en: 'moments of the forces',
        },
        unit: {
          mn: 'Н·м',
          en: 'N·m',
        },
      },
    ],
  },
  {
    id: 'statics-rotation-inertia-disk',
    topicId: 'statics-rotation',
    name: {
      mn: 'Цул цилиндр (диск)-ийн инерцийн момент',
      en: 'Moment of inertia of a solid disk',
    },
    latex: 'I = \\frac{1}{2} m R^2',
    variables: [
      {
        symbol: 'I',
        meaning: {
          mn: 'инерцийн момент',
          en: 'moment of inertia',
        },
        unit: {
          mn: 'кг·м²',
          en: 'kg·m²',
        },
      },
      {
        symbol: 'm',
        meaning: {
          mn: 'масс',
          en: 'mass',
        },
        unit: {
          mn: 'кг',
          en: 'kg',
        },
      },
      {
        symbol: 'R',
        meaning: {
          mn: 'радиус',
          en: 'radius',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
    ],
  },
  {
    id: 'statics-rotation-inertia-sphere',
    topicId: 'statics-rotation',
    name: {
      mn: 'Цул бөмбөрцгийн инерцийн момент',
      en: 'Moment of inertia of a solid sphere',
    },
    latex: 'I = \\frac{2}{5} m R^2',
    variables: [
      {
        symbol: 'I',
        meaning: {
          mn: 'инерцийн момент',
          en: 'moment of inertia',
        },
        unit: {
          mn: 'кг·м²',
          en: 'kg·m²',
        },
      },
      {
        symbol: 'm',
        meaning: {
          mn: 'масс',
          en: 'mass',
        },
        unit: {
          mn: 'кг',
          en: 'kg',
        },
      },
      {
        symbol: 'R',
        meaning: {
          mn: 'радиус',
          en: 'radius',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
    ],
  },
  {
    id: 'statics-rotation-inertia-rod',
    topicId: 'statics-rotation',
    name: {
      mn: 'Нимгэн савааны инерцийн момент',
      en: 'Moment of inertia of a thin rod',
    },
    latex: 'I_c = \\frac{1}{12} m l^2, \\quad I_e = \\frac{1}{3} m l^2',
    variables: [
      {
        symbol: 'I_c',
        meaning: {
          mn: 'төвөөр нь дайрсан тэнхлэгийн хувьд',
          en: 'about an axis through the centre',
        },
        unit: {
          mn: 'кг·м²',
          en: 'kg·m²',
        },
      },
      {
        symbol: 'I_e',
        meaning: {
          mn: 'үзүүрээр нь дайрсан тэнхлэгийн хувьд',
          en: 'about an axis through one end',
        },
        unit: {
          mn: 'кг·м²',
          en: 'kg·m²',
        },
      },
      {
        symbol: 'm',
        meaning: {
          mn: 'масс',
          en: 'mass',
        },
        unit: {
          mn: 'кг',
          en: 'kg',
        },
      },
      {
        symbol: 'l',
        meaning: {
          mn: 'савааны урт',
          en: 'length of the rod',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
    ],
  },
  {
    id: 'statics-rotation-parallel-axis',
    topicId: 'statics-rotation',
    name: {
      mn: 'Штейнерийн теорем',
      en: 'Parallel axis theorem (Steiner)',
    },
    latex: 'I = I_c + m d^2',
    variables: [
      {
        symbol: 'I',
        meaning: {
          mn: 'шинэ тэнхлэгийн хувьд инерцийн момент',
          en: 'moment of inertia about the new axis',
        },
        unit: {
          mn: 'кг·м²',
          en: 'kg·m²',
        },
      },
      {
        symbol: 'I_c',
        meaning: {
          mn: 'массын төвөөр дайрсан тэнхлэгийн хувьд',
          en: 'about a parallel axis through the centre of mass',
        },
        unit: {
          mn: 'кг·м²',
          en: 'kg·m²',
        },
      },
      {
        symbol: 'm',
        meaning: {
          mn: 'масс',
          en: 'mass',
        },
        unit: {
          mn: 'кг',
          en: 'kg',
        },
      },
      {
        symbol: 'd',
        meaning: {
          mn: 'тэнхлэгүүдийн хоорондох зай',
          en: 'distance between the axes',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
    ],
  },
  {
    id: 'statics-rotation-angular-momentum-conservation',
    topicId: 'statics-rotation',
    name: {
      mn: 'Импульсийн момент хадгалагдах хууль',
      en: 'Conservation of angular momentum',
    },
    latex: 'I_1 \\omega_1 = I_2 \\omega_2',
    variables: [
      {
        symbol: 'I_1, I_2',
        meaning: {
          mn: 'өмнөх ба дараах инерцийн момент',
          en: 'moment of inertia before and after',
        },
        unit: {
          mn: 'кг·м²',
          en: 'kg·m²',
        },
      },
      {
        symbol: '\\omega_1, \\omega_2',
        meaning: {
          mn: 'өмнөх ба дараах өнцөг хурд',
          en: 'angular velocity before and after',
        },
        unit: {
          mn: 'рад/с',
          en: 'rad/s',
        },
      },
    ],
  },
  {
    id: 'statics-rotation-angular-kinematics',
    topicId: 'statics-rotation',
    name: {
      mn: 'Жигд хувьсах эргэлт',
      en: 'Uniformly accelerated rotation',
    },
    latex:
      '\\omega = \\omega_0 + \\varepsilon t, \\quad \\varphi = \\omega_0 t + \\frac{\\varepsilon t^2}{2}',
    variables: [
      {
        symbol: '\\omega',
        meaning: {
          mn: 'өнцөг хурд',
          en: 'angular velocity',
        },
        unit: {
          mn: 'рад/с',
          en: 'rad/s',
        },
      },
      {
        symbol: '\\omega_0',
        meaning: {
          mn: 'анхны өнцөг хурд',
          en: 'initial angular velocity',
        },
        unit: {
          mn: 'рад/с',
          en: 'rad/s',
        },
      },
      {
        symbol: '\\varepsilon',
        meaning: {
          mn: 'өнцөг хурдатгал',
          en: 'angular acceleration',
        },
        unit: {
          mn: 'рад/с²',
          en: 'rad/s²',
        },
      },
      {
        symbol: '\\varphi',
        meaning: {
          mn: 'эргэлтийн өнцөг',
          en: 'angle turned',
        },
        unit: {
          mn: 'рад',
          en: 'rad',
        },
      },
      {
        symbol: 't',
        meaning: {
          mn: 'хугацаа',
          en: 'time',
        },
        unit: {
          mn: 'с',
          en: 's',
        },
      },
    ],
  },
  {
    id: 'statics-rotation-rolling-energy',
    topicId: 'statics-rotation',
    name: {
      mn: 'Өнхрөх биеийн кинетик энерги',
      en: 'Kinetic energy of a rolling body',
    },
    latex: 'E_k = \\frac{m v^2}{2} + \\frac{I \\omega^2}{2}',
    variables: [
      {
        symbol: 'E_k',
        meaning: {
          mn: 'бүтэн кинетик энерги',
          en: 'total kinetic energy',
        },
        unit: {
          mn: 'Ж',
          en: 'J',
        },
      },
      {
        symbol: 'm',
        meaning: {
          mn: 'масс',
          en: 'mass',
        },
        unit: {
          mn: 'кг',
          en: 'kg',
        },
      },
      {
        symbol: 'v',
        meaning: {
          mn: 'массын төвийн хурд',
          en: 'speed of the centre of mass',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
      {
        symbol: 'I',
        meaning: {
          mn: 'инерцийн момент',
          en: 'moment of inertia',
        },
        unit: {
          mn: 'кг·м²',
          en: 'kg·m²',
        },
      },
      {
        symbol: '\\omega',
        meaning: {
          mn: 'өнцөг хурд',
          en: 'angular velocity',
        },
        unit: {
          mn: 'рад/с',
          en: 'rad/s',
        },
      },
    ],
  },
  {
    id: 'statics-rotation-rotational-work',
    topicId: 'statics-rotation',
    name: {
      mn: 'Эргэлтийн ажил ба чадал',
      en: 'Work and power in rotation',
    },
    latex: 'A = M \\varphi, \\quad N = M \\omega',
    variables: [
      {
        symbol: 'A',
        meaning: {
          mn: 'ажил',
          en: 'work',
        },
        unit: {
          mn: 'Ж',
          en: 'J',
        },
      },
      {
        symbol: 'N',
        meaning: {
          mn: 'чадал',
          en: 'power',
        },
        unit: {
          mn: 'Вт',
          en: 'W',
        },
      },
      {
        symbol: 'M',
        meaning: {
          mn: 'хүчний момент',
          en: 'torque',
        },
        unit: {
          mn: 'Н·м',
          en: 'N·m',
        },
      },
      {
        symbol: '\\varphi',
        meaning: {
          mn: 'эргэлтийн өнцөг',
          en: 'angle turned',
        },
        unit: {
          mn: 'рад',
          en: 'rad',
        },
      },
      {
        symbol: '\\omega',
        meaning: {
          mn: 'өнцөг хурд',
          en: 'angular velocity',
        },
        unit: {
          mn: 'рад/с',
          en: 'rad/s',
        },
      },
    ],
  },
  {
    id: 'statics-rotation-inclined-plane',
    topicId: 'statics-rotation',
    name: {
      mn: 'Налуу хавтгайн хүчний хожил',
      en: 'Mechanical advantage of an inclined plane',
    },
    latex: '\\frac{F}{P} = \\frac{h}{l}',
    variables: [
      {
        symbol: 'F',
        meaning: {
          mn: 'налуугийн дагуу татах хүч',
          en: 'force along the slope',
        },
        unit: {
          mn: 'Н',
          en: 'N',
        },
      },
      {
        symbol: 'P',
        meaning: {
          mn: 'ачааны жин',
          en: 'weight of the load',
        },
        unit: {
          mn: 'Н',
          en: 'N',
        },
      },
      {
        symbol: 'h',
        meaning: {
          mn: 'налуугийн өндөр',
          en: 'height of the incline',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
      {
        symbol: 'l',
        meaning: {
          mn: 'налуугийн урт',
          en: 'length of the incline',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
    ],
  },
  {
    id: 'statics-rotation-movable-pulley',
    topicId: 'statics-rotation',
    name: {
      mn: 'Хөдлөх дамар',
      en: 'Movable pulley',
    },
    latex: 'F = \\frac{P}{2}',
    variables: [
      {
        symbol: 'F',
        meaning: {
          mn: 'татах хүч',
          en: 'pulling force',
        },
        unit: {
          mn: 'Н',
          en: 'N',
        },
      },
      {
        symbol: 'P',
        meaning: {
          mn: 'ачааны жин',
          en: 'weight of the load',
        },
        unit: {
          mn: 'Н',
          en: 'N',
        },
      },
    ],
  },
  {
    id: 'statics-rotation-golden-rule',
    topicId: 'statics-rotation',
    name: {
      mn: 'Механикийн алтан дүрэм',
      en: 'Golden rule of mechanics',
    },
    latex: 'F_1 s_1 = F_2 s_2',
    variables: [
      {
        symbol: 'F_1, F_2',
        meaning: {
          mn: 'энгийн механизмд үйлчлэх хүчнүүд',
          en: 'forces on the simple machine',
        },
        unit: {
          mn: 'Н',
          en: 'N',
        },
      },
      {
        symbol: 's_1, s_2',
        meaning: {
          mn: 'хүчний үйлчлэлийн цэгүүдийн шилжилт',
          en: 'distances moved by the forces',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
    ],
  },
  {
    id: 'statics-rotation-centre-of-mass',
    topicId: 'statics-rotation',
    name: {
      mn: 'Массын төвийн координат',
      en: 'Centre of mass',
    },
    latex: 'x_c = \\frac{m_1 x_1 + m_2 x_2 + \\dots}{m_1 + m_2 + \\dots}',
    variables: [
      {
        symbol: 'x_c',
        meaning: {
          mn: 'массын төвийн координат',
          en: 'position of the centre of mass',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
      {
        symbol: 'm_i',
        meaning: {
          mn: 'хэсгүүдийн масс',
          en: 'masses of the parts',
        },
        unit: {
          mn: 'кг',
          en: 'kg',
        },
      },
      {
        symbol: 'x_i',
        meaning: {
          mn: 'хэсгүүдийн координат',
          en: 'positions of the parts',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
    ],
  },
  {
    id: 'work-energy-01',
    topicId: 'work-energy',
    name: {
      mn: 'Механик ажил',
      en: 'Mechanical Work',
    },
    latex: 'A = F s \\cos\\alpha',
    variables: [
      {
        symbol: 'A',
        meaning: {
          mn: 'ажил',
          en: 'work',
        },
        unit: {
          mn: 'Ж',
          en: 'J',
        },
      },
      {
        symbol: 'F',
        meaning: {
          mn: 'хүч',
          en: 'force',
        },
        unit: {
          mn: 'Н',
          en: 'N',
        },
      },
      {
        symbol: 's',
        meaning: {
          mn: 'шилжилт',
          en: 'displacement',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
      {
        symbol: '\\alpha',
        meaning: {
          mn: 'хүч ба шилжилтийн хоорондох өнцөг',
          en: 'angle',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
    ],
    usage: {
      mn: 'Хүч биеийг шилжүүлэхэд хийсэн ажлыг олно.',
      en: 'Use to find the work a force does when it moves an object.',
    },
    example: {
      mn: '20 Н хүчээр хайрцгийг хүчний чиглэлд 5 м түлхэхэд $A = 20 \\cdot 5 \\cdot \\cos 0^\\circ = 100$ Дж.',
      en: 'Pushing a box 5 m with 20 N in the direction of motion: $A = 20 \\cdot 5 \\cdot \\cos 0^\\circ = 100$ J.',
    },
    grades: [8, 10],
  },
  {
    id: 'work-energy-02',
    topicId: 'work-energy',
    name: {
      mn: 'Механик чадал',
      en: 'Mechanical Power',
    },
    latex: 'N = \\frac{A}{t} = F v \\cos\\alpha',
    variables: [
      {
        symbol: 'N',
        meaning: {
          mn: 'чадал',
          en: 'power',
        },
        unit: {
          mn: 'Вт',
          en: 'W',
        },
      },
      {
        symbol: 'A',
        meaning: {
          mn: 'ажил',
          en: 'work',
        },
        unit: {
          mn: 'Ж',
          en: 'J',
        },
      },
      {
        symbol: 't',
        meaning: {
          mn: 'хугацаа',
          en: 'time',
        },
        unit: {
          mn: 'с',
          en: 's',
        },
      },
      {
        symbol: 'v',
        meaning: {
          mn: 'хурд',
          en: 'velocity',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
    ],
  },
  {
    id: 'work-energy-03',
    topicId: 'work-energy',
    name: {
      mn: 'Кинетик энерги',
      en: 'Kinetic Energy',
    },
    latex: 'E_k = \\frac{m v^2}{2}',
    variables: [
      {
        symbol: 'E_k',
        meaning: {
          mn: 'кинетик энерги',
          en: 'kinetic energy',
        },
        unit: {
          mn: 'Ж',
          en: 'J',
        },
      },
      {
        symbol: 'm',
        meaning: {
          mn: 'масс',
          en: 'mass',
        },
        unit: {
          mn: 'кг',
          en: 'kg',
        },
      },
      {
        symbol: 'v',
        meaning: {
          mn: 'хурд',
          en: 'speed',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
    ],
    usage: {
      mn: 'Хөдөлж буй биеийн энергийг олно.',
      en: 'Use to find the energy of a moving object.',
    },
    example: {
      mn: '2 кг бөмбөг 3 м/с хурдтай бол $E_k = 2 \\cdot 3^2 / 2 = 9$ Дж.',
      en: 'A 2 kg ball at 3 m/s has $E_k = 2 \\cdot 3^2 / 2 = 9$ J.',
    },
    grades: [8, 10],
  },
  {
    id: 'work-energy-04',
    topicId: 'work-energy',
    name: {
      mn: 'Таталцлын потенциал энерги',
      en: 'Gravitational Potential Energy',
    },
    latex: 'E_p = m g h',
    variables: [
      {
        symbol: 'E_p',
        meaning: {
          mn: 'потенциал энерги',
          en: 'potential energy',
        },
        unit: {
          mn: 'Ж',
          en: 'J',
        },
      },
      {
        symbol: 'm',
        meaning: {
          mn: 'масс',
          en: 'mass',
        },
        unit: {
          mn: 'кг',
          en: 'kg',
        },
      },
      {
        symbol: 'g',
        meaning: {
          mn: 'чөлөөт уналтын хурдатгал',
          en: 'gravity',
        },
        unit: {
          mn: 'м/с²',
          en: 'm/s²',
        },
      },
      {
        symbol: 'h',
        meaning: {
          mn: 'өндөр',
          en: 'height',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
    ],
    usage: {
      mn: 'Газраас дээш өргөгдсөн биеийн энергийг олно.',
      en: 'Use for the energy of an object raised above the ground.',
    },
    example: {
      mn: '3 кг номыг 2 м өндөрт өргөхөд $E_p = 3 \\cdot 10 \\cdot 2 = 60$ Дж.',
      en: 'Lifting a 3 kg book 2 m: $E_p = 3 \\cdot 10 \\cdot 2 = 60$ J.',
    },
    grades: [8, 10],
  },
  {
    id: 'work-energy-05',
    topicId: 'work-energy',
    name: {
      mn: 'Пүршний потенциал энерги',
      en: 'Elastic Potential Energy',
    },
    latex: 'E_p = \\frac{k x^2}{2}',
    variables: [
      {
        symbol: 'E_p',
        meaning: {
          mn: 'потенциал энерги',
          en: 'elastic energy',
        },
        unit: {
          mn: 'Ж',
          en: 'J',
        },
      },
      {
        symbol: 'k',
        meaning: {
          mn: 'пүршний хат',
          en: 'spring constant',
        },
        unit: {
          mn: 'Н/м',
          en: 'N/m',
        },
      },
      {
        symbol: 'x',
        meaning: {
          mn: 'суналт/агшилт',
          en: 'deformation',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
    ],
  },
  {
    id: 'work-energy-06',
    topicId: 'work-energy',
    name: {
      mn: 'Биеийн импульс',
      en: 'Linear Momentum',
    },
    latex: '\\vec{p} = m \\vec{v}',
    variables: [
      {
        symbol: 'p',
        meaning: {
          mn: 'импульс',
          en: 'momentum',
        },
        unit: {
          mn: 'кг·м/с',
          en: 'kg·m/s',
        },
      },
      {
        symbol: 'm',
        meaning: {
          mn: 'масс',
          en: 'mass',
        },
        unit: {
          mn: 'кг',
          en: 'kg',
        },
      },
      {
        symbol: 'v',
        meaning: {
          mn: 'хурд',
          en: 'velocity',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
    ],
  },
  {
    id: 'work-energy-07',
    topicId: 'work-energy',
    name: {
      mn: 'Хүчний импульс',
      en: 'Impulse-Momentum Theorem',
    },
    latex: '\\vec{F} \\Delta t = \\Delta \\vec{p}',
    variables: [
      {
        symbol: 'F',
        meaning: {
          mn: 'хүч',
          en: 'force',
        },
        unit: {
          mn: 'Н',
          en: 'N',
        },
      },
      {
        symbol: '\\Delta t',
        meaning: {
          mn: 'хугацааны завсар',
          en: 'time interval',
        },
        unit: {
          mn: 'с',
          en: 's',
        },
      },
      {
        symbol: '\\Delta p',
        meaning: {
          mn: 'импульсийн өөрчлөлт',
          en: 'change in momentum',
        },
        unit: {
          mn: 'кг·м/с',
          en: 'kg·m/s',
        },
      },
    ],
  },
  {
    id: 'work-energy-08',
    topicId: 'work-energy',
    name: {
      mn: 'Ашигт үйлийн коэффициент (АҮК)',
      en: 'Efficiency',
    },
    latex: '\\eta = \\frac{A_{\\text{аш}}}{A_{\\text{бүх}}} \\cdot 100\\%',
    latexEn: '\\eta = \\frac{A_{\\text{useful}}}{A_{\\text{total}}} \\cdot 100\\%',
    variables: [
      {
        symbol: '\\eta',
        meaning: {
          mn: 'АҮК',
          en: 'efficiency',
        },
        unit: {
          mn: '%',
          en: '%',
        },
      },
      {
        symbol: 'A_{\\text{аш}}',
        symbolEn: 'A_{\\text{useful}}',
        meaning: {
          mn: 'ашигтай ажил',
          en: 'useful work',
        },
        unit: {
          mn: 'Ж',
          en: 'J',
        },
      },
      {
        symbol: 'A_{\\text{бүх}}',
        symbolEn: 'A_{\\text{total}}',
        meaning: {
          mn: 'нийт зарцуулсан ажил',
          en: 'total work done',
        },
        unit: {
          mn: 'Ж',
          en: 'J',
        },
      },
    ],
  },
  {
    id: 'work-energy-work-energy-theorem',
    topicId: 'work-energy',
    name: {
      mn: 'Кинетик энергийн тухай теорем',
      en: 'Work–energy theorem',
    },
    latex: 'A = \\Delta E_k = \\frac{m v^2}{2} - \\frac{m v_0^2}{2}',
    variables: [
      {
        symbol: 'A',
        meaning: {
          mn: 'нийлбэр хүчний ажил',
          en: 'work done by the net force',
        },
        unit: {
          mn: 'Ж',
          en: 'J',
        },
      },
      {
        symbol: '\\Delta E_k',
        meaning: {
          mn: 'кинетик энергийн өөрчлөлт',
          en: 'change in kinetic energy',
        },
        unit: {
          mn: 'Ж',
          en: 'J',
        },
      },
      {
        symbol: 'v_0, v',
        meaning: {
          mn: 'анхны ба эцсийн хурд',
          en: 'initial and final speed',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
    ],
  },
  {
    id: 'work-energy-energy-conservation',
    topicId: 'work-energy',
    name: {
      mn: 'Механик энерги хадгалагдах хууль',
      en: 'Conservation of mechanical energy',
    },
    latex: 'E_{k1} + E_{p1} = E_{k2} + E_{p2}',
    variables: [
      {
        symbol: 'E_k',
        meaning: {
          mn: 'кинетик энерги',
          en: 'kinetic energy',
        },
        unit: {
          mn: 'Ж',
          en: 'J',
        },
      },
      {
        symbol: 'E_p',
        meaning: {
          mn: 'потенциал энерги',
          en: 'potential energy',
        },
        unit: {
          mn: 'Ж',
          en: 'J',
        },
      },
    ],
  },
  {
    id: 'work-energy-momentum-conservation',
    topicId: 'work-energy',
    name: {
      mn: 'Импульс хадгалагдах хууль',
      en: 'Conservation of momentum',
    },
    latex: "m_1 \\vec{v}_1 + m_2 \\vec{v}_2 = m_1 \\vec{v}_1' + m_2 \\vec{v}_2'",
    variables: [
      {
        symbol: 'm_1, m_2',
        meaning: {
          mn: 'биеүдийн масс',
          en: 'masses',
        },
        unit: {
          mn: 'кг',
          en: 'kg',
        },
      },
      {
        symbol: '\\vec{v}_1, \\vec{v}_2',
        meaning: {
          mn: 'мөргөлдөхөөс өмнөх хурд',
          en: 'velocities before the collision',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
      {
        symbol: "\\vec{v}_1', \\vec{v}_2'",
        meaning: {
          mn: 'мөргөлдсөний дараах хурд',
          en: 'velocities after the collision',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
    ],
  },
  {
    id: 'work-energy-inelastic-collision',
    topicId: 'work-energy',
    name: {
      mn: 'Уян бус мөргөлдөөн',
      en: 'Perfectly inelastic collision',
    },
    latex: 'v = \\frac{m_1 v_1 + m_2 v_2}{m_1 + m_2}',
    variables: [
      {
        symbol: 'v',
        meaning: {
          mn: 'наалдсан биеүдийн хурд',
          en: 'common velocity after sticking together',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
      {
        symbol: 'm_1, m_2',
        meaning: {
          mn: 'масс',
          en: 'masses',
        },
        unit: {
          mn: 'кг',
          en: 'kg',
        },
      },
      {
        symbol: 'v_1, v_2',
        meaning: {
          mn: 'мөргөлдөхөөс өмнөх хурд',
          en: 'velocities before',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
    ],
  },
  {
    id: 'work-energy-elastic-collision',
    topicId: 'work-energy',
    name: {
      mn: 'Уян төвийн мөргөлдөөн',
      en: 'Head-on elastic collision',
    },
    latex: "v_1' = \\frac{(m_1 - m_2) v_1 + 2 m_2 v_2}{m_1 + m_2}",
    variables: [
      {
        symbol: "v_1'",
        meaning: {
          mn: '1-р биеийн мөргөлдсөний дараах хурд',
          en: 'velocity of body 1 after the collision',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
      {
        symbol: 'm_1, m_2',
        meaning: {
          mn: 'масс',
          en: 'masses',
        },
        unit: {
          mn: 'кг',
          en: 'kg',
        },
      },
      {
        symbol: 'v_1, v_2',
        meaning: {
          mn: 'мөргөлдөхөөс өмнөх хурд',
          en: 'velocities before',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
    ],
  },
  {
    id: 'work-energy-gravity-work',
    topicId: 'work-energy',
    name: {
      mn: 'Хүндийн хүчний ажил',
      en: 'Work done by gravity',
    },
    latex: 'A = m g (h_1 - h_2)',
    variables: [
      {
        symbol: 'A',
        meaning: {
          mn: 'ажил',
          en: 'work',
        },
        unit: {
          mn: 'Ж',
          en: 'J',
        },
      },
      {
        symbol: 'm',
        meaning: {
          mn: 'масс',
          en: 'mass',
        },
        unit: {
          mn: 'кг',
          en: 'kg',
        },
      },
      {
        symbol: 'h_1, h_2',
        meaning: {
          mn: 'анхны ба эцсийн өндөр',
          en: 'initial and final height',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
    ],
  },
  {
    id: 'work-energy-friction-work',
    topicId: 'work-energy',
    name: {
      mn: 'Үрэлтийн хүчний ажил',
      en: 'Work done by friction',
    },
    latex: 'A = -\\mu N s',
    variables: [
      {
        symbol: 'A',
        meaning: {
          mn: 'ажил',
          en: 'work',
        },
        unit: {
          mn: 'Ж',
          en: 'J',
        },
      },
      {
        symbol: '\\mu',
        meaning: {
          mn: 'үрэлтийн коэффициент',
          en: 'coefficient of friction',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
      {
        symbol: 'N',
        meaning: {
          mn: 'тулгуурын урвалын хүч',
          en: 'normal force',
        },
        unit: {
          mn: 'Н',
          en: 'N',
        },
      },
      {
        symbol: 's',
        meaning: {
          mn: 'туулсан зам',
          en: 'distance',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
    ],
  },
  {
    id: 'work-energy-tsiolkovsky',
    topicId: 'work-energy',
    name: {
      mn: 'Циолковскийн томьёо (пуужин)',
      en: 'Tsiolkovsky rocket equation',
    },
    latex: '\\Delta v = u \\ln \\frac{m_0}{m}',
    variables: [
      {
        symbol: '\\Delta v',
        meaning: {
          mn: 'пуужингийн хурдны өөрчлөлт',
          en: 'change in rocket speed',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
      {
        symbol: 'u',
        meaning: {
          mn: 'хийн гарах хурд',
          en: 'exhaust speed',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
      {
        symbol: 'm_0',
        meaning: {
          mn: 'анхны масс',
          en: 'initial mass',
        },
        unit: {
          mn: 'кг',
          en: 'kg',
        },
      },
      {
        symbol: 'm',
        meaning: {
          mn: 'эцсийн масс',
          en: 'final mass',
        },
        unit: {
          mn: 'кг',
          en: 'kg',
        },
      },
    ],
  },
  {
    id: 'fluids-01',
    topicId: 'fluids',
    name: {
      mn: 'Даралт',
      en: 'Pressure',
    },
    latex: 'p = \\frac{F}{S}',
    variables: [
      {
        symbol: 'p',
        meaning: {
          mn: 'даралт',
          en: 'pressure',
        },
        unit: {
          mn: 'Па',
          en: 'Pa',
        },
      },
      {
        symbol: 'F',
        meaning: {
          mn: 'перпендикуляр хүч',
          en: 'normal force',
        },
        unit: {
          mn: 'Н',
          en: 'N',
        },
      },
      {
        symbol: 'S',
        meaning: {
          mn: 'талбай',
          en: 'area',
        },
        unit: {
          mn: 'м²',
          en: 'm²',
        },
      },
    ],
    usage: {
      mn: 'Хүч хэр том талбайд тархаж байгааг харгалзан даралтыг олно.',
      en: 'Use to find pressure when a force is spread over an area.',
    },
    example: {
      mn: '600 Н жинтэй хүн 0,03 м² уллаар зогсвол $p = 600 / 0{,}03 = 20\\,000$ Па.',
      en: 'A 600 N person standing on 0.03 m² of shoe sole: $p = 600 / 0.03 = 20\\,000$ Pa.',
    },
    grades: [7],
  },
  {
    id: 'fluids-02',
    topicId: 'fluids',
    name: {
      mn: 'Нягт',
      en: 'Density',
    },
    latex: '\\rho = \\frac{m}{V}',
    variables: [
      {
        symbol: '\\rho',
        meaning: {
          mn: 'нягт',
          en: 'density',
        },
        unit: {
          mn: 'кг/м³',
          en: 'kg/m³',
        },
      },
      {
        symbol: 'm',
        meaning: {
          mn: 'масс',
          en: 'mass',
        },
        unit: {
          mn: 'кг',
          en: 'kg',
        },
      },
      {
        symbol: 'V',
        meaning: {
          mn: 'эзэлхүүн',
          en: 'volume',
        },
        unit: {
          mn: 'м³',
          en: 'm³',
        },
      },
    ],
    usage: {
      mn: 'Бодисыг танихад болон масс, эзлэхүүнийг олоход хэрэглэнэ.',
      en: 'Use to identify a material or to find mass or volume.',
    },
    example: {
      mn: '0,001 м³ эзлэхүүнтэй 2,7 кг биеийн нягт $\\rho = 2700$ кг/м³ (хөнгөнцагаан).',
      en: 'A 2.7 kg block of 0.001 m³: $\\rho = 2700$ kg/m³ (aluminium).',
    },
    grades: [7],
  },
  {
    id: 'fluids-03',
    topicId: 'fluids',
    name: {
      mn: 'Гидростатик даралт (Шингэний даралт)',
      en: 'Hydrostatic Pressure',
    },
    latex: 'p = \\rho g h',
    variables: [
      {
        symbol: 'p',
        meaning: {
          mn: 'шингэний даралт',
          en: 'pressure',
        },
        unit: {
          mn: 'Па',
          en: 'Pa',
        },
      },
      {
        symbol: '\\rho',
        meaning: {
          mn: 'шингэний нягт',
          en: 'fluid density',
        },
        unit: {
          mn: 'кг/м³',
          en: 'kg/m³',
        },
      },
      {
        symbol: 'g',
        meaning: {
          mn: 'чөлөөт уналтын хурдатгал',
          en: 'gravity',
        },
        unit: {
          mn: 'м/с²',
          en: 'm/s²',
        },
      },
      {
        symbol: 'h',
        meaning: {
          mn: 'гүн',
          en: 'depth',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
    ],
    usage: {
      mn: 'Шингэний тодорхой гүн дэх даралтыг олно. Савны хэлбэрээс хамаарахгүй.',
      en: 'Use for pressure at a depth in a liquid. The shape of the container does not matter.',
    },
    example: {
      mn: 'Усны 5 м гүнд $p = 1000 \\cdot 10 \\cdot 5 = 50\\,000$ Па.',
      en: 'At 5 m under water: $p = 1000 \\cdot 10 \\cdot 5 = 50\\,000$ Pa.',
    },
    grades: [7, 10],
  },
  {
    id: 'fluids-04',
    topicId: 'fluids',
    name: {
      mn: 'Паскалийн хууль (Гидравлик шахуурга)',
      en: "Pascal's Law (Hydraulic Press)",
    },
    latex: '\\frac{F_1}{S_1} = \\frac{F_2}{S_2}',
    variables: [
      {
        symbol: 'F_1, F_2',
        meaning: {
          mn: 'бүлүүрт үйлчлэх хүчнүүд',
          en: 'forces',
        },
        unit: {
          mn: 'Н',
          en: 'N',
        },
      },
      {
        symbol: 'S_1, S_2',
        meaning: {
          mn: 'бүлүүрүүдийн талбай',
          en: 'piston areas',
        },
        unit: {
          mn: 'м²',
          en: 'm²',
        },
      },
    ],
    usage: {
      mn: 'Паскалийн хуулиар бага хүчийг их хүч болгох (машин өргөгч, тоормос).',
      en: "Pascal's law: turns a small force into a large one (car lifts, brakes).",
    },
    example: {
      mn: '$F_1 = 100$ Н, $S_1 = 0{,}01$ м², $S_2 = 0{,}5$ м² бол $F_2 = 100 \\cdot 0{,}5 / 0{,}01 = 5000$ Н.',
      en: '$F_1 = 100$ N, $S_1 = 0.01$ m², $S_2 = 0.5$ m²: $F_2 = 100 \\cdot 0.5 / 0.01 = 5000$ N.',
    },
    grades: [7],
  },
  {
    id: 'fluids-05',
    topicId: 'fluids',
    name: {
      mn: 'Архимедийн хүч (Хөвөх хүч)',
      en: "Archimedes' Principle (Buoyancy)",
    },
    latex: 'F_A = \\rho_{\\text{ш}} g V_{\\text{ж}}',
    latexEn: 'F_A = \\rho_{\\text{f}} g V_{\\text{sub}}',
    variables: [
      {
        symbol: 'F_A',
        meaning: {
          mn: 'Архимедийн хүч',
          en: 'buoyant force',
        },
        unit: {
          mn: 'Н',
          en: 'N',
        },
      },
      {
        symbol: '\\rho_{\\text{ш}}',
        symbolEn: '\\rho_{\\text{f}}',
        meaning: {
          mn: 'шингэний нягт',
          en: 'density of the liquid',
        },
        unit: {
          mn: 'кг/м³',
          en: 'kg/m³',
        },
      },
      {
        symbol: 'V_{\\text{ж}}',
        symbolEn: 'V_{\\text{sub}}',
        meaning: {
          mn: 'живсэн хэсгийн эзэлхүүн',
          en: 'submerged volume',
        },
        unit: {
          mn: 'м³',
          en: 'm³',
        },
      },
    ],
  },
  {
    id: 'fluids-06',
    topicId: 'fluids',
    name: {
      mn: 'Урсгалын тасралтгүйн тэгшитгэл',
      en: 'Continuity Equation',
    },
    latex: 'S_1 v_1 = S_2 v_2',
    variables: [
      {
        symbol: 'S_1, S_2',
        meaning: {
          mn: 'хоолойн хөндлөн огтлолын талбай',
          en: 'cross-sectional areas of the pipe',
        },
        unit: {
          mn: 'м²',
          en: 'm²',
        },
      },
      {
        symbol: 'v_1, v_2',
        meaning: {
          mn: 'шингэний урсгалын хурд',
          en: 'flow speeds',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
    ],
    usage: {
      mn: 'Хоолой нарийсахад урсгал хурдсахыг тайлбарлана.',
      en: 'Explains why fluid speeds up where a pipe gets narrower.',
    },
    example: {
      mn: '$S_1 = 4 \\cdot 10^{-4}$ м², $v_1 = 1$ м/с, $S_2 = 10^{-4}$ м² бол $v_2 = 4$ м/с.',
      en: '$S_1 = 4 \\times 10^{-4}$ m², $v_1 = 1$ m/s, $S_2 = 10^{-4}$ m²: $v_2 = 4$ m/s.',
    },
    grades: [10, 13],
  },
  {
    id: 'fluids-07',
    topicId: 'fluids',
    name: {
      mn: 'Бернуллийн тэгшитгэл',
      en: "Bernoulli's Equation",
    },
    latex: 'p + \\frac{1}{2}\\rho v^2 + \\rho g h = \\text{const}',
    variables: [
      {
        symbol: 'p',
        meaning: {
          mn: 'статик даралт',
          en: 'static pressure',
        },
        unit: {
          mn: 'Па',
          en: 'Pa',
        },
      },
      {
        symbol: '\\rho',
        meaning: {
          mn: 'нягт',
          en: 'density',
        },
        unit: {
          mn: 'кг/м³',
          en: 'kg/m³',
        },
      },
      {
        symbol: 'v',
        meaning: {
          mn: 'урсгалын хурд',
          en: 'flow speed',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
      {
        symbol: 'h',
        meaning: {
          mn: 'өндөр',
          en: 'elevation',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
    ],
  },
  {
    id: 'fluids-total-pressure',
    topicId: 'fluids',
    name: {
      mn: 'Шингэний гүн дэх бүтэн даралт',
      en: 'Total pressure at depth',
    },
    latex: 'p = p_0 + \\rho g h',
    variables: [
      {
        symbol: 'p',
        meaning: {
          mn: 'бүтэн даралт',
          en: 'total pressure',
        },
        unit: {
          mn: 'Па',
          en: 'Pa',
        },
      },
      {
        symbol: 'p_0',
        meaning: {
          mn: 'агаар мандлын даралт (≈ 10⁵ Па)',
          en: 'atmospheric pressure (≈ 10⁵ Pa)',
        },
        unit: {
          mn: 'Па',
          en: 'Pa',
        },
      },
      {
        symbol: '\\rho',
        meaning: {
          mn: 'шингэний нягт',
          en: 'density of the liquid',
        },
        unit: {
          mn: 'кг/м³',
          en: 'kg/m³',
        },
      },
      {
        symbol: 'h',
        meaning: {
          mn: 'гүн',
          en: 'depth',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
    ],
  },
  {
    id: 'fluids-communicating-vessels',
    topicId: 'fluids',
    name: {
      mn: 'Холбоо савны хууль',
      en: 'Communicating vessels',
    },
    latex: '\\rho_1 h_1 = \\rho_2 h_2',
    variables: [
      {
        symbol: '\\rho_1, \\rho_2',
        meaning: {
          mn: 'шингэнүүдийн нягт',
          en: 'densities of the liquids',
        },
        unit: {
          mn: 'кг/м³',
          en: 'kg/m³',
        },
      },
      {
        symbol: 'h_1, h_2',
        meaning: {
          mn: 'шингэний баганын өндөр',
          en: 'heights of the columns',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
    ],
  },
  {
    id: 'fluids-floating-fraction',
    topicId: 'fluids',
    name: {
      mn: 'Хөвж буй биеийн живсэн хэсэг',
      en: 'Submerged fraction of a floating body',
    },
    latex: '\\frac{V_s}{V} = \\frac{\\rho_b}{\\rho_l}',
    variables: [
      {
        symbol: 'V_s',
        meaning: {
          mn: 'живсэн хэсгийн эзэлхүүн',
          en: 'submerged volume',
        },
        unit: {
          mn: 'м³',
          en: 'm³',
        },
      },
      {
        symbol: 'V',
        meaning: {
          mn: 'биеийн эзэлхүүн',
          en: 'volume of the body',
        },
        unit: {
          mn: 'м³',
          en: 'm³',
        },
      },
      {
        symbol: '\\rho_b',
        meaning: {
          mn: 'биеийн нягт',
          en: 'density of the body',
        },
        unit: {
          mn: 'кг/м³',
          en: 'kg/m³',
        },
      },
      {
        symbol: '\\rho_l',
        meaning: {
          mn: 'шингэний нягт',
          en: 'density of the liquid',
        },
        unit: {
          mn: 'кг/м³',
          en: 'kg/m³',
        },
      },
    ],
  },
  {
    id: 'fluids-weight-in-liquid',
    topicId: 'fluids',
    name: {
      mn: 'Шингэн дэх биеийн жин',
      en: 'Apparent weight in a liquid',
    },
    latex: "P' = m g - F_A",
    variables: [
      {
        symbol: "P'",
        meaning: {
          mn: 'шингэн дэх жин',
          en: 'apparent weight',
        },
        unit: {
          mn: 'Н',
          en: 'N',
        },
      },
      {
        symbol: 'm',
        meaning: {
          mn: 'масс',
          en: 'mass',
        },
        unit: {
          mn: 'кг',
          en: 'kg',
        },
      },
      {
        symbol: 'F_A',
        meaning: {
          mn: 'Архимедийн хүч',
          en: 'buoyant force',
        },
        unit: {
          mn: 'Н',
          en: 'N',
        },
      },
    ],
  },
  {
    id: 'fluids-torricelli',
    topicId: 'fluids',
    name: {
      mn: 'Торричеллийн томьёо',
      en: "Torricelli's law",
    },
    latex: 'v = \\sqrt{2 g h}',
    variables: [
      {
        symbol: 'v',
        meaning: {
          mn: 'нүхнээс гарах урсгалын хурд',
          en: 'speed of the jet',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
      {
        symbol: 'h',
        meaning: {
          mn: 'нүхнээс дээших шингэний өндөр',
          en: 'height of liquid above the hole',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
    ],
  },
  {
    id: 'fluids-flow-rate',
    topicId: 'fluids',
    name: {
      mn: 'Эзэлхүүний зарцуулалт',
      en: 'Volume flow rate',
    },
    latex: 'Q = S v = \\frac{V}{t}',
    variables: [
      {
        symbol: 'Q',
        meaning: {
          mn: 'эзэлхүүний зарцуулалт',
          en: 'volume flow rate',
        },
        unit: {
          mn: 'м³/с',
          en: 'm³/s',
        },
      },
      {
        symbol: 'S',
        meaning: {
          mn: 'хоолойн огтлолын талбай',
          en: 'cross-sectional area',
        },
        unit: {
          mn: 'м²',
          en: 'm²',
        },
      },
      {
        symbol: 'v',
        meaning: {
          mn: 'урсгалын хурд',
          en: 'flow speed',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
      {
        symbol: 'V',
        meaning: {
          mn: 'эзэлхүүн',
          en: 'volume',
        },
        unit: {
          mn: 'м³',
          en: 'm³',
        },
      },
      {
        symbol: 't',
        meaning: {
          mn: 'хугацаа',
          en: 'time',
        },
        unit: {
          mn: 'с',
          en: 's',
        },
      },
    ],
  },
  {
    id: 'fluids-surface-tension',
    topicId: 'fluids',
    name: {
      mn: 'Гадаргуугийн таталцлын хүч',
      en: 'Surface tension force',
    },
    latex: 'F = \\sigma l',
    variables: [
      {
        symbol: 'F',
        meaning: {
          mn: 'гадаргуугийн таталцлын хүч',
          en: 'surface tension force',
        },
        unit: {
          mn: 'Н',
          en: 'N',
        },
      },
      {
        symbol: '\\sigma',
        meaning: {
          mn: 'гадаргуугийн таталцлын коэффициент',
          en: 'surface tension coefficient',
        },
        unit: {
          mn: 'Н/м',
          en: 'N/m',
        },
      },
      {
        symbol: 'l',
        meaning: {
          mn: 'хүрээний урт',
          en: 'length of the contact line',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
    ],
  },
  {
    id: 'fluids-capillary-rise',
    topicId: 'fluids',
    name: {
      mn: 'Хялгасан судсанд шингэн өргөгдөх өндөр',
      en: 'Capillary rise',
    },
    latex: 'h = \\frac{2 \\sigma}{\\rho g r}',
    variables: [
      {
        symbol: 'h',
        meaning: {
          mn: 'өргөгдөх өндөр',
          en: 'height of rise',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
      {
        symbol: '\\sigma',
        meaning: {
          mn: 'гадаргуугийн таталцлын коэффициент',
          en: 'surface tension coefficient',
        },
        unit: {
          mn: 'Н/м',
          en: 'N/m',
        },
      },
      {
        symbol: '\\rho',
        meaning: {
          mn: 'шингэний нягт',
          en: 'density of the liquid',
        },
        unit: {
          mn: 'кг/м³',
          en: 'kg/m³',
        },
      },
      {
        symbol: 'r',
        meaning: {
          mn: 'хялгасан судасны радиус',
          en: 'radius of the tube',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
    ],
  },
  {
    id: 'fluids-stokes',
    topicId: 'fluids',
    name: {
      mn: 'Стоксын хууль',
      en: "Stokes' law (viscous drag)",
    },
    latex: 'F = 6 \\pi \\eta r v',
    variables: [
      {
        symbol: 'F',
        meaning: {
          mn: 'эсэргүүцлийн хүч',
          en: 'drag force',
        },
        unit: {
          mn: 'Н',
          en: 'N',
        },
      },
      {
        symbol: '\\eta',
        meaning: {
          mn: 'зуурамтгай чанар',
          en: 'viscosity',
        },
        unit: {
          mn: 'Па·с',
          en: 'Pa·s',
        },
      },
      {
        symbol: 'r',
        meaning: {
          mn: 'бөмбөлгийн радиус',
          en: 'radius of the sphere',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
      {
        symbol: 'v',
        meaning: {
          mn: 'хурд',
          en: 'speed',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
    ],
  },
  {
    id: 'thermodynamics-01',
    topicId: 'thermodynamics',
    name: {
      mn: 'Бодисын хэмжээ (Моль)',
      en: 'Amount of Substance (Mole)',
    },
    latex: '\\nu = \\frac{N}{N_A} = \\frac{m}{M}',
    variables: [
      {
        symbol: '\\nu',
        meaning: {
          mn: 'бодисын хэмжээ',
          en: 'moles',
        },
        unit: {
          mn: 'моль',
          en: 'mol',
        },
      },
      {
        symbol: 'N',
        meaning: {
          mn: 'молекулын тоо',
          en: 'number of particles',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
      {
        symbol: 'm',
        meaning: {
          mn: 'масс',
          en: 'mass',
        },
        unit: {
          mn: 'кг',
          en: 'kg',
        },
      },
      {
        symbol: 'M',
        meaning: {
          mn: 'молийн масс',
          en: 'molar mass',
        },
        unit: {
          mn: 'кг/моль',
          en: 'kg/mol',
        },
      },
    ],
  },
  {
    id: 'thermodynamics-02',
    topicId: 'thermodynamics',
    name: {
      mn: 'Молекул кинетик онолын (МКО) үндсэн тэгшитгэл',
      en: 'Kinetic Theory Pressure Equation',
    },
    latex: 'p = \\frac{1}{3} m_0 n v^2 = \\frac{2}{3} n E_k = n k_B T',
    variables: [
      {
        symbol: 'p',
        meaning: {
          mn: 'даралт',
          en: 'pressure',
        },
        unit: {
          mn: 'Па',
          en: 'Pa',
        },
      },
      {
        symbol: 'm_0',
        meaning: {
          mn: 'нэг молекулын масс',
          en: 'molecular mass',
        },
        unit: {
          mn: 'кг',
          en: 'kg',
        },
      },
      {
        symbol: 'n',
        meaning: {
          mn: 'концентраци',
          en: 'number density',
        },
        unit: {
          mn: 'м⁻³',
          en: 'm⁻³',
        },
      },
      {
        symbol: 'T',
        meaning: {
          mn: 'абсолют температур',
          en: 'temperature',
        },
        unit: {
          mn: 'К',
          en: 'K',
        },
      },
    ],
  },
  {
    id: 'thermodynamics-03',
    topicId: 'thermodynamics',
    name: {
      mn: 'Молекулын дундаж кинетик энерги',
      en: 'Average Translational Kinetic Energy',
    },
    latex: 'E_k = \\frac{3}{2} k_B T',
    variables: [
      {
        symbol: 'E_k',
        meaning: {
          mn: 'дундаж кинетик энерги',
          en: 'average kinetic energy',
        },
        unit: {
          mn: 'Ж',
          en: 'J',
        },
      },
      {
        symbol: 'k_B',
        meaning: {
          mn: 'Больцманы тогтмол (1,38 × 10⁻²³)',
          en: 'Boltzmann constant (1.38 × 10⁻²³)',
        },
        unit: {
          mn: 'Ж/К',
          en: 'J/K',
        },
      },
      {
        symbol: 'T',
        meaning: {
          mn: 'температур',
          en: 'temperature',
        },
        unit: {
          mn: 'К',
          en: 'K',
        },
      },
    ],
  },
  {
    id: 'thermodynamics-04',
    topicId: 'thermodynamics',
    name: {
      mn: 'Менделеев-Клапейроны тэгшитгэл (Идеал хийн төлөвийн тэгшитгэл)',
      en: 'Ideal Gas Law (Mendeleev-Clapeyron)',
    },
    latex: 'p V = \\nu R T = \\frac{m}{M} R T',
    variables: [
      {
        symbol: 'p',
        meaning: {
          mn: 'даралт',
          en: 'pressure',
        },
        unit: {
          mn: 'Па',
          en: 'Pa',
        },
      },
      {
        symbol: 'V',
        meaning: {
          mn: 'эзэлхүүн',
          en: 'volume',
        },
        unit: {
          mn: 'м³',
          en: 'm³',
        },
      },
      {
        symbol: '\\nu',
        meaning: {
          mn: 'бодисын хэмжээ',
          en: 'amount of substance',
        },
        unit: {
          mn: 'моль',
          en: 'mol',
        },
      },
      {
        symbol: 'R',
        meaning: {
          mn: 'хийн тогтмол (8,314)',
          en: 'molar gas constant (8.314)',
        },
        unit: {
          mn: 'Ж/(моль·К)',
          en: 'J/(mol·K)',
        },
      },
      {
        symbol: 'T',
        meaning: {
          mn: 'температур',
          en: 'absolute temperature',
        },
        unit: {
          mn: 'К',
          en: 'K',
        },
      },
    ],
  },
  {
    id: 'thermodynamics-05',
    topicId: 'thermodynamics',
    name: {
      mn: 'Клапейроны нэгтгэсэн хууль',
      en: 'Combined gas law (Clapeyron)',
    },
    latex: '\\frac{p_1 V_1}{T_1} = \\frac{p_2 V_2}{T_2}',
    variables: [
      {
        symbol: 'p',
        meaning: {
          mn: 'даралт',
          en: 'pressure',
        },
        unit: {
          mn: 'Па',
          en: 'Pa',
        },
      },
      {
        symbol: 'V',
        meaning: {
          mn: 'эзэлхүүн',
          en: 'volume',
        },
        unit: {
          mn: 'м³',
          en: 'm³',
        },
      },
      {
        symbol: 'T',
        meaning: {
          mn: 'температур',
          en: 'temperature',
        },
        unit: {
          mn: 'К',
          en: 'K',
        },
      },
    ],
  },
  {
    id: 'thermodynamics-06',
    topicId: 'thermodynamics',
    name: {
      mn: 'Нэг атомт идеал хийн дотоод энерги',
      en: 'Internal energy of a monatomic ideal gas',
    },
    latex: 'U = \\frac{3}{2} \\nu R T = \\frac{3}{2} p V',
    variables: [
      {
        symbol: 'U',
        meaning: {
          mn: 'дотоод энерги',
          en: 'internal energy',
        },
        unit: {
          mn: 'Ж',
          en: 'J',
        },
      },
      {
        symbol: '\\nu',
        meaning: {
          mn: 'бодисын хэмжээ',
          en: 'amount of substance',
        },
        unit: {
          mn: 'моль',
          en: 'mol',
        },
      },
      {
        symbol: 'T',
        meaning: {
          mn: 'температур',
          en: 'temperature',
        },
        unit: {
          mn: 'К',
          en: 'K',
        },
      },
    ],
  },
  {
    id: 'thermodynamics-07',
    topicId: 'thermodynamics',
    name: {
      mn: 'Халаах ба хөргөх дулааны тоо хэмжээ',
      en: 'Specific Heat Transfer',
    },
    latex: 'Q = c m \\Delta t',
    variables: [
      {
        symbol: 'Q',
        meaning: {
          mn: 'дулааны тоо хэмжээ',
          en: 'heat',
        },
        unit: {
          mn: 'Ж',
          en: 'J',
        },
      },
      {
        symbol: 'c',
        meaning: {
          mn: 'хувийн дулаан багтаамж',
          en: 'specific heat capacity',
        },
        unit: {
          mn: 'Ж/(кг·К)',
          en: 'J/(kg·K)',
        },
      },
      {
        symbol: 'm',
        meaning: {
          mn: 'масс',
          en: 'mass',
        },
        unit: {
          mn: 'кг',
          en: 'kg',
        },
      },
      {
        symbol: '\\Delta t',
        meaning: {
          mn: 'температурын өөрчлөлт',
          en: 'change in temperature',
        },
        unit: {
          mn: 'К эсвэл °С',
          en: 'K or °C',
        },
      },
    ],
    usage: {
      mn: 'Бодисыг халаах эсвэл хөргөхөд шингээх/ялгаруулах дулааныг олно.',
      en: 'Use to find the heat needed to warm (or released when cooling) a substance.',
    },
    example: {
      mn: '2 кг усыг ($c = 4200$) 20 °C-аар халаахад $Q = 4200 \\cdot 2 \\cdot 20 = 168\\,000$ Дж.',
      en: 'Warming 2 kg of water ($c = 4200$) by 20 °C: $Q = 4200 \\cdot 2 \\cdot 20 = 168\\,000$ J.',
    },
    grades: [8],
  },
  {
    id: 'thermodynamics-08',
    topicId: 'thermodynamics',
    name: {
      mn: 'Хайлах ба уурших дулааны тоо хэмжээ',
      en: 'Heat of melting and vaporisation',
    },
    latex: 'Q_{\\text{хайл}} = \\lambda m, \\quad Q_{\\text{уур}} = L m',
    latexEn: 'Q_{\\text{melt}} = \\lambda m, \\quad Q_{\\text{vap}} = L m',
    variables: [
      {
        symbol: '\\lambda',
        meaning: {
          mn: 'хайлахын хувийн дулаан',
          en: 'latent heat of fusion',
        },
        unit: {
          mn: 'Ж/кг',
          en: 'J/kg',
        },
      },
      {
        symbol: 'L',
        meaning: {
          mn: 'ууршихын хувийн дулаан',
          en: 'latent heat of vaporization',
        },
        unit: {
          mn: 'Ж/кг',
          en: 'J/kg',
        },
      },
      {
        symbol: 'm',
        meaning: {
          mn: 'масс',
          en: 'mass',
        },
        unit: {
          mn: 'кг',
          en: 'kg',
        },
      },
    ],
  },
  {
    id: 'thermodynamics-09',
    topicId: 'thermodynamics',
    name: {
      mn: 'Термодинамикийн I хууль',
      en: 'First Law of Thermodynamics',
    },
    latex: 'Q = \\Delta U + A',
    variables: [
      {
        symbol: 'Q',
        meaning: {
          mn: 'өгсөн дулаан',
          en: 'heat added',
        },
        unit: {
          mn: 'Ж',
          en: 'J',
        },
      },
      {
        symbol: '\\Delta U',
        meaning: {
          mn: 'дотоод энергийн өөрчлөлт',
          en: 'change in internal energy',
        },
        unit: {
          mn: 'Ж',
          en: 'J',
        },
      },
      {
        symbol: 'A',
        meaning: {
          mn: 'хийн хийсэн ажил',
          en: 'work done by system',
        },
        unit: {
          mn: 'Ж',
          en: 'J',
        },
      },
    ],
  },
  {
    id: 'thermodynamics-10',
    topicId: 'thermodynamics',
    name: {
      mn: 'Дулааны хөдөлгүүрийн АҮК ба Карногийн цикл',
      en: 'Heat engine efficiency and the Carnot cycle',
    },
    latex: '\\eta = \\frac{Q_1 - Q_2}{Q_1}, \\quad \\eta_{\\max} = \\frac{T_1 - T_2}{T_1}',
    variables: [
      {
        symbol: 'Q_1',
        meaning: {
          mn: 'халаагчаас авсан дулаан',
          en: 'heat taken from the heater',
        },
        unit: {
          mn: 'Ж',
          en: 'J',
        },
      },
      {
        symbol: 'Q_2',
        meaning: {
          mn: 'хөргөгчид өгсөн дулаан',
          en: 'heat given to the cooler',
        },
        unit: {
          mn: 'Ж',
          en: 'J',
        },
      },
      {
        symbol: 'T_1, T_2',
        meaning: {
          mn: 'халаагч ба хөргөгчийн температур',
          en: 'temperatures of the heater and the cooler',
        },
        unit: {
          mn: 'К',
          en: 'K',
        },
      },
    ],
  },
  {
    id: 'thermodynamics-11',
    topicId: 'thermodynamics',
    name: {
      mn: 'Агаарын харьцангуй чийглэг',
      en: 'Relative humidity of air',
    },
    latex: '\\varphi = \\frac{p}{p_0} \\cdot 100\\% = \\frac{\\rho}{\\rho_0} \\cdot 100\\%',
    variables: [
      {
        symbol: '\\varphi',
        meaning: {
          mn: 'харьцангуй чийглэг',
          en: 'relative humidity',
        },
        unit: {
          mn: '%',
          en: '%',
        },
      },
      {
        symbol: 'p',
        meaning: {
          mn: 'уурын парциал даралт',
          en: 'partial pressure of water vapour',
        },
        unit: {
          mn: 'Па',
          en: 'Pa',
        },
      },
      {
        symbol: 'p_0',
        meaning: {
          mn: 'ханасан уурын даралт',
          en: 'saturated vapour pressure',
        },
        unit: {
          mn: 'Па',
          en: 'Pa',
        },
      },
    ],
  },
  {
    id: 'thermodynamics-entropy',
    topicId: 'thermodynamics',
    name: {
      mn: 'Энтропийн өөрчлөлт',
      en: 'Entropy change',
    },
    latex: '\\Delta S = \\frac{Q}{T}',
    variables: [
      {
        symbol: '\\Delta S',
        meaning: {
          mn: 'энтропийн өөрчлөлт',
          en: 'entropy change',
        },
        unit: {
          mn: 'Ж/К',
          en: 'J/K',
        },
      },
      {
        symbol: 'Q',
        meaning: {
          mn: 'буцах процесст шилжсэн дулаан',
          en: 'heat transferred reversibly',
        },
        unit: {
          mn: 'Ж',
          en: 'J',
        },
      },
      {
        symbol: 'T',
        meaning: {
          mn: 'абсолют температур',
          en: 'absolute temperature',
        },
        unit: {
          mn: 'К',
          en: 'K',
        },
      },
    ],
  },
  {
    id: 'thermodynamics-kelvin',
    topicId: 'thermodynamics',
    name: {
      mn: 'Абсолют температур',
      en: 'Absolute temperature',
    },
    latex: 'T = t + 273',
    variables: [
      {
        symbol: 'T',
        meaning: {
          mn: 'абсолют температур',
          en: 'absolute temperature',
        },
        unit: {
          mn: 'К',
          en: 'K',
        },
      },
      {
        symbol: 't',
        meaning: {
          mn: 'Цельсийн хэмээрх температур',
          en: 'temperature in degrees Celsius',
        },
        unit: {
          mn: '°С',
          en: '°C',
        },
      },
    ],
  },
  {
    id: 'thermodynamics-combustion',
    topicId: 'thermodynamics',
    name: {
      mn: 'Түлш шатахад ялгарах дулаан',
      en: 'Heat released by burning fuel',
    },
    latex: 'Q = q m',
    variables: [
      {
        symbol: 'Q',
        meaning: {
          mn: 'дулааны тоо хэмжээ',
          en: 'heat',
        },
        unit: {
          mn: 'Ж',
          en: 'J',
        },
      },
      {
        symbol: 'q',
        meaning: {
          mn: 'түлшний хувийн шаталтын дулаан',
          en: 'specific heat of combustion',
        },
        unit: {
          mn: 'Ж/кг',
          en: 'J/kg',
        },
      },
      {
        symbol: 'm',
        meaning: {
          mn: 'түлшний масс',
          en: 'mass of fuel',
        },
        unit: {
          mn: 'кг',
          en: 'kg',
        },
      },
    ],
  },
  {
    id: 'thermodynamics-heat-balance',
    topicId: 'thermodynamics',
    name: {
      mn: 'Дулааны балансын тэгшитгэл',
      en: 'Heat balance equation',
    },
    latex: 'Q_1 = Q_2',
    variables: [
      {
        symbol: 'Q_1',
        meaning: {
          mn: 'халуун биеийн өгсөн дулаан',
          en: 'heat given by the hot body',
        },
        unit: {
          mn: 'Ж',
          en: 'J',
        },
      },
      {
        symbol: 'Q_2',
        meaning: {
          mn: 'хүйтэн биеийн авсан дулаан',
          en: 'heat taken by the cold body',
        },
        unit: {
          mn: 'Ж',
          en: 'J',
        },
      },
    ],
  },
  {
    id: 'thermodynamics-heat-capacity',
    topicId: 'thermodynamics',
    name: {
      mn: 'Биеийн дулаан багтаамж',
      en: 'Heat capacity of a body',
    },
    latex: 'C = \\frac{Q}{\\Delta T} = c m',
    variables: [
      {
        symbol: 'C',
        meaning: {
          mn: 'дулаан багтаамж',
          en: 'heat capacity',
        },
        unit: {
          mn: 'Ж/К',
          en: 'J/K',
        },
      },
      {
        symbol: 'Q',
        meaning: {
          mn: 'дулааны тоо хэмжээ',
          en: 'heat',
        },
        unit: {
          mn: 'Ж',
          en: 'J',
        },
      },
      {
        symbol: '\\Delta T',
        meaning: {
          mn: 'температурын өөрчлөлт',
          en: 'temperature change',
        },
        unit: {
          mn: 'К',
          en: 'K',
        },
      },
      {
        symbol: 'c',
        meaning: {
          mn: 'хувийн дулаан багтаамж',
          en: 'specific heat capacity',
        },
        unit: {
          mn: 'Ж/(кг·К)',
          en: 'J/(kg·K)',
        },
      },
      {
        symbol: 'm',
        meaning: {
          mn: 'масс',
          en: 'mass',
        },
        unit: {
          mn: 'кг',
          en: 'kg',
        },
      },
    ],
  },
  {
    id: 'thermodynamics-gas-work',
    topicId: 'thermodynamics',
    name: {
      mn: 'Хийн хийх ажил (изобар)',
      en: 'Work done by a gas (constant pressure)',
    },
    latex: 'A = p \\Delta V',
    variables: [
      {
        symbol: 'A',
        meaning: {
          mn: 'хийн ажил',
          en: 'work done by the gas',
        },
        unit: {
          mn: 'Ж',
          en: 'J',
        },
      },
      {
        symbol: 'p',
        meaning: {
          mn: 'даралт',
          en: 'pressure',
        },
        unit: {
          mn: 'Па',
          en: 'Pa',
        },
      },
      {
        symbol: '\\Delta V',
        meaning: {
          mn: 'эзэлхүүний өөрчлөлт',
          en: 'change in volume',
        },
        unit: {
          mn: 'м³',
          en: 'm³',
        },
      },
    ],
  },
  {
    id: 'thermodynamics-boyle',
    topicId: 'thermodynamics',
    name: {
      mn: 'Бойль–Мариоттын хууль (изотерм)',
      en: "Boyle's law (isothermal)",
    },
    latex: 'p_1 V_1 = p_2 V_2',
    variables: [
      {
        symbol: 'p_1, p_2',
        meaning: {
          mn: 'даралт',
          en: 'pressure',
        },
        unit: {
          mn: 'Па',
          en: 'Pa',
        },
      },
      {
        symbol: 'V_1, V_2',
        meaning: {
          mn: 'эзэлхүүн',
          en: 'volume',
        },
        unit: {
          mn: 'м³',
          en: 'm³',
        },
      },
    ],
  },
  {
    id: 'thermodynamics-gay-lussac',
    topicId: 'thermodynamics',
    name: {
      mn: 'Гей-Люссакийн хууль (изобар)',
      en: "Charles's law (isobaric)",
    },
    latex: '\\frac{V_1}{T_1} = \\frac{V_2}{T_2}',
    variables: [
      {
        symbol: 'V_1, V_2',
        meaning: {
          mn: 'эзэлхүүн',
          en: 'volume',
        },
        unit: {
          mn: 'м³',
          en: 'm³',
        },
      },
      {
        symbol: 'T_1, T_2',
        meaning: {
          mn: 'абсолют температур',
          en: 'absolute temperature',
        },
        unit: {
          mn: 'К',
          en: 'K',
        },
      },
    ],
  },
  {
    id: 'thermodynamics-charles',
    topicId: 'thermodynamics',
    name: {
      mn: 'Шарлийн хууль (изохор)',
      en: "Gay-Lussac's law (isochoric)",
    },
    latex: '\\frac{p_1}{T_1} = \\frac{p_2}{T_2}',
    variables: [
      {
        symbol: 'p_1, p_2',
        meaning: {
          mn: 'даралт',
          en: 'pressure',
        },
        unit: {
          mn: 'Па',
          en: 'Pa',
        },
      },
      {
        symbol: 'T_1, T_2',
        meaning: {
          mn: 'абсолют температур',
          en: 'absolute temperature',
        },
        unit: {
          mn: 'К',
          en: 'K',
        },
      },
    ],
  },
  {
    id: 'thermodynamics-rms-speed',
    topicId: 'thermodynamics',
    name: {
      mn: 'Молекулын дундаж квадрат хурд',
      en: 'Root-mean-square speed of molecules',
    },
    latex: 'v = \\sqrt{\\frac{3 R T}{M}} = \\sqrt{\\frac{3 k_B T}{m_0}}',
    variables: [
      {
        symbol: 'v',
        meaning: {
          mn: 'дундаж квадрат хурд',
          en: 'rms speed',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
      {
        symbol: 'R',
        meaning: {
          mn: 'хийн тогтмол',
          en: 'molar gas constant',
        },
        unit: {
          mn: 'Ж/(моль·К)',
          en: 'J/(mol·K)',
        },
      },
      {
        symbol: 'T',
        meaning: {
          mn: 'абсолют температур',
          en: 'absolute temperature',
        },
        unit: {
          mn: 'К',
          en: 'K',
        },
      },
      {
        symbol: 'M',
        meaning: {
          mn: 'молийн масс',
          en: 'molar mass',
        },
        unit: {
          mn: 'кг/моль',
          en: 'kg/mol',
        },
      },
      {
        symbol: 'k_B',
        meaning: {
          mn: 'Больцманы тогтмол',
          en: 'Boltzmann constant',
        },
        unit: {
          mn: 'Ж/К',
          en: 'J/K',
        },
      },
      {
        symbol: 'm_0',
        meaning: {
          mn: 'нэг молекулын масс',
          en: 'mass of one molecule',
        },
        unit: {
          mn: 'кг',
          en: 'kg',
        },
      },
    ],
  },
  {
    id: 'thermodynamics-concentration',
    topicId: 'thermodynamics',
    name: {
      mn: 'Молекулын концентраци',
      en: 'Number density',
    },
    latex: 'n = \\frac{N}{V}',
    variables: [
      {
        symbol: 'n',
        meaning: {
          mn: 'концентраци',
          en: 'number density',
        },
        unit: {
          mn: 'м⁻³',
          en: 'm⁻³',
        },
      },
      {
        symbol: 'N',
        meaning: {
          mn: 'молекулын тоо',
          en: 'number of molecules',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
      {
        symbol: 'V',
        meaning: {
          mn: 'эзэлхүүн',
          en: 'volume',
        },
        unit: {
          mn: 'м³',
          en: 'm³',
        },
      },
    ],
  },
  {
    id: 'thermodynamics-molecule-mass',
    topicId: 'thermodynamics',
    name: {
      mn: 'Нэг молекулын масс',
      en: 'Mass of one molecule',
    },
    latex: 'm_0 = \\frac{M}{N_A}',
    variables: [
      {
        symbol: 'm_0',
        meaning: {
          mn: 'нэг молекулын масс',
          en: 'mass of one molecule',
        },
        unit: {
          mn: 'кг',
          en: 'kg',
        },
      },
      {
        symbol: 'M',
        meaning: {
          mn: 'молийн масс',
          en: 'molar mass',
        },
        unit: {
          mn: 'кг/моль',
          en: 'kg/mol',
        },
      },
      {
        symbol: 'N_A',
        meaning: {
          mn: 'Авогадрогийн тогтмол',
          en: 'Avogadro constant',
        },
        unit: {
          mn: 'моль⁻¹',
          en: 'mol⁻¹',
        },
      },
    ],
  },
  {
    id: 'thermodynamics-gas-density',
    topicId: 'thermodynamics',
    name: {
      mn: 'Хийн нягт',
      en: 'Density of a gas',
    },
    latex: '\\rho = \\frac{p M}{R T}',
    variables: [
      {
        symbol: '\\rho',
        meaning: {
          mn: 'нягт',
          en: 'density',
        },
        unit: {
          mn: 'кг/м³',
          en: 'kg/m³',
        },
      },
      {
        symbol: 'p',
        meaning: {
          mn: 'даралт',
          en: 'pressure',
        },
        unit: {
          mn: 'Па',
          en: 'Pa',
        },
      },
      {
        symbol: 'M',
        meaning: {
          mn: 'молийн масс',
          en: 'molar mass',
        },
        unit: {
          mn: 'кг/моль',
          en: 'kg/mol',
        },
      },
      {
        symbol: 'T',
        meaning: {
          mn: 'абсолют температур',
          en: 'absolute temperature',
        },
        unit: {
          mn: 'К',
          en: 'K',
        },
      },
    ],
  },
  {
    id: 'thermodynamics-linear-expansion',
    topicId: 'thermodynamics',
    name: {
      mn: 'Шугаман дулааны тэлэлт',
      en: 'Linear thermal expansion',
    },
    latex: '\\Delta l = \\alpha l_0 \\Delta t',
    variables: [
      {
        symbol: '\\Delta l',
        meaning: {
          mn: 'уртын өөрчлөлт',
          en: 'change in length',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
      {
        symbol: '\\alpha',
        meaning: {
          mn: 'шугаман тэлэлтийн коэффициент',
          en: 'coefficient of linear expansion',
        },
        unit: {
          mn: 'К⁻¹',
          en: 'K⁻¹',
        },
      },
      {
        symbol: 'l_0',
        meaning: {
          mn: 'анхны урт',
          en: 'original length',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
      {
        symbol: '\\Delta t',
        meaning: {
          mn: 'температурын өөрчлөлт',
          en: 'temperature change',
        },
        unit: {
          mn: 'К',
          en: 'K',
        },
      },
    ],
  },
  {
    id: 'thermodynamics-volume-expansion',
    topicId: 'thermodynamics',
    name: {
      mn: 'Эзэлхүүний дулааны тэлэлт',
      en: 'Volume thermal expansion',
    },
    latex: '\\Delta V = \\beta V_0 \\Delta t',
    variables: [
      {
        symbol: '\\Delta V',
        meaning: {
          mn: 'эзэлхүүний өөрчлөлт',
          en: 'change in volume',
        },
        unit: {
          mn: 'м³',
          en: 'm³',
        },
      },
      {
        symbol: '\\beta',
        meaning: {
          mn: 'эзэлхүүний тэлэлтийн коэффициент (≈ 3α)',
          en: 'coefficient of volume expansion (≈ 3α)',
        },
        unit: {
          mn: 'К⁻¹',
          en: 'K⁻¹',
        },
      },
      {
        symbol: 'V_0',
        meaning: {
          mn: 'анхны эзэлхүүн',
          en: 'original volume',
        },
        unit: {
          mn: 'м³',
          en: 'm³',
        },
      },
      {
        symbol: '\\Delta t',
        meaning: {
          mn: 'температурын өөрчлөлт',
          en: 'temperature change',
        },
        unit: {
          mn: 'К',
          en: 'K',
        },
      },
    ],
  },
  {
    id: 'thermodynamics-dalton',
    topicId: 'thermodynamics',
    name: {
      mn: 'Дальтоны хууль',
      en: "Dalton's law of partial pressures",
    },
    latex: 'p = p_1 + p_2 + \\dots + p_n',
    variables: [
      {
        symbol: 'p',
        meaning: {
          mn: 'хийн хольцын даралт',
          en: 'pressure of the mixture',
        },
        unit: {
          mn: 'Па',
          en: 'Pa',
        },
      },
      {
        symbol: 'p_i',
        meaning: {
          mn: 'хий тус бүрийн парциал даралт',
          en: 'partial pressure of each gas',
        },
        unit: {
          mn: 'Па',
          en: 'Pa',
        },
      },
    ],
  },
  {
    id: 'thermodynamics-heat-conduction',
    topicId: 'thermodynamics',
    name: {
      mn: 'Дулаан дамжуулалт (Фурьегийн хууль)',
      en: "Heat conduction (Fourier's law)",
    },
    latex: '\\frac{Q}{t} = k S \\frac{\\Delta T}{d}',
    variables: [
      {
        symbol: '\\frac{Q}{t}',
        meaning: {
          mn: 'дулааны урсгал',
          en: 'rate of heat flow',
        },
        unit: {
          mn: 'Вт',
          en: 'W',
        },
      },
      {
        symbol: 'k',
        meaning: {
          mn: 'дулаан дамжуулалтын коэффициент',
          en: 'thermal conductivity',
        },
        unit: {
          mn: 'Вт/(м·К)',
          en: 'W/(m·K)',
        },
      },
      {
        symbol: 'S',
        meaning: {
          mn: 'талбай',
          en: 'area',
        },
        unit: {
          mn: 'м²',
          en: 'm²',
        },
      },
      {
        symbol: '\\Delta T',
        meaning: {
          mn: 'температурын ялгавар',
          en: 'temperature difference',
        },
        unit: {
          mn: 'К',
          en: 'K',
        },
      },
      {
        symbol: 'd',
        meaning: {
          mn: 'зузаан',
          en: 'thickness',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
    ],
  },
  {
    id: 'thermodynamics-refrigerator',
    topicId: 'thermodynamics',
    name: {
      mn: 'Хөргөгчийн хөргөлтийн коэффициент',
      en: 'Coefficient of performance of a refrigerator',
    },
    latex: 'K = \\frac{Q_2}{A}',
    variables: [
      {
        symbol: 'K',
        meaning: {
          mn: 'хөргөлтийн коэффициент',
          en: 'coefficient of performance',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
      {
        symbol: 'Q_2',
        meaning: {
          mn: 'хүйтэн биеэс авсан дулаан',
          en: 'heat removed from the cold body',
        },
        unit: {
          mn: 'Ж',
          en: 'J',
        },
      },
      {
        symbol: 'A',
        meaning: {
          mn: 'зарцуулсан ажил',
          en: 'work done',
        },
        unit: {
          mn: 'Ж',
          en: 'J',
        },
      },
    ],
  },
  {
    id: 'thermodynamics-internal-energy-general',
    topicId: 'thermodynamics',
    name: {
      mn: 'Идеал хийн дотоод энерги (ерөнхий)',
      en: 'Internal energy of an ideal gas (general)',
    },
    latex: 'U = \\frac{i}{2} \\nu R T',
    variables: [
      {
        symbol: 'U',
        meaning: {
          mn: 'дотоод энерги',
          en: 'internal energy',
        },
        unit: {
          mn: 'Ж',
          en: 'J',
        },
      },
      {
        symbol: 'i',
        meaning: {
          mn: 'эрх чөлөөний зэрэг (нэг атомт 3, хоёр атомт 5)',
          en: 'degrees of freedom (3 monatomic, 5 diatomic)',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
      {
        symbol: '\\nu',
        meaning: {
          mn: 'бодисын хэмжээ',
          en: 'amount of substance',
        },
        unit: {
          mn: 'моль',
          en: 'mol',
        },
      },
      {
        symbol: 'T',
        meaning: {
          mn: 'абсолют температур',
          en: 'absolute temperature',
        },
        unit: {
          mn: 'К',
          en: 'K',
        },
      },
    ],
  },
  {
    id: 'thermodynamics-adiabatic',
    topicId: 'thermodynamics',
    name: {
      mn: 'Адиабат процесс (Пуассоны тэгшитгэл)',
      en: "Adiabatic process (Poisson's equation)",
    },
    latex: 'p V^{\\gamma} = \\text{const}',
    variables: [
      {
        symbol: 'p',
        meaning: {
          mn: 'даралт',
          en: 'pressure',
        },
        unit: {
          mn: 'Па',
          en: 'Pa',
        },
      },
      {
        symbol: 'V',
        meaning: {
          mn: 'эзэлхүүн',
          en: 'volume',
        },
        unit: {
          mn: 'м³',
          en: 'm³',
        },
      },
      {
        symbol: '\\gamma',
        meaning: {
          mn: 'адиабатын илтгэгч (C_p / C_V)',
          en: 'adiabatic index (C_p / C_V)',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
    ],
  },
  {
    id: 'waves-01',
    topicId: 'waves',
    name: {
      mn: 'Үе ба Давтамж',
      en: 'Period and frequency',
    },
    latex: 'T = \\frac{t}{N} = \\frac{1}{\\nu}, \\quad \\omega = \\frac{2\\pi}{T} = 2\\pi\\nu',
    variables: [
      {
        symbol: 'T',
        meaning: {
          mn: 'үе',
          en: 'period',
        },
        unit: {
          mn: 'с',
          en: 's',
        },
      },
      {
        symbol: '\\nu',
        meaning: {
          mn: 'давтамж',
          en: 'frequency',
        },
        unit: {
          mn: 'Гц',
          en: 'Hz',
        },
      },
      {
        symbol: '\\omega',
        meaning: {
          mn: 'тойрох давтамж',
          en: 'angular frequency',
        },
        unit: {
          mn: 'рад/с',
          en: 'rad/s',
        },
      },
      {
        symbol: 'N',
        meaning: {
          mn: 'хэлбэлзлийн тоо',
          en: 'number of oscillations',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
    ],
  },
  {
    id: 'waves-02',
    topicId: 'waves',
    name: {
      mn: 'Гармоник хэлбэлзлийн тэгшитгэл',
      en: 'Simple Harmonic Motion',
    },
    latex: 'x(t) = A \\cos(\\omega t + \\varphi_0)',
    variables: [
      {
        symbol: 'x',
        meaning: {
          mn: 'шилжилт',
          en: 'displacement',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
      {
        symbol: 'A',
        meaning: {
          mn: 'далайц',
          en: 'amplitude',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
      {
        symbol: '\\omega',
        meaning: {
          mn: 'тойрох давтамж',
          en: 'angular frequency',
        },
        unit: {
          mn: 'рад/с',
          en: 'rad/s',
        },
      },
      {
        symbol: '\\varphi_0',
        meaning: {
          mn: 'анхны фаз',
          en: 'initial phase',
        },
        unit: {
          mn: 'рад',
          en: 'rad',
        },
      },
    ],
  },
  {
    id: 'waves-03',
    topicId: 'waves',
    name: {
      mn: 'Хэлбэлзлийн хамгийн их хурд ба хурдатгал',
      en: 'Maximum speed and acceleration in oscillation',
    },
    latex: 'v_{\\max} = \\omega A, \\quad a_{\\max} = \\omega^2 A',
    variables: [
      {
        symbol: 'v_{\\max}',
        meaning: {
          mn: 'хамгийн их хурд',
          en: 'maximum speed',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
      {
        symbol: 'a_{\\max}',
        meaning: {
          mn: 'хамгийн их хурдатгал',
          en: 'maximum acceleration',
        },
        unit: {
          mn: 'м/с²',
          en: 'm/s²',
        },
      },
      {
        symbol: 'A',
        meaning: {
          mn: 'далайц',
          en: 'amplitude',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
    ],
  },
  {
    id: 'waves-04',
    topicId: 'waves',
    name: {
      mn: 'Математик дүүжингийн үе',
      en: 'Simple Pendulum Period',
    },
    latex: 'T = 2\\pi \\sqrt{\\frac{l}{g}}',
    variables: [
      {
        symbol: 'T',
        meaning: {
          mn: 'үе',
          en: 'period',
        },
        unit: {
          mn: 'с',
          en: 's',
        },
      },
      {
        symbol: 'l',
        meaning: {
          mn: 'утасны урт',
          en: 'length',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
      {
        symbol: 'g',
        meaning: {
          mn: 'чөлөөт уналтын хурдатгал',
          en: 'gravity',
        },
        unit: {
          mn: 'м/с²',
          en: 'm/s²',
        },
      },
    ],
    usage: {
      mn: 'Жижиг хазайлттай дүүжингийн үеийг олно. Үе нь массаас хамаардаггүй.',
      en: 'Use for a pendulum swinging through small angles. The period does not depend on the mass.',
    },
    example: {
      mn: '$l = 2{,}5$ м, $g = 10$ м/с²: $T = 2\\pi\\sqrt{0{,}25} = \\pi \\approx 3{,}14$ с.',
      en: '$l = 2.5$ m, $g = 10$ m/s²: $T = 2\\pi\\sqrt{0.25} = \\pi \\approx 3.14$ s.',
    },
    grades: [10, 11],
  },
  {
    id: 'waves-05',
    topicId: 'waves',
    name: {
      mn: 'Пүршин дүүжингийн үе',
      en: 'Spring-Mass Pendulum Period',
    },
    latex: 'T = 2\\pi \\sqrt{\\frac{m}{k}}',
    variables: [
      {
        symbol: 'T',
        meaning: {
          mn: 'үе',
          en: 'period',
        },
        unit: {
          mn: 'с',
          en: 's',
        },
      },
      {
        symbol: 'm',
        meaning: {
          mn: 'ачааны масс',
          en: 'mass',
        },
        unit: {
          mn: 'кг',
          en: 'kg',
        },
      },
      {
        symbol: 'k',
        meaning: {
          mn: 'пүршний хат',
          en: 'spring constant',
        },
        unit: {
          mn: 'Н/м',
          en: 'N/m',
        },
      },
    ],
    usage: {
      mn: 'Пүршинд өлгөсөн ачааны хэлбэлзлийн үеийг олно.',
      en: 'Use for a mass bouncing on a spring.',
    },
    example: {
      mn: '$m = 0{,}1$ кг, $k = 40$ Н/м: $T = 2\\pi\\sqrt{0{,}0025} = 0{,}1\\pi \\approx 0{,}31$ с.',
      en: '$m = 0.1$ kg, $k = 40$ N/m: $T = 2\\pi\\sqrt{0.0025} = 0.1\\pi \\approx 0.31$ s.',
    },
    grades: [10, 11],
  },
  {
    id: 'waves-06',
    topicId: 'waves',
    name: {
      mn: 'Долгионы урт ба хурд',
      en: 'Wavelength and wave speed',
    },
    latex: '\\lambda = v T = \\frac{v}{\\nu}',
    variables: [
      {
        symbol: '\\lambda',
        meaning: {
          mn: 'долгионы урт',
          en: 'wavelength',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
      {
        symbol: 'v',
        meaning: {
          mn: 'долгионы хурд',
          en: 'wave speed',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
      {
        symbol: '\\nu',
        meaning: {
          mn: 'давтамж',
          en: 'frequency',
        },
        unit: {
          mn: 'Гц',
          en: 'Hz',
        },
      },
    ],
  },
  {
    id: 'waves-07',
    topicId: 'waves',
    name: {
      mn: 'Цуурай ба Ойсон дууны зай',
      en: 'Echo: distance to a reflecting surface',
    },
    latex: 's = \\frac{v t}{2}',
    variables: [
      {
        symbol: 's',
        meaning: {
          mn: 'саад хүртэлх зай',
          en: 'distance to the obstacle',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
      {
        symbol: 'v',
        meaning: {
          mn: 'дууны хурд (агаарт ≈ 340)',
          en: 'speed of sound (≈ 340 in air)',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
      {
        symbol: 't',
        meaning: {
          mn: 'нийт хугацаа',
          en: 'total time (there and back)',
        },
        unit: {
          mn: 'с',
          en: 's',
        },
      },
    ],
  },
  {
    id: 'waves-08',
    topicId: 'waves',
    name: {
      mn: 'Доплерийн эффект (Дууны долгион)',
      en: 'Doppler Effect (Sound)',
    },
    latex: "\\nu' = \\nu \\left(\\frac{v \\pm v_o}{v \\mp v_s}\\right)",
    variables: [
      {
        symbol: "\\nu'",
        meaning: {
          mn: 'бүртгэгдэх давтамж',
          en: 'observed frequency',
        },
        unit: {
          mn: 'Гц',
          en: 'Hz',
        },
      },
      {
        symbol: '\\nu',
        meaning: {
          mn: 'үүсгүүрийн давтамж',
          en: 'source frequency',
        },
        unit: {
          mn: 'Гц',
          en: 'Hz',
        },
      },
      {
        symbol: 'v',
        meaning: {
          mn: 'дууны хурд',
          en: 'speed of sound',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
      {
        symbol: 'v_o',
        meaning: {
          mn: 'ажиглагчийн хурд',
          en: 'observer speed',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
      {
        symbol: 'v_s',
        meaning: {
          mn: 'үүсгүүрийн хурд',
          en: 'source speed',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
    ],
  },
  {
    id: 'waves-decibels',
    topicId: 'waves',
    name: {
      mn: 'Дууны чангын түвшин (децибел)',
      en: 'Sound intensity level (decibels)',
    },
    latex: '\\beta = 10 \\log_{10}\\left(\\frac{I}{I_0}\\right)',
    variables: [
      {
        symbol: '\\beta',
        meaning: {
          mn: 'дууны түвшин',
          en: 'sound level',
        },
        unit: {
          mn: 'дБ',
          en: 'dB',
        },
      },
      {
        symbol: 'I',
        meaning: {
          mn: 'дууны эрчим',
          en: 'sound intensity',
        },
        unit: {
          mn: 'Вт/м²',
          en: 'W/m²',
        },
      },
      {
        symbol: 'I_0',
        meaning: {
          mn: 'сонсголын босго эрчим (10⁻¹² Вт/м²)',
          en: 'threshold of hearing (10⁻¹² W/m²)',
        },
        unit: {
          mn: 'Вт/м²',
          en: 'W/m²',
        },
      },
    ],
  },
  {
    id: 'waves-shm-velocity',
    topicId: 'waves',
    name: {
      mn: 'Гармоник хэлбэлзлийн хурд ба хурдатгал',
      en: 'Velocity and acceleration in SHM',
    },
    latex: 'v = -A \\omega \\sin(\\omega t + \\varphi_0), \\quad a = -\\omega^2 x',
    variables: [
      {
        symbol: 'v',
        meaning: {
          mn: 'хурд',
          en: 'velocity',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
      {
        symbol: 'a',
        meaning: {
          mn: 'хурдатгал',
          en: 'acceleration',
        },
        unit: {
          mn: 'м/с²',
          en: 'm/s²',
        },
      },
      {
        symbol: 'A',
        meaning: {
          mn: 'далайц',
          en: 'amplitude',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
      {
        symbol: '\\omega',
        meaning: {
          mn: 'тойрох давтамж',
          en: 'angular frequency',
        },
        unit: {
          mn: 'рад/с',
          en: 'rad/s',
        },
      },
      {
        symbol: 'x',
        meaning: {
          mn: 'шилжилт',
          en: 'displacement',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
    ],
  },
  {
    id: 'waves-oscillator-energy',
    topicId: 'waves',
    name: {
      mn: 'Хэлбэлзлийн бүтэн энерги',
      en: 'Total energy of an oscillator',
    },
    latex: 'E = \\frac{k A^2}{2} = \\frac{m v_{\\max}^2}{2}',
    variables: [
      {
        symbol: 'E',
        meaning: {
          mn: 'бүтэн энерги',
          en: 'total energy',
        },
        unit: {
          mn: 'Ж',
          en: 'J',
        },
      },
      {
        symbol: 'k',
        meaning: {
          mn: 'пүршний хатуулаг',
          en: 'spring constant',
        },
        unit: {
          mn: 'Н/м',
          en: 'N/m',
        },
      },
      {
        symbol: 'A',
        meaning: {
          mn: 'далайц',
          en: 'amplitude',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
      {
        symbol: 'v_{\\max}',
        meaning: {
          mn: 'хамгийн их хурд',
          en: 'maximum speed',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
    ],
  },
  {
    id: 'waves-wave-equation',
    topicId: 'waves',
    name: {
      mn: 'Гүйх долгионы тэгшитгэл',
      en: 'Travelling wave equation',
    },
    latex: 'y(x, t) = A \\cos(\\omega t - k x)',
    variables: [
      {
        symbol: 'y',
        meaning: {
          mn: 'орчны бөөмийн шилжилт',
          en: 'displacement of the medium',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
      {
        symbol: 'A',
        meaning: {
          mn: 'далайц',
          en: 'amplitude',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
      {
        symbol: '\\omega',
        meaning: {
          mn: 'тойрох давтамж',
          en: 'angular frequency',
        },
        unit: {
          mn: 'рад/с',
          en: 'rad/s',
        },
      },
      {
        symbol: 'k',
        meaning: {
          mn: 'долгионы тоо',
          en: 'wave number',
        },
        unit: {
          mn: 'рад/м',
          en: 'rad/m',
        },
      },
      {
        symbol: 'x',
        meaning: {
          mn: 'координат',
          en: 'position',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
    ],
  },
  {
    id: 'waves-wave-number',
    topicId: 'waves',
    name: {
      mn: 'Долгионы тоо',
      en: 'Wave number',
    },
    latex: 'k = \\frac{2 \\pi}{\\lambda}',
    variables: [
      {
        symbol: 'k',
        meaning: {
          mn: 'долгионы тоо',
          en: 'wave number',
        },
        unit: {
          mn: 'рад/м',
          en: 'rad/m',
        },
      },
      {
        symbol: '\\lambda',
        meaning: {
          mn: 'долгионы урт',
          en: 'wavelength',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
    ],
  },
  {
    id: 'waves-string-wave-speed',
    topicId: 'waves',
    name: {
      mn: 'Татсан утсан дахь долгионы хурд',
      en: 'Wave speed on a stretched string',
    },
    latex: 'v = \\sqrt{\\frac{F}{\\mu}}',
    variables: [
      {
        symbol: 'v',
        meaning: {
          mn: 'долгионы хурд',
          en: 'wave speed',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
      {
        symbol: 'F',
        meaning: {
          mn: 'утасны татах хүч',
          en: 'tension in the string',
        },
        unit: {
          mn: 'Н',
          en: 'N',
        },
      },
      {
        symbol: '\\mu',
        meaning: {
          mn: 'нэгж уртын масс',
          en: 'mass per unit length',
        },
        unit: {
          mn: 'кг/м',
          en: 'kg/m',
        },
      },
    ],
  },
  {
    id: 'waves-standing-wave',
    topicId: 'waves',
    name: {
      mn: 'Хоёр үзүүр бэхэлсэн утасны зогсонги долгион',
      en: 'Standing waves on a string fixed at both ends',
    },
    latex: '\\lambda_n = \\frac{2 L}{n}, \\quad \\nu_n = \\frac{n v}{2 L}',
    variables: [
      {
        symbol: '\\lambda_n',
        meaning: {
          mn: 'n-р гармоникийн долгионы урт',
          en: 'wavelength of the n-th harmonic',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
      {
        symbol: '\\nu_n',
        meaning: {
          mn: 'n-р гармоникийн давтамж',
          en: 'frequency of the n-th harmonic',
        },
        unit: {
          mn: 'Гц',
          en: 'Hz',
        },
      },
      {
        symbol: 'L',
        meaning: {
          mn: 'утасны урт',
          en: 'length of the string',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
      {
        symbol: 'n',
        meaning: {
          mn: 'гармоникийн дугаар (1, 2, 3…)',
          en: 'harmonic number (1, 2, 3…)',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
      {
        symbol: 'v',
        meaning: {
          mn: 'долгионы хурд',
          en: 'wave speed',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
    ],
  },
  {
    id: 'waves-sound-speed-temperature',
    topicId: 'waves',
    name: {
      mn: 'Агаар дахь дууны хурд ба температур',
      en: 'Speed of sound in air and temperature',
    },
    latex: 'v \\approx 331 + 0{,}6\\, t',
    latexEn: 'v \\approx 331 + 0.6\\, t',
    variables: [
      {
        symbol: 'v',
        meaning: {
          mn: 'дууны хурд',
          en: 'speed of sound',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
      {
        symbol: 't',
        meaning: {
          mn: 'агаарын температур',
          en: 'air temperature',
        },
        unit: {
          mn: '°С',
          en: '°C',
        },
      },
    ],
  },
  {
    id: 'waves-sound-intensity',
    topicId: 'waves',
    name: {
      mn: 'Дууны эрчим',
      en: 'Sound intensity',
    },
    latex: 'I = \\frac{P}{S} = \\frac{P}{4 \\pi r^2}',
    variables: [
      {
        symbol: 'I',
        meaning: {
          mn: 'дууны эрчим',
          en: 'sound intensity',
        },
        unit: {
          mn: 'Вт/м²',
          en: 'W/m²',
        },
      },
      {
        symbol: 'P',
        meaning: {
          mn: 'үүсгүүрийн чадал',
          en: 'power of the source',
        },
        unit: {
          mn: 'Вт',
          en: 'W',
        },
      },
      {
        symbol: 'r',
        meaning: {
          mn: 'үүсгүүр хүртэлх зай',
          en: 'distance from the source',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
    ],
  },
  {
    id: 'waves-beats',
    topicId: 'waves',
    name: {
      mn: 'Цохилт',
      en: 'Beat frequency',
    },
    latex: '\\nu_b = |\\nu_1 - \\nu_2|',
    variables: [
      {
        symbol: '\\nu_b',
        meaning: {
          mn: 'цохилтын давтамж',
          en: 'beat frequency',
        },
        unit: {
          mn: 'Гц',
          en: 'Hz',
        },
      },
      {
        symbol: '\\nu_1, \\nu_2',
        meaning: {
          mn: 'хоёр дууны давтамж',
          en: 'frequencies of the two sounds',
        },
        unit: {
          mn: 'Гц',
          en: 'Hz',
        },
      },
    ],
  },
  {
    id: 'waves-physical-pendulum',
    topicId: 'waves',
    name: {
      mn: 'Физик дүүжингийн үе',
      en: 'Period of a physical pendulum',
    },
    latex: 'T = 2 \\pi \\sqrt{\\frac{I}{m g d}}',
    variables: [
      {
        symbol: 'T',
        meaning: {
          mn: 'үе',
          en: 'period',
        },
        unit: {
          mn: 'с',
          en: 's',
        },
      },
      {
        symbol: 'I',
        meaning: {
          mn: 'эргэлтийн тэнхлэгийн хувьд инерцийн момент',
          en: 'moment of inertia about the pivot',
        },
        unit: {
          mn: 'кг·м²',
          en: 'kg·m²',
        },
      },
      {
        symbol: 'm',
        meaning: {
          mn: 'масс',
          en: 'mass',
        },
        unit: {
          mn: 'кг',
          en: 'kg',
        },
      },
      {
        symbol: 'd',
        meaning: {
          mn: 'тэнхлэгээс массын төв хүртэлх зай',
          en: 'distance from pivot to centre of mass',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
    ],
  },
  {
    id: 'electromagnetism-01',
    topicId: 'electromagnetism',
    name: {
      mn: 'Кулоны хууль',
      en: "Coulomb's Law",
    },
    latex: 'F = k \\frac{|q_1 q_2|}{r^2}',
    variables: [
      {
        symbol: 'F',
        meaning: {
          mn: 'харилцан үйлчлэлийн хүч',
          en: 'electric force',
        },
        unit: {
          mn: 'Н',
          en: 'N',
        },
      },
      {
        symbol: 'k',
        meaning: {
          mn: 'Кулоны тогтмол (8,99 × 10⁹)',
          en: 'Coulomb constant (8.99 × 10⁹)',
        },
        unit: {
          mn: 'Н·м²/Кл²',
          en: 'N·m²/C²',
        },
      },
      {
        symbol: 'q_1, q_2',
        meaning: {
          mn: 'цэнэгүүд',
          en: 'charges',
        },
        unit: {
          mn: 'Кл',
          en: 'C',
        },
      },
      {
        symbol: 'r',
        meaning: {
          mn: 'зай',
          en: 'distance',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
    ],
  },
  {
    id: 'electromagnetism-02',
    topicId: 'electromagnetism',
    name: {
      mn: 'Цахилгаан орны хүчлэг',
      en: 'Electric field strength',
    },
    latex: 'E = \\frac{F}{q} = k \\frac{|q|}{r^2}',
    variables: [
      {
        symbol: 'E',
        meaning: {
          mn: 'хүчлэг',
          en: 'electric field',
        },
        unit: {
          mn: 'Н/Кл эсвэл В/м',
          en: 'N/C or V/m',
        },
      },
      {
        symbol: 'F',
        meaning: {
          mn: 'хүч',
          en: 'force',
        },
        unit: {
          mn: 'Н',
          en: 'N',
        },
      },
      {
        symbol: 'q',
        meaning: {
          mn: 'цэнэг',
          en: 'test charge',
        },
        unit: {
          mn: 'Кл',
          en: 'C',
        },
      },
    ],
  },
  {
    id: 'electromagnetism-03',
    topicId: 'electromagnetism',
    name: {
      mn: 'Хүчдэл ба Потенциалын ялгавар',
      en: 'Voltage and potential difference',
    },
    latex: 'U = \\frac{A}{q} = E d',
    variables: [
      {
        symbol: 'U',
        meaning: {
          mn: 'хүчдэл',
          en: 'voltage',
        },
        unit: {
          mn: 'В',
          en: 'V',
        },
      },
      {
        symbol: 'A',
        meaning: {
          mn: 'цахилгаан орны ажил',
          en: 'work done by the electric field',
        },
        unit: {
          mn: 'Ж',
          en: 'J',
        },
      },
      {
        symbol: 'q',
        meaning: {
          mn: 'цэнэг',
          en: 'charge',
        },
        unit: {
          mn: 'Кл',
          en: 'C',
        },
      },
      {
        symbol: 'd',
        meaning: {
          mn: 'зай',
          en: 'distance',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
    ],
  },
  {
    id: 'electromagnetism-04',
    topicId: 'electromagnetism',
    name: {
      mn: 'Цахилгаан багтаамж ба Конденсаторын энерги',
      en: 'Capacitance and energy of a capacitor',
    },
    latex:
      'C = \\frac{q}{U} = \\frac{\\varepsilon \\varepsilon_0 S}{d}, \\quad W = \\frac{C U^2}{2}',
    variables: [
      {
        symbol: 'C',
        meaning: {
          mn: 'багтаамж',
          en: 'capacitance',
        },
        unit: {
          mn: 'Ф',
          en: 'F',
        },
      },
      {
        symbol: 'q',
        meaning: {
          mn: 'цэнэг',
          en: 'charge',
        },
        unit: {
          mn: 'Кл',
          en: 'C',
        },
      },
      {
        symbol: 'U',
        meaning: {
          mn: 'хүчдэл',
          en: 'voltage',
        },
        unit: {
          mn: 'В',
          en: 'V',
        },
      },
      {
        symbol: 'W',
        meaning: {
          mn: 'энерги',
          en: 'energy',
        },
        unit: {
          mn: 'Ж',
          en: 'J',
        },
      },
    ],
  },
  {
    id: 'electromagnetism-05',
    topicId: 'electromagnetism',
    name: {
      mn: 'Гүйдлийн хүч ба Омын хууль',
      en: "Current and Ohm's law",
    },
    latex: 'I = \\frac{q}{t}, \\quad I = \\frac{U}{R}, \\quad I = \\frac{\\mathcal{E}}{R + r}',
    variables: [
      {
        symbol: 'I',
        meaning: {
          mn: 'гүйдлийн хүч',
          en: 'current',
        },
        unit: {
          mn: 'А',
          en: 'A',
        },
      },
      {
        symbol: 'U',
        meaning: {
          mn: 'хүчдэл',
          en: 'voltage',
        },
        unit: {
          mn: 'В',
          en: 'V',
        },
      },
      {
        symbol: 'R',
        meaning: {
          mn: 'гадаад эсэргүүцэл',
          en: 'resistance',
        },
        unit: {
          mn: 'Ом',
          en: 'Ω',
        },
      },
      {
        symbol: '\\mathcal{E}',
        meaning: {
          mn: 'ЦХХ',
          en: 'emf of the source',
        },
        unit: {
          mn: 'В',
          en: 'V',
        },
      },
      {
        symbol: 'r',
        meaning: {
          mn: 'дотоод эсэргүүцэл',
          en: 'internal resistance',
        },
        unit: {
          mn: 'Ом',
          en: 'Ω',
        },
      },
    ],
  },
  {
    id: 'electromagnetism-06',
    topicId: 'electromagnetism',
    name: {
      mn: 'Дамжуулагчийн эсэргүүцэл',
      en: 'Electrical Resistance',
    },
    latex: 'R = \\rho \\frac{l}{S}',
    variables: [
      {
        symbol: 'R',
        meaning: {
          mn: 'эсэргүүцэл',
          en: 'resistance',
        },
        unit: {
          mn: 'Ом',
          en: 'Ω',
        },
      },
      {
        symbol: '\\rho',
        meaning: {
          mn: 'хувийн эсэргүүцэл',
          en: 'resistivity',
        },
        unit: {
          mn: 'Ом·м',
          en: 'Ω·m',
        },
      },
      {
        symbol: 'l',
        meaning: {
          mn: 'урт',
          en: 'length',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
      {
        symbol: 'S',
        meaning: {
          mn: 'хөндлөн огтлолын талбай',
          en: 'area',
        },
        unit: {
          mn: 'м²',
          en: 'm²',
        },
      },
    ],
    usage: {
      mn: 'Утасны материал, урт, зузаанаас эсэргүүцлийг олно.',
      en: "Use to find a wire's resistance from its material, length and thickness.",
    },
    example: {
      mn: '100 м урт, 1 мм² ($10^{-6}$ м²) огтлолтой зэс утас ($\\rho = 1{,}7 \\cdot 10^{-8}$): $R = 1{,}7 \\cdot 10^{-8} \\cdot 100 / 10^{-6} = 1{,}7$ Ом.',
      en: 'A 100 m copper wire ($\\rho = 1.7 \\times 10^{-8}$) with 1 mm² ($10^{-6}$ m²) cross-section: $R = 1.7 \\times 10^{-8} \\cdot 100 / 10^{-6} = 1.7$ Ω.',
    },
    grades: [9, 11],
  },
  {
    id: 'electromagnetism-07',
    topicId: 'electromagnetism',
    name: {
      mn: 'Жоуль-Ленцийн хууль ба Гүйдлийн чадал',
      en: 'Joule–Lenz law and electric power',
    },
    latex: 'Q = I^2 R t = U I t = \\frac{U^2}{R}t, \\quad P = I U = I^2 R',
    variables: [
      {
        symbol: 'Q',
        meaning: {
          mn: 'ялгарах дулаан',
          en: 'heat energy',
        },
        unit: {
          mn: 'Ж',
          en: 'J',
        },
      },
      {
        symbol: 'P',
        meaning: {
          mn: 'чадал',
          en: 'power',
        },
        unit: {
          mn: 'Вт',
          en: 'W',
        },
      },
      {
        symbol: 'I',
        meaning: {
          mn: 'гүйдэл',
          en: 'current',
        },
        unit: {
          mn: 'А',
          en: 'A',
        },
      },
      {
        symbol: 'U',
        meaning: {
          mn: 'хүчдэл',
          en: 'voltage',
        },
        unit: {
          mn: 'В',
          en: 'V',
        },
      },
      {
        symbol: 'R',
        meaning: {
          mn: 'эсэргүүцэл',
          en: 'resistance',
        },
        unit: {
          mn: 'Ом',
          en: 'Ω',
        },
      },
    ],
  },
  {
    id: 'electromagnetism-08',
    topicId: 'electromagnetism',
    name: {
      mn: 'Ампер ба Лоренцын хүч',
      en: 'Ampère and Lorentz forces',
    },
    latex: 'F_A = B I l \\sin\\alpha, \\quad F_L = q v B \\sin\\alpha',
    variables: [
      {
        symbol: 'F_A',
        meaning: {
          mn: 'Амперийн хүч',
          en: 'magnetic force',
        },
        unit: {
          mn: 'Н',
          en: 'N',
        },
      },
      {
        symbol: 'F_L',
        meaning: {
          mn: 'Лоренцын хүч',
          en: 'Lorentz force',
        },
        unit: {
          mn: 'Н',
          en: 'N',
        },
      },
      {
        symbol: 'B',
        meaning: {
          mn: 'соронзон индукц',
          en: 'magnetic flux density',
        },
        unit: {
          mn: 'Тл',
          en: 'T',
        },
      },
      {
        symbol: 'I',
        meaning: {
          mn: 'гүйдэл',
          en: 'current',
        },
        unit: {
          mn: 'А',
          en: 'A',
        },
      },
      {
        symbol: 'v',
        meaning: {
          mn: 'хурд',
          en: 'speed of the charge',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
    ],
  },
  {
    id: 'electromagnetism-09',
    topicId: 'electromagnetism',
    name: {
      mn: 'Соронзон урсгал ба Фарадейн индукцийн хууль',
      en: "Magnetic flux and Faraday's law of induction",
    },
    latex: '\\Phi = B S \\cos\\alpha, \\quad \\mathcal{E}_i = -\\frac{\\Delta \\Phi}{\\Delta t}',
    variables: [
      {
        symbol: '\\Phi',
        meaning: {
          mn: 'соронзон урсгал',
          en: 'magnetic flux',
        },
        unit: {
          mn: 'Вб',
          en: 'Wb',
        },
      },
      {
        symbol: '\\mathcal{E}_i',
        meaning: {
          mn: 'индукцийн ЦХХ',
          en: 'induced EMF',
        },
        unit: {
          mn: 'В',
          en: 'V',
        },
      },
      {
        symbol: 'B',
        meaning: {
          mn: 'соронзон индукц',
          en: 'magnetic induction',
        },
        unit: {
          mn: 'Тл',
          en: 'T',
        },
      },
      {
        symbol: 'S',
        meaning: {
          mn: 'талбай',
          en: 'area',
        },
        unit: {
          mn: 'м²',
          en: 'm²',
        },
      },
    ],
  },
  {
    id: 'electromagnetism-10',
    topicId: 'electromagnetism',
    name: {
      mn: 'Томсоны томьёо ба Хувьсах гүйдлийн бүрэн эсэргүүцэл',
      en: "Thomson's formula and AC impedance",
    },
    latex: 'T = 2\\pi\\sqrt{L C}, \\quad Z = \\sqrt{R^2 + (X_L - X_C)^2}',
    variables: [
      {
        symbol: 'L',
        meaning: {
          mn: 'индукцлэл',
          en: 'inductance',
        },
        unit: {
          mn: 'Гн',
          en: 'H',
        },
      },
      {
        symbol: 'C',
        meaning: {
          mn: 'багтаамж',
          en: 'capacitance',
        },
        unit: {
          mn: 'Ф',
          en: 'F',
        },
      },
      {
        symbol: 'Z',
        meaning: {
          mn: 'бүрэн эсэргүүцэл',
          en: 'impedance (total resistance)',
        },
        unit: {
          mn: 'Ом',
          en: 'Ω',
        },
      },
      {
        symbol: 'X_L',
        meaning: {
          mn: 'индукцийн эсэргүүцэл',
          en: 'inductive reactance',
        },
        unit: {
          mn: 'Ом',
          en: 'Ω',
        },
      },
      {
        symbol: 'X_C',
        meaning: {
          mn: 'багтаамжийн эсэргүүцэл',
          en: 'capacitive reactance',
        },
        unit: {
          mn: 'Ом',
          en: 'Ω',
        },
      },
    ],
  },
  {
    id: 'electromagnetism-11',
    topicId: 'electromagnetism',
    name: {
      mn: 'Максвеллийн тэгшитгэлүүд (Дифференциал хэлбэр)',
      en: "Maxwell's Equations (Differential Form)",
    },
    latex:
      '\\nabla \\cdot \\vec{E} = \\frac{\\rho}{\\varepsilon_0}, \\quad \\nabla \\cdot \\vec{B} = 0, \\quad \\nabla \\times \\vec{E} = -\\frac{\\partial \\vec{B}}{\\partial t}, \\quad \\nabla \\times \\vec{B} = \\mu_0\\vec{J} + \\mu_0\\varepsilon_0\\frac{\\partial \\vec{E}}{\\partial t}',
    variables: [
      {
        symbol: 'E',
        meaning: {
          mn: 'цахилгаан орон',
          en: 'electric field',
        },
        unit: {
          mn: 'В/м',
          en: 'V/m',
        },
      },
      {
        symbol: 'B',
        meaning: {
          mn: 'соронзон орон',
          en: 'magnetic field',
        },
        unit: {
          mn: 'Тл',
          en: 'T',
        },
      },
      {
        symbol: '\\rho',
        meaning: {
          mn: 'цэнэгийн нягт',
          en: 'charge density',
        },
        unit: {
          mn: 'Кл/м³',
          en: 'C/m³',
        },
      },
      {
        symbol: 'J',
        meaning: {
          mn: 'гүйдлийн нягт',
          en: 'current density',
        },
        unit: {
          mn: 'А/м²',
          en: 'A/m²',
        },
      },
    ],
  },
  {
    id: 'electromagnetism-charge-quantisation',
    topicId: 'electromagnetism',
    name: {
      mn: 'Цэнэгийн дискрет чанар',
      en: 'Quantisation of charge',
    },
    latex: 'q = N e',
    variables: [
      {
        symbol: 'q',
        meaning: {
          mn: 'цэнэг',
          en: 'charge',
        },
        unit: {
          mn: 'Кл',
          en: 'C',
        },
      },
      {
        symbol: 'N',
        meaning: {
          mn: 'электроны тоо',
          en: 'number of electrons',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
      {
        symbol: 'e',
        meaning: {
          mn: 'эгэл цэнэг (1,6·10⁻¹⁹ Кл)',
          en: 'elementary charge (1.6×10⁻¹⁹ C)',
        },
        unit: {
          mn: 'Кл',
          en: 'C',
        },
      },
    ],
  },
  {
    id: 'electromagnetism-charge-conservation',
    topicId: 'electromagnetism',
    name: {
      mn: 'Цэнэг хадгалагдах хууль',
      en: 'Conservation of charge',
    },
    latex: 'q_1 + q_2 + \\dots + q_n = \\text{const}',
    variables: [
      {
        symbol: 'q_i',
        meaning: {
          mn: 'битүү систем дэх цэнэгүүд',
          en: 'charges in a closed system',
        },
        unit: {
          mn: 'Кл',
          en: 'C',
        },
      },
    ],
  },
  {
    id: 'electromagnetism-coulomb-medium',
    topicId: 'electromagnetism',
    name: {
      mn: 'Орчин дахь Кулоны хууль',
      en: "Coulomb's law in a medium",
    },
    latex: 'F = \\frac{1}{4 \\pi \\varepsilon_0 \\varepsilon} \\frac{|q_1 q_2|}{r^2}',
    variables: [
      {
        symbol: 'F',
        meaning: {
          mn: 'хүч',
          en: 'force',
        },
        unit: {
          mn: 'Н',
          en: 'N',
        },
      },
      {
        symbol: '\\varepsilon_0',
        meaning: {
          mn: 'цахилгаан тогтмол (8,85·10⁻¹² Ф/м)',
          en: 'electric constant (8.85×10⁻¹² F/m)',
        },
        unit: {
          mn: 'Ф/м',
          en: 'F/m',
        },
      },
      {
        symbol: '\\varepsilon',
        meaning: {
          mn: 'орчны диэлектрик нэвтрүүлэх чанар',
          en: 'relative permittivity of the medium',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
      {
        symbol: 'q_1, q_2',
        meaning: {
          mn: 'цэнэгүүд',
          en: 'charges',
        },
        unit: {
          mn: 'Кл',
          en: 'C',
        },
      },
      {
        symbol: 'r',
        meaning: {
          mn: 'зай',
          en: 'distance',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
    ],
  },
  {
    id: 'electromagnetism-point-potential',
    topicId: 'electromagnetism',
    name: {
      mn: 'Цэгэн цэнэгийн орны потенциал',
      en: 'Potential of a point charge',
    },
    latex: '\\varphi = k \\frac{q}{r}',
    variables: [
      {
        symbol: '\\varphi',
        meaning: {
          mn: 'потенциал',
          en: 'potential',
        },
        unit: {
          mn: 'В',
          en: 'V',
        },
      },
      {
        symbol: 'k',
        meaning: {
          mn: 'Кулоны тогтмол',
          en: 'Coulomb constant',
        },
        unit: {
          mn: 'Н·м²/Кл²',
          en: 'N·m²/C²',
        },
      },
      {
        symbol: 'q',
        meaning: {
          mn: 'цэнэг',
          en: 'charge',
        },
        unit: {
          mn: 'Кл',
          en: 'C',
        },
      },
      {
        symbol: 'r',
        meaning: {
          mn: 'зай',
          en: 'distance',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
    ],
  },
  {
    id: 'electromagnetism-charges-energy',
    topicId: 'electromagnetism',
    name: {
      mn: 'Хоёр цэнэгийн харилцан үйлчлэлийн энерги',
      en: 'Potential energy of two charges',
    },
    latex: 'W = k \\frac{q_1 q_2}{r}',
    variables: [
      {
        symbol: 'W',
        meaning: {
          mn: 'потенциал энерги',
          en: 'potential energy',
        },
        unit: {
          mn: 'Ж',
          en: 'J',
        },
      },
      {
        symbol: 'q_1, q_2',
        meaning: {
          mn: 'цэнэгүүд',
          en: 'charges',
        },
        unit: {
          mn: 'Кл',
          en: 'C',
        },
      },
      {
        symbol: 'r',
        meaning: {
          mn: 'зай',
          en: 'distance',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
    ],
  },
  {
    id: 'electromagnetism-field-work',
    topicId: 'electromagnetism',
    name: {
      mn: 'Цахилгаан орны ажил',
      en: 'Work done by an electric field',
    },
    latex: 'A = q U = q (\\varphi_1 - \\varphi_2)',
    variables: [
      {
        symbol: 'A',
        meaning: {
          mn: 'ажил',
          en: 'work',
        },
        unit: {
          mn: 'Ж',
          en: 'J',
        },
      },
      {
        symbol: 'q',
        meaning: {
          mn: 'цэнэг',
          en: 'charge',
        },
        unit: {
          mn: 'Кл',
          en: 'C',
        },
      },
      {
        symbol: 'U',
        meaning: {
          mn: 'хүчдэл',
          en: 'voltage',
        },
        unit: {
          mn: 'В',
          en: 'V',
        },
      },
      {
        symbol: '\\varphi_1, \\varphi_2',
        meaning: {
          mn: 'эхний ба эцсийн цэгийн потенциал',
          en: 'potentials at start and end',
        },
        unit: {
          mn: 'В',
          en: 'V',
        },
      },
    ],
  },
  {
    id: 'electromagnetism-resistors-series',
    topicId: 'electromagnetism',
    name: {
      mn: 'Дамжуулагчийн цуваа холболт',
      en: 'Resistors in series',
    },
    latex: 'R = R_1 + R_2 + \\dots + R_n',
    variables: [
      {
        symbol: 'R',
        meaning: {
          mn: 'нийт эсэргүүцэл',
          en: 'total resistance',
        },
        unit: {
          mn: 'Ом',
          en: 'Ω',
        },
      },
      {
        symbol: 'R_i',
        meaning: {
          mn: 'дамжуулагч тус бүрийн эсэргүүцэл',
          en: 'resistance of each resistor',
        },
        unit: {
          mn: 'Ом',
          en: 'Ω',
        },
      },
    ],
  },
  {
    id: 'electromagnetism-resistors-parallel',
    topicId: 'electromagnetism',
    name: {
      mn: 'Дамжуулагчийн зэрэгцээ холболт',
      en: 'Resistors in parallel',
    },
    latex: '\\frac{1}{R} = \\frac{1}{R_1} + \\frac{1}{R_2} + \\dots + \\frac{1}{R_n}',
    variables: [
      {
        symbol: 'R',
        meaning: {
          mn: 'нийт эсэргүүцэл',
          en: 'total resistance',
        },
        unit: {
          mn: 'Ом',
          en: 'Ω',
        },
      },
      {
        symbol: 'R_i',
        meaning: {
          mn: 'салаа тус бүрийн эсэргүүцэл',
          en: 'resistance of each branch',
        },
        unit: {
          mn: 'Ом',
          en: 'Ω',
        },
      },
    ],
  },
  {
    id: 'electromagnetism-capacitors',
    topicId: 'electromagnetism',
    name: {
      mn: 'Конденсаторын цуваа ба зэрэгцээ холболт',
      en: 'Capacitors in series and in parallel',
    },
    latex: '\\frac{1}{C} = \\frac{1}{C_1} + \\frac{1}{C_2}, \\quad C = C_1 + C_2',
    variables: [
      {
        symbol: 'C',
        meaning: {
          mn: 'нийт багтаамж (эхнийх цуваа, хоёр дахь нь зэрэгцээ)',
          en: 'total capacitance (first series, second parallel)',
        },
        unit: {
          mn: 'Ф',
          en: 'F',
        },
      },
      {
        symbol: 'C_1, C_2',
        meaning: {
          mn: 'конденсатор тус бүрийн багтаамж',
          en: 'capacitance of each capacitor',
        },
        unit: {
          mn: 'Ф',
          en: 'F',
        },
      },
    ],
  },
  {
    id: 'electromagnetism-resistance-temperature',
    topicId: 'electromagnetism',
    name: {
      mn: 'Эсэргүүцэл температураас хамаарах нь',
      en: 'Temperature dependence of resistance',
    },
    latex: 'R = R_0 (1 + \\alpha \\Delta t)',
    variables: [
      {
        symbol: 'R',
        meaning: {
          mn: 'халсан үеийн эсэргүүцэл',
          en: 'resistance when heated',
        },
        unit: {
          mn: 'Ом',
          en: 'Ω',
        },
      },
      {
        symbol: 'R_0',
        meaning: {
          mn: 'анхны эсэргүүцэл',
          en: 'initial resistance',
        },
        unit: {
          mn: 'Ом',
          en: 'Ω',
        },
      },
      {
        symbol: '\\alpha',
        meaning: {
          mn: 'эсэргүүцлийн температурын коэффициент',
          en: 'temperature coefficient of resistance',
        },
        unit: {
          mn: 'К⁻¹',
          en: 'K⁻¹',
        },
      },
      {
        symbol: '\\Delta t',
        meaning: {
          mn: 'температурын өөрчлөлт',
          en: 'temperature change',
        },
        unit: {
          mn: 'К',
          en: 'K',
        },
      },
    ],
  },
  {
    id: 'electromagnetism-current-density',
    topicId: 'electromagnetism',
    name: {
      mn: 'Гүйдлийн нягт',
      en: 'Current density',
    },
    latex: 'j = \\frac{I}{S} = n e v',
    variables: [
      {
        symbol: 'j',
        meaning: {
          mn: 'гүйдлийн нягт',
          en: 'current density',
        },
        unit: {
          mn: 'А/м²',
          en: 'A/m²',
        },
      },
      {
        symbol: 'I',
        meaning: {
          mn: 'гүйдлийн хүч',
          en: 'current',
        },
        unit: {
          mn: 'А',
          en: 'A',
        },
      },
      {
        symbol: 'S',
        meaning: {
          mn: 'хөндлөн огтлолын талбай',
          en: 'cross-sectional area',
        },
        unit: {
          mn: 'м²',
          en: 'm²',
        },
      },
      {
        symbol: 'n',
        meaning: {
          mn: 'чөлөөт электроны концентраци',
          en: 'free-electron density',
        },
        unit: {
          mn: 'м⁻³',
          en: 'm⁻³',
        },
      },
      {
        symbol: 'v',
        meaning: {
          mn: 'электроны дундаж хурд',
          en: 'drift speed',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
    ],
  },
  {
    id: 'electromagnetism-kirchhoff',
    topicId: 'electromagnetism',
    name: {
      mn: 'Кирхгофын дүрмүүд',
      en: "Kirchhoff's rules",
    },
    latex: '\\sum I_k = 0, \\quad \\sum \\mathcal{E}_k = \\sum I_k R_k',
    variables: [
      {
        symbol: 'I_k',
        meaning: {
          mn: 'зангилаанд орох ба гарах гүйдлүүд',
          en: 'currents into and out of a junction',
        },
        unit: {
          mn: 'А',
          en: 'A',
        },
      },
      {
        symbol: '\\mathcal{E}_k',
        meaning: {
          mn: 'хүрээн дэх ЦХХ-ууд',
          en: 'emfs around a loop',
        },
        unit: {
          mn: 'В',
          en: 'V',
        },
      },
      {
        symbol: 'R_k',
        meaning: {
          mn: 'хүрээн дэх эсэргүүцлүүд',
          en: 'resistances around a loop',
        },
        unit: {
          mn: 'Ом',
          en: 'Ω',
        },
      },
    ],
  },
  {
    id: 'electromagnetism-electrolysis',
    topicId: 'electromagnetism',
    name: {
      mn: 'Фарадейн электролизын хууль',
      en: "Faraday's law of electrolysis",
    },
    latex: 'm = k I t = \\frac{M}{F z} I t',
    variables: [
      {
        symbol: 'm',
        meaning: {
          mn: 'ялгарсан бодисын масс',
          en: 'mass deposited',
        },
        unit: {
          mn: 'кг',
          en: 'kg',
        },
      },
      {
        symbol: 'k',
        meaning: {
          mn: 'электрохимийн эквивалент',
          en: 'electrochemical equivalent',
        },
        unit: {
          mn: 'кг/Кл',
          en: 'kg/C',
        },
      },
      {
        symbol: 'I',
        meaning: {
          mn: 'гүйдлийн хүч',
          en: 'current',
        },
        unit: {
          mn: 'А',
          en: 'A',
        },
      },
      {
        symbol: 't',
        meaning: {
          mn: 'хугацаа',
          en: 'time',
        },
        unit: {
          mn: 'с',
          en: 's',
        },
      },
      {
        symbol: 'M',
        meaning: {
          mn: 'молийн масс',
          en: 'molar mass',
        },
        unit: {
          mn: 'кг/моль',
          en: 'kg/mol',
        },
      },
      {
        symbol: 'F',
        meaning: {
          mn: 'Фарадейн тогтмол (96 485 Кл/моль)',
          en: 'Faraday constant (96 485 C/mol)',
        },
        unit: {
          mn: 'Кл/моль',
          en: 'C/mol',
        },
      },
      {
        symbol: 'z',
        meaning: {
          mn: 'ионы валент',
          en: 'valence of the ion',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
    ],
  },
  {
    id: 'electromagnetism-wire-field',
    topicId: 'electromagnetism',
    name: {
      mn: 'Шулуун гүйдлийн соронзон индукц',
      en: 'Magnetic field of a straight wire',
    },
    latex: 'B = \\frac{\\mu_0 I}{2 \\pi r}',
    variables: [
      {
        symbol: 'B',
        meaning: {
          mn: 'соронзон индукц',
          en: 'magnetic field',
        },
        unit: {
          mn: 'Тл',
          en: 'T',
        },
      },
      {
        symbol: '\\mu_0',
        meaning: {
          mn: 'соронзон тогтмол (4π·10⁻⁷ Гн/м)',
          en: 'magnetic constant (4π×10⁻⁷ H/m)',
        },
        unit: {
          mn: 'Гн/м',
          en: 'H/m',
        },
      },
      {
        symbol: 'I',
        meaning: {
          mn: 'гүйдлийн хүч',
          en: 'current',
        },
        unit: {
          mn: 'А',
          en: 'A',
        },
      },
      {
        symbol: 'r',
        meaning: {
          mn: 'утаснаас хүртэлх зай',
          en: 'distance from the wire',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
    ],
  },
  {
    id: 'electromagnetism-loop-field',
    topicId: 'electromagnetism',
    name: {
      mn: 'Дугуй гүйдлийн төв дэх соронзон индукц',
      en: 'Magnetic field at the centre of a loop',
    },
    latex: 'B = \\frac{\\mu_0 I}{2 R}',
    variables: [
      {
        symbol: 'B',
        meaning: {
          mn: 'соронзон индукц',
          en: 'magnetic field',
        },
        unit: {
          mn: 'Тл',
          en: 'T',
        },
      },
      {
        symbol: 'I',
        meaning: {
          mn: 'гүйдлийн хүч',
          en: 'current',
        },
        unit: {
          mn: 'А',
          en: 'A',
        },
      },
      {
        symbol: 'R',
        meaning: {
          mn: 'цагирагийн радиус',
          en: 'radius of the loop',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
    ],
  },
  {
    id: 'electromagnetism-solenoid',
    topicId: 'electromagnetism',
    name: {
      mn: 'Соленоидын соронзон индукц',
      en: 'Magnetic field inside a solenoid',
    },
    latex: 'B = \\mu_0 \\frac{N}{l} I',
    variables: [
      {
        symbol: 'B',
        meaning: {
          mn: 'соронзон индукц',
          en: 'magnetic field',
        },
        unit: {
          mn: 'Тл',
          en: 'T',
        },
      },
      {
        symbol: 'N',
        meaning: {
          mn: 'ороодсын тоо',
          en: 'number of turns',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
      {
        symbol: 'l',
        meaning: {
          mn: 'соленоидын урт',
          en: 'length of the solenoid',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
      {
        symbol: 'I',
        meaning: {
          mn: 'гүйдлийн хүч',
          en: 'current',
        },
        unit: {
          mn: 'А',
          en: 'A',
        },
      },
    ],
  },
  {
    id: 'electromagnetism-charge-in-field',
    topicId: 'electromagnetism',
    name: {
      mn: 'Соронзон орон дахь цэнэгт бөөмийн радиус ба үе',
      en: 'Radius and period of a charge in a magnetic field',
    },
    latex: 'r = \\frac{m v}{|q| B}, \\quad T = \\frac{2 \\pi m}{|q| B}',
    variables: [
      {
        symbol: 'r',
        meaning: {
          mn: 'тойргийн радиус',
          en: 'radius of the circle',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
      {
        symbol: 'T',
        meaning: {
          mn: 'эргэх үе',
          en: 'period',
        },
        unit: {
          mn: 'с',
          en: 's',
        },
      },
      {
        symbol: 'm',
        meaning: {
          mn: 'бөөмийн масс',
          en: 'mass of the particle',
        },
        unit: {
          mn: 'кг',
          en: 'kg',
        },
      },
      {
        symbol: 'v',
        meaning: {
          mn: 'хурд',
          en: 'speed',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
      {
        symbol: 'q',
        meaning: {
          mn: 'цэнэг',
          en: 'charge',
        },
        unit: {
          mn: 'Кл',
          en: 'C',
        },
      },
      {
        symbol: 'B',
        meaning: {
          mn: 'соронзон индукц',
          en: 'magnetic field',
        },
        unit: {
          mn: 'Тл',
          en: 'T',
        },
      },
    ],
  },
  {
    id: 'electromagnetism-self-induction',
    topicId: 'electromagnetism',
    name: {
      mn: 'Өөрийн индукцийн ЦХХ',
      en: 'Self-induced emf',
    },
    latex: '\\mathcal{E}_s = -L \\frac{\\Delta I}{\\Delta t}',
    variables: [
      {
        symbol: '\\mathcal{E}_s',
        meaning: {
          mn: 'өөрийн индукцийн ЦХХ',
          en: 'self-induced emf',
        },
        unit: {
          mn: 'В',
          en: 'V',
        },
      },
      {
        symbol: 'L',
        meaning: {
          mn: 'индукцлэл',
          en: 'inductance',
        },
        unit: {
          mn: 'Гн',
          en: 'H',
        },
      },
      {
        symbol: '\\Delta I',
        meaning: {
          mn: 'гүйдлийн өөрчлөлт',
          en: 'change in current',
        },
        unit: {
          mn: 'А',
          en: 'A',
        },
      },
      {
        symbol: '\\Delta t',
        meaning: {
          mn: 'хугацаа',
          en: 'time',
        },
        unit: {
          mn: 'с',
          en: 's',
        },
      },
    ],
  },
  {
    id: 'electromagnetism-inductance',
    topicId: 'electromagnetism',
    name: {
      mn: 'Индукцлэл ба соронзон урсгал',
      en: 'Inductance and magnetic flux',
    },
    latex: '\\Phi = L I',
    variables: [
      {
        symbol: '\\Phi',
        meaning: {
          mn: 'соронзон урсгал',
          en: 'magnetic flux',
        },
        unit: {
          mn: 'Вб',
          en: 'Wb',
        },
      },
      {
        symbol: 'L',
        meaning: {
          mn: 'индукцлэл',
          en: 'inductance',
        },
        unit: {
          mn: 'Гн',
          en: 'H',
        },
      },
      {
        symbol: 'I',
        meaning: {
          mn: 'гүйдлийн хүч',
          en: 'current',
        },
        unit: {
          mn: 'А',
          en: 'A',
        },
      },
    ],
  },
  {
    id: 'electromagnetism-inductor-energy',
    topicId: 'electromagnetism',
    name: {
      mn: 'Соронзон орны энерги',
      en: 'Energy stored in an inductor',
    },
    latex: 'W = \\frac{L I^2}{2}',
    variables: [
      {
        symbol: 'W',
        meaning: {
          mn: 'энерги',
          en: 'energy',
        },
        unit: {
          mn: 'Ж',
          en: 'J',
        },
      },
      {
        symbol: 'L',
        meaning: {
          mn: 'индукцлэл',
          en: 'inductance',
        },
        unit: {
          mn: 'Гн',
          en: 'H',
        },
      },
      {
        symbol: 'I',
        meaning: {
          mn: 'гүйдлийн хүч',
          en: 'current',
        },
        unit: {
          mn: 'А',
          en: 'A',
        },
      },
    ],
  },
  {
    id: 'electromagnetism-motional-emf',
    topicId: 'electromagnetism',
    name: {
      mn: 'Хөдөлж буй дамжуулагч дахь индукцийн ЦХХ',
      en: 'Motional emf',
    },
    latex: '\\mathcal{E} = B l v \\sin\\alpha',
    variables: [
      {
        symbol: '\\mathcal{E}',
        meaning: {
          mn: 'индукцийн ЦХХ',
          en: 'induced emf',
        },
        unit: {
          mn: 'В',
          en: 'V',
        },
      },
      {
        symbol: 'B',
        meaning: {
          mn: 'соронзон индукц',
          en: 'magnetic field',
        },
        unit: {
          mn: 'Тл',
          en: 'T',
        },
      },
      {
        symbol: 'l',
        meaning: {
          mn: 'дамжуулагчийн урт',
          en: 'length of the conductor',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
      {
        symbol: 'v',
        meaning: {
          mn: 'хурд',
          en: 'speed',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
      {
        symbol: '\\alpha',
        meaning: {
          mn: 'v ба B хоорондох өнцөг',
          en: 'angle between v and B',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
    ],
  },
  {
    id: 'electromagnetism-coil-emf',
    topicId: 'electromagnetism',
    name: {
      mn: 'Ороомгийн индукцийн ЦХХ',
      en: 'Induced emf in a coil',
    },
    latex: '\\mathcal{E} = -N \\frac{\\Delta \\Phi}{\\Delta t}',
    variables: [
      {
        symbol: '\\mathcal{E}',
        meaning: {
          mn: 'индукцийн ЦХХ',
          en: 'induced emf',
        },
        unit: {
          mn: 'В',
          en: 'V',
        },
      },
      {
        symbol: 'N',
        meaning: {
          mn: 'ороодсын тоо',
          en: 'number of turns',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
      {
        symbol: '\\Delta\\Phi',
        meaning: {
          mn: 'соронзон урсгалын өөрчлөлт',
          en: 'change in magnetic flux',
        },
        unit: {
          mn: 'Вб',
          en: 'Wb',
        },
      },
      {
        symbol: '\\Delta t',
        meaning: {
          mn: 'хугацаа',
          en: 'time',
        },
        unit: {
          mn: 'с',
          en: 's',
        },
      },
    ],
  },
  {
    id: 'electromagnetism-alternating-current',
    topicId: 'electromagnetism',
    name: {
      mn: 'Хувьсах гүйдэл',
      en: 'Alternating current',
    },
    latex: 'i = I_m \\sin(\\omega t), \\quad u = U_m \\sin(\\omega t + \\varphi)',
    variables: [
      {
        symbol: 'i, u',
        meaning: {
          mn: 'агшин зуурын гүйдэл ба хүчдэл',
          en: 'instantaneous current and voltage',
        },
        unit: {
          mn: 'А, В',
          en: 'A, V',
        },
      },
      {
        symbol: 'I_m, U_m',
        meaning: {
          mn: 'далайц утга',
          en: 'amplitude (peak) values',
        },
        unit: {
          mn: 'А, В',
          en: 'A, V',
        },
      },
      {
        symbol: '\\omega',
        meaning: {
          mn: 'цикл давтамж',
          en: 'angular frequency',
        },
        unit: {
          mn: 'рад/с',
          en: 'rad/s',
        },
      },
      {
        symbol: '\\varphi',
        meaning: {
          mn: 'фазын шилжилт',
          en: 'phase shift',
        },
        unit: {
          mn: 'рад',
          en: 'rad',
        },
      },
    ],
  },
  {
    id: 'electromagnetism-rms-values',
    topicId: 'electromagnetism',
    name: {
      mn: 'Хувьсах гүйдлийн үйлчлэх утга',
      en: 'RMS (effective) values',
    },
    latex: 'I = \\frac{I_m}{\\sqrt{2}}, \\quad U = \\frac{U_m}{\\sqrt{2}}',
    variables: [
      {
        symbol: 'I, U',
        meaning: {
          mn: 'үйлчлэх утга',
          en: 'rms values',
        },
        unit: {
          mn: 'А, В',
          en: 'A, V',
        },
      },
      {
        symbol: 'I_m, U_m',
        meaning: {
          mn: 'далайц утга',
          en: 'peak values',
        },
        unit: {
          mn: 'А, В',
          en: 'A, V',
        },
      },
    ],
  },
  {
    id: 'electromagnetism-reactance',
    topicId: 'electromagnetism',
    name: {
      mn: 'Индукцийн ба багтаамжийн эсэргүүцэл',
      en: 'Inductive and capacitive reactance',
    },
    latex: 'X_L = \\omega L, \\quad X_C = \\frac{1}{\\omega C}',
    variables: [
      {
        symbol: 'X_L',
        meaning: {
          mn: 'индукцийн эсэргүүцэл',
          en: 'inductive reactance',
        },
        unit: {
          mn: 'Ом',
          en: 'Ω',
        },
      },
      {
        symbol: 'X_C',
        meaning: {
          mn: 'багтаамжийн эсэргүүцэл',
          en: 'capacitive reactance',
        },
        unit: {
          mn: 'Ом',
          en: 'Ω',
        },
      },
      {
        symbol: '\\omega',
        meaning: {
          mn: 'цикл давтамж',
          en: 'angular frequency',
        },
        unit: {
          mn: 'рад/с',
          en: 'rad/s',
        },
      },
      {
        symbol: 'L',
        meaning: {
          mn: 'индукцлэл',
          en: 'inductance',
        },
        unit: {
          mn: 'Гн',
          en: 'H',
        },
      },
      {
        symbol: 'C',
        meaning: {
          mn: 'багтаамж',
          en: 'capacitance',
        },
        unit: {
          mn: 'Ф',
          en: 'F',
        },
      },
    ],
  },
  {
    id: 'electromagnetism-transformer',
    topicId: 'electromagnetism',
    name: {
      mn: 'Трансформаторын хувиргалтын коэффициент',
      en: 'Transformer ratio',
    },
    latex: '\\frac{U_1}{U_2} = \\frac{N_1}{N_2} = \\frac{I_2}{I_1}',
    variables: [
      {
        symbol: 'U_1, U_2',
        meaning: {
          mn: 'анхдагч ба хоёрдогч хүчдэл',
          en: 'primary and secondary voltage',
        },
        unit: {
          mn: 'В',
          en: 'V',
        },
      },
      {
        symbol: 'N_1, N_2',
        meaning: {
          mn: 'ороодсын тоо',
          en: 'number of turns',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
      {
        symbol: 'I_1, I_2',
        meaning: {
          mn: 'анхдагч ба хоёрдогч гүйдэл',
          en: 'primary and secondary current',
        },
        unit: {
          mn: 'А',
          en: 'A',
        },
      },
    ],
  },
  {
    id: 'electromagnetism-ac-power',
    topicId: 'electromagnetism',
    name: {
      mn: 'Хувьсах гүйдлийн чадал',
      en: 'Power in an AC circuit',
    },
    latex: 'P = U I \\cos\\varphi',
    variables: [
      {
        symbol: 'P',
        meaning: {
          mn: 'идэвхтэй чадал',
          en: 'active power',
        },
        unit: {
          mn: 'Вт',
          en: 'W',
        },
      },
      {
        symbol: 'U, I',
        meaning: {
          mn: 'үйлчлэх хүчдэл ба гүйдэл',
          en: 'rms voltage and current',
        },
        unit: {
          mn: 'В, А',
          en: 'V, A',
        },
      },
      {
        symbol: '\\cos\\varphi',
        meaning: {
          mn: 'чадлын коэффициент',
          en: 'power factor',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
    ],
  },
  {
    id: 'electromagnetism-em-wave-speed',
    topicId: 'electromagnetism',
    name: {
      mn: 'Цахилгаан соронзон долгионы хурд',
      en: 'Speed of electromagnetic waves',
    },
    latex: 'c = \\frac{1}{\\sqrt{\\varepsilon_0 \\mu_0}}',
    variables: [
      {
        symbol: 'c',
        meaning: {
          mn: 'гэрлийн хурд',
          en: 'speed of light',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
      {
        symbol: '\\varepsilon_0',
        meaning: {
          mn: 'цахилгаан тогтмол',
          en: 'electric constant',
        },
        unit: {
          mn: 'Ф/м',
          en: 'F/m',
        },
      },
      {
        symbol: '\\mu_0',
        meaning: {
          mn: 'соронзон тогтмол',
          en: 'magnetic constant',
        },
        unit: {
          mn: 'Гн/м',
          en: 'H/m',
        },
      },
    ],
  },
  {
    id: 'electromagnetism-gauss',
    topicId: 'electromagnetism',
    name: {
      mn: 'Гауссын теорем',
      en: "Gauss's law",
    },
    latex: '\\oint \\vec{E} \\cdot d\\vec{S} = \\frac{q}{\\varepsilon_0}',
    variables: [
      {
        symbol: '\\vec{E}',
        meaning: {
          mn: 'цахилгаан орны хүчлэг',
          en: 'electric field',
        },
        unit: {
          mn: 'В/м',
          en: 'V/m',
        },
      },
      {
        symbol: 'd\\vec{S}',
        meaning: {
          mn: 'битүү гадаргуугийн элемент',
          en: 'element of the closed surface',
        },
        unit: {
          mn: 'м²',
          en: 'm²',
        },
      },
      {
        symbol: 'q',
        meaning: {
          mn: 'гадаргуу доторх цэнэг',
          en: 'charge enclosed',
        },
        unit: {
          mn: 'Кл',
          en: 'C',
        },
      },
    ],
  },
  {
    id: 'electromagnetism-biot-savart',
    topicId: 'electromagnetism',
    name: {
      mn: 'Био–Савар–Лапласын хууль',
      en: 'Biot–Savart law',
    },
    latex: 'd\\vec{B} = \\frac{\\mu_0}{4 \\pi} \\frac{I \\, d\\vec{l} \\times \\vec{r}}{r^3}',
    variables: [
      {
        symbol: 'd\\vec{B}',
        meaning: {
          mn: 'гүйдлийн элементийн үүсгэх соронзон индукц',
          en: 'field from a current element',
        },
        unit: {
          mn: 'Тл',
          en: 'T',
        },
      },
      {
        symbol: 'I',
        meaning: {
          mn: 'гүйдлийн хүч',
          en: 'current',
        },
        unit: {
          mn: 'А',
          en: 'A',
        },
      },
      {
        symbol: 'd\\vec{l}',
        meaning: {
          mn: 'дамжуулагчийн элемент',
          en: 'element of the wire',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
      {
        symbol: '\\vec{r}',
        meaning: {
          mn: 'элементээс цэг хүртэлх вектор',
          en: 'vector from the element to the point',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
    ],
  },
  {
    id: 'optics-01',
    topicId: 'optics',
    name: {
      mn: 'Хугарлын илтгэгч',
      en: 'Refractive Index',
    },
    latex: 'n = \\frac{c}{v}',
    variables: [
      {
        symbol: 'n',
        meaning: {
          mn: 'хугарлын илтгэгч',
          en: 'refractive index',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
      {
        symbol: 'c',
        meaning: {
          mn: 'вакуум дахь гэрлийн хурд',
          en: 'speed of light in vacuum',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
      {
        symbol: 'v',
        meaning: {
          mn: 'орчин дахь гэрлийн хурд',
          en: 'speed in medium',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
    ],
    usage: {
      mn: 'Орчинд гэрэл хэдэн дахин удааширдгийг харуулна.',
      en: 'Shows how many times slower light travels in a material.',
    },
    example: {
      mn: 'Шилэнд гэрэл $2 \\cdot 10^8$ м/с хурдтай бол $n = 3 \\cdot 10^8 / (2 \\cdot 10^8) = 1{,}5$.',
      en: 'In glass light moves at $2 \\times 10^8$ m/s: $n = 3 \\times 10^8 / (2 \\times 10^8) = 1.5$.',
    },
    grades: [12],
  },
  {
    id: 'optics-02',
    topicId: 'optics',
    name: {
      mn: 'Снеллиусын хууль (Гэрэл хугарах хууль)',
      en: "Snell's Law (Refraction)",
    },
    latex: 'n_1 \\sin\\alpha = n_2 \\sin\\gamma',
    variables: [
      {
        symbol: 'n_1, n_2',
        meaning: {
          mn: 'хугарлын илтгэгчид',
          en: 'refractive indices',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
      {
        symbol: '\\alpha',
        meaning: {
          mn: 'тусгалын өнцөг',
          en: 'angle of incidence',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
      {
        symbol: '\\gamma',
        meaning: {
          mn: 'хугарлын өнцөг',
          en: 'angle of refraction',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
    ],
    usage: {
      mn: 'Гэрэл нэг орчноос нөгөөд ороход хэр хугарахыг олно.',
      en: 'Use to find how much light bends when it enters another material.',
    },
    example: {
      mn: 'Агаараас ус руу ($n = 1{,}33$) $30^\\circ$-аар тусвал $\\sin\\gamma = 0{,}5 / 1{,}33 \\approx 0{,}38$, $\\gamma \\approx 22^\\circ$.',
      en: 'From air into water ($n = 1.33$) at $30^\\circ$: $\\sin\\gamma = 0.5 / 1.33 \\approx 0.38$, so $\\gamma \\approx 22^\\circ$.',
    },
    grades: [8, 12],
  },
  {
    id: 'optics-03',
    topicId: 'optics',
    name: {
      mn: 'Дотоод бүрэн ойлтын хязгаарын өнцөг',
      en: 'Critical angle for total internal reflection',
    },
    latex: '\\sin\\alpha_0 = \\frac{n_2}{n_1}',
    variables: [
      {
        symbol: '\\alpha_0',
        meaning: {
          mn: 'хязгаарын өнцөг',
          en: 'critical angle',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
      {
        symbol: 'n_1',
        meaning: {
          mn: 'нягт орчны илтгэгч',
          en: 'refractive index of the denser medium',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
      {
        symbol: 'n_2',
        meaning: {
          mn: 'сийрэг орчны илтгэгч',
          en: 'refractive index of the less dense medium',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
    ],
    usage: {
      mn: 'Гэрэл нягт орчноос сийрэг рүү гарахад бүрэн ойж эхлэх өнцгийг олно (оптик шилэн кабель).',
      en: 'Use for light going from a denser to a less dense medium; beyond this angle it all reflects (optical fibres).',
    },
    example: {
      mn: 'Уснаас ($n_1 = 1{,}33$) агаар руу: $\\sin\\alpha_0 = 1 / 1{,}33 \\approx 0{,}75$, $\\alpha_0 \\approx 49^\\circ$.',
      en: 'From water ($n_1 = 1.33$) to air: $\\sin\\alpha_0 = 1 / 1.33 \\approx 0.75$, so $\\alpha_0 \\approx 49^\\circ$.',
    },
    grades: [12],
  },
  {
    id: 'optics-04',
    topicId: 'optics',
    name: {
      mn: 'Нимгэн линзийн томьёо ба Оптик хүч',
      en: 'Thin lens equation and optical power',
    },
    latex: '\\frac{1}{F} = \\frac{1}{d} + \\frac{1}{f}, \\quad D = \\frac{1}{F}',
    variables: [
      {
        symbol: 'F',
        meaning: {
          mn: 'фокусын зай',
          en: 'focal length',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
      {
        symbol: 'd',
        meaning: {
          mn: 'биетээс линз хүртэлх зай',
          en: 'object distance',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
      {
        symbol: 'f',
        meaning: {
          mn: 'линзээс дүрс хүртэлх зай',
          en: 'image distance',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
      {
        symbol: 'D',
        meaning: {
          mn: 'оптик хүч',
          en: 'optical power',
        },
        unit: {
          mn: 'Дптр',
          en: 'dpt',
        },
      },
    ],
  },
  {
    id: 'optics-05',
    topicId: 'optics',
    name: {
      mn: 'Линзийн шугаман өсгөлт',
      en: 'Linear magnification of a lens',
    },
    latex: '\\Gamma = \\frac{H}{h} = \\frac{|f|}{d}',
    variables: [
      {
        symbol: '\\Gamma',
        meaning: {
          mn: 'шугаман өсгөлт',
          en: 'linear magnification',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
      {
        symbol: 'H',
        meaning: {
          mn: 'дүрсийн өндөр',
          en: 'image height',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
      {
        symbol: 'h',
        meaning: {
          mn: 'биетийн өндөр',
          en: 'object height',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
    ],
  },
  {
    id: 'optics-06',
    topicId: 'optics',
    name: {
      mn: 'Интерференцийн максимум ба минимум',
      en: 'Interference maxima and minima',
    },
    latex: '\\Delta d_{\\max} = k \\lambda, \\quad \\Delta d_{\\min} = (2k + 1)\\frac{\\lambda}{2}',
    variables: [
      {
        symbol: '\\Delta d',
        meaning: {
          mn: 'замын ялгавар',
          en: 'path difference',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
      {
        symbol: '\\lambda',
        meaning: {
          mn: 'долгионы урт',
          en: 'wavelength',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
      {
        symbol: 'k',
        meaning: {
          mn: 'бүхэл тоо (0, ±1, ±2...)',
          en: 'integer (0, ±1, ±2…)',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
    ],
  },
  {
    id: 'optics-07',
    topicId: 'optics',
    name: {
      mn: 'Дифракцын торын томьёо',
      en: 'Diffraction Grating Equation',
    },
    latex: 'd \\sin\\varphi = k \\lambda',
    variables: [
      {
        symbol: 'd',
        meaning: {
          mn: 'торын тогтмол',
          en: 'grating spacing',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
      {
        symbol: '\\varphi',
        meaning: {
          mn: 'дифракцын өнцөг',
          en: 'diffraction angle',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
      {
        symbol: 'k',
        meaning: {
          mn: 'эрэмбийн дугаар (бүхэл тоо)',
          en: 'order (an integer)',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
      {
        symbol: '\\lambda',
        meaning: {
          mn: 'долгионы урт',
          en: 'wavelength',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
    ],
    usage: {
      mn: 'Тор гэрлийг ямар өнцгөөр гэрэлтэй зураас болгон задлахыг олно.',
      en: 'Use to find the angles of the bright lines made by a grating.',
    },
    example: {
      mn: '$d = 2 \\cdot 10^{-6}$ м, $\\lambda = 5 \\cdot 10^{-7}$ м, $k = 1$: $\\sin\\varphi = 0{,}25$, $\\varphi \\approx 14{,}5^\\circ$.',
      en: '$d = 2 \\times 10^{-6}$ m, $\\lambda = 5 \\times 10^{-7}$ m, $k = 1$: $\\sin\\varphi = 0.25$, $\\varphi \\approx 14.5^\\circ$.',
    },
    grades: [12],
  },
  {
    id: 'optics-malus',
    topicId: 'optics',
    name: {
      mn: 'Малюсын хууль (туйлшрал)',
      en: "Malus's law (polarisation)",
    },
    latex: 'I = I_0 \\cos^2\\theta',
    variables: [
      {
        symbol: 'I',
        meaning: {
          mn: 'нэвтэрсэн гэрлийн эрчим',
          en: 'transmitted intensity',
        },
        unit: {
          mn: 'Вт/м²',
          en: 'W/m²',
        },
      },
      {
        symbol: 'I_0',
        meaning: {
          mn: 'туйлширсан гэрлийн анхны эрчим',
          en: 'initial polarised intensity',
        },
        unit: {
          mn: 'Вт/м²',
          en: 'W/m²',
        },
      },
      {
        symbol: '\\theta',
        meaning: {
          mn: 'туйлшруулагчийн тэнхлэгүүдийн хоорондох өнцөг',
          en: 'angle between polariser axes',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
    ],
  },
  {
    id: 'optics-reflection',
    topicId: 'optics',
    name: {
      mn: 'Гэрэл ойх хууль',
      en: 'Law of reflection',
    },
    latex: '\\alpha = \\beta',
    variables: [
      {
        symbol: '\\alpha',
        meaning: {
          mn: 'тусгалын өнцөг',
          en: 'angle of incidence',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
      {
        symbol: '\\beta',
        meaning: {
          mn: 'ойлтын өнцөг',
          en: 'angle of reflection',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
    ],
  },
  {
    id: 'optics-light-wave',
    topicId: 'optics',
    name: {
      mn: 'Гэрлийн хурд, долгионы урт ба давтамж',
      en: 'Speed, wavelength and frequency of light',
    },
    latex: 'c = \\lambda \\nu',
    variables: [
      {
        symbol: 'c',
        meaning: {
          mn: 'гэрлийн хурд',
          en: 'speed of light',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
      {
        symbol: '\\lambda',
        meaning: {
          mn: 'долгионы урт',
          en: 'wavelength',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
      {
        symbol: '\\nu',
        meaning: {
          mn: 'давтамж',
          en: 'frequency',
        },
        unit: {
          mn: 'Гц',
          en: 'Hz',
        },
      },
    ],
  },
  {
    id: 'optics-wavelength-medium',
    topicId: 'optics',
    name: {
      mn: 'Орчин дахь долгионы урт',
      en: 'Wavelength in a medium',
    },
    latex: '\\lambda = \\frac{\\lambda_0}{n}',
    variables: [
      {
        symbol: '\\lambda',
        meaning: {
          mn: 'орчин дахь долгионы урт',
          en: 'wavelength in the medium',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
      {
        symbol: '\\lambda_0',
        meaning: {
          mn: 'вакуум дахь долгионы урт',
          en: 'wavelength in vacuum',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
      {
        symbol: 'n',
        meaning: {
          mn: 'хугарлын илтгэгч',
          en: 'refractive index',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
    ],
  },
  {
    id: 'optics-spherical-mirror',
    topicId: 'optics',
    name: {
      mn: 'Бөмбөлөг толины томьёо',
      en: 'Spherical mirror equation',
    },
    latex: '\\frac{1}{F} = \\frac{1}{d} + \\frac{1}{f}, \\quad F = \\frac{R}{2}',
    variables: [
      {
        symbol: 'F',
        meaning: {
          mn: 'фокусын зай',
          en: 'focal length',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
      {
        symbol: 'd',
        meaning: {
          mn: 'биетээс толь хүртэлх зай',
          en: 'object distance',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
      {
        symbol: 'f',
        meaning: {
          mn: 'толиноос дүрс хүртэлх зай',
          en: 'image distance',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
      {
        symbol: 'R',
        meaning: {
          mn: 'толины муруйлтын радиус',
          en: 'radius of curvature',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
    ],
  },
  {
    id: 'optics-lensmaker',
    topicId: 'optics',
    name: {
      mn: 'Линзийн фокусын зай (линз үйлдвэрлэгчийн томьёо)',
      en: "Lensmaker's equation",
    },
    latex: '\\frac{1}{F} = (n - 1) \\left( \\frac{1}{R_1} + \\frac{1}{R_2} \\right)',
    variables: [
      {
        symbol: 'F',
        meaning: {
          mn: 'фокусын зай',
          en: 'focal length',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
      {
        symbol: 'n',
        meaning: {
          mn: 'линзийн материалын хугарлын илтгэгч',
          en: 'refractive index of the lens',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
      {
        symbol: 'R_1, R_2',
        meaning: {
          mn: 'гадаргуунуудын муруйлтын радиус (гүдгэр бол +)',
          en: 'radii of the surfaces (+ for convex)',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
    ],
  },
  {
    id: 'optics-lenses-in-contact',
    topicId: 'optics',
    name: {
      mn: 'Шүргэлцсэн линзүүдийн оптик хүч',
      en: 'Optical power of lenses in contact',
    },
    latex: 'D = D_1 + D_2',
    variables: [
      {
        symbol: 'D',
        meaning: {
          mn: 'нийт оптик хүч',
          en: 'total optical power',
        },
        unit: {
          mn: 'дптр',
          en: 'dpt',
        },
      },
      {
        symbol: 'D_1, D_2',
        meaning: {
          mn: 'линз тус бүрийн оптик хүч',
          en: 'power of each lens',
        },
        unit: {
          mn: 'дптр',
          en: 'dpt',
        },
      },
    ],
  },
  {
    id: 'optics-magnifier',
    topicId: 'optics',
    name: {
      mn: 'Томруулдаг шилний өсгөлт',
      en: 'Magnification of a magnifying glass',
    },
    latex: '\\Gamma = \\frac{d_0}{F}',
    variables: [
      {
        symbol: '\\Gamma',
        meaning: {
          mn: 'өнцгийн өсгөлт',
          en: 'angular magnification',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
      {
        symbol: 'd_0',
        meaning: {
          mn: 'хамгийн сайн харах зай (≈ 0,25 м)',
          en: 'near point distance (≈ 0.25 m)',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
      {
        symbol: 'F',
        meaning: {
          mn: 'фокусын зай',
          en: 'focal length',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
    ],
  },
  {
    id: 'optics-telescope',
    topicId: 'optics',
    name: {
      mn: 'Дурангийн өсгөлт',
      en: 'Magnification of a telescope',
    },
    latex: '\\Gamma = \\frac{F_1}{F_2}',
    variables: [
      {
        symbol: '\\Gamma',
        meaning: {
          mn: 'өсгөлт',
          en: 'magnification',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
      {
        symbol: 'F_1',
        meaning: {
          mn: 'объективын фокусын зай',
          en: 'focal length of the objective',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
      {
        symbol: 'F_2',
        meaning: {
          mn: 'окулярын фокусын зай',
          en: 'focal length of the eyepiece',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
    ],
  },
  {
    id: 'optics-young',
    topicId: 'optics',
    name: {
      mn: 'Юнгийн туршлага: судлын хоорондох зай',
      en: "Young's double slit: fringe spacing",
    },
    latex: '\\Delta x = \\frac{L \\lambda}{d}',
    variables: [
      {
        symbol: '\\Delta x',
        meaning: {
          mn: 'гэрэлтэй судлын хоорондох зай',
          en: 'fringe spacing',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
      {
        symbol: 'L',
        meaning: {
          mn: 'ангархайгаас дэлгэц хүртэлх зай',
          en: 'distance to the screen',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
      {
        symbol: '\\lambda',
        meaning: {
          mn: 'долгионы урт',
          en: 'wavelength',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
      {
        symbol: 'd',
        meaning: {
          mn: 'ангархайнуудын хоорондох зай',
          en: 'slit separation',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
    ],
  },
  {
    id: 'optics-single-slit',
    topicId: 'optics',
    name: {
      mn: 'Нэг ангархайн дифракцын минимум',
      en: 'Single-slit diffraction minima',
    },
    latex: 'a \\sin\\varphi = k \\lambda',
    variables: [
      {
        symbol: 'a',
        meaning: {
          mn: 'ангархайн өргөн',
          en: 'slit width',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
      {
        symbol: '\\varphi',
        meaning: {
          mn: 'минимумын чиглэлийн өнцөг',
          en: 'angle of the dark fringe',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
      {
        symbol: 'k',
        meaning: {
          mn: 'эрэмбэ (±1, ±2…)',
          en: 'order (±1, ±2…)',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
      {
        symbol: '\\lambda',
        meaning: {
          mn: 'долгионы урт',
          en: 'wavelength',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
    ],
  },
  {
    id: 'optics-brewster',
    topicId: 'optics',
    name: {
      mn: 'Брюстерийн хууль',
      en: "Brewster's law",
    },
    latex: '\\tan \\alpha_B = \\frac{n_2}{n_1}',
    variables: [
      {
        symbol: '\\alpha_B',
        meaning: {
          mn: 'Брюстерийн өнцөг (ойсон гэрэл бүрэн туйлшрах)',
          en: "Brewster's angle (reflected light fully polarised)",
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
      {
        symbol: 'n_1, n_2',
        meaning: {
          mn: 'орчнуудын хугарлын илтгэгч',
          en: 'refractive indices',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
    ],
  },
  {
    id: 'optics-illuminance',
    topicId: 'optics',
    name: {
      mn: 'Гэрэлтүүлэг',
      en: 'Illuminance',
    },
    latex: 'E = \\frac{I \\cos\\alpha}{r^2}',
    variables: [
      {
        symbol: 'E',
        meaning: {
          mn: 'гэрэлтүүлэг',
          en: 'illuminance',
        },
        unit: {
          mn: 'лк',
          en: 'lx',
        },
      },
      {
        symbol: 'I',
        meaning: {
          mn: 'гэрлийн хүч',
          en: 'luminous intensity',
        },
        unit: {
          mn: 'кд',
          en: 'cd',
        },
      },
      {
        symbol: '\\alpha',
        meaning: {
          mn: 'тусгалын өнцөг',
          en: 'angle of incidence',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
      {
        symbol: 'r',
        meaning: {
          mn: 'үүсгүүр хүртэлх зай',
          en: 'distance from the source',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
    ],
  },
  {
    id: 'relativity-01',
    topicId: 'relativity',
    name: {
      mn: 'Лоренцын фактор',
      en: 'Lorentz Factor',
    },
    latex: '\\gamma = \\frac{1}{\\sqrt{1 - \\frac{v^2}{c^2}}}',
    variables: [
      {
        symbol: '\\gamma',
        meaning: {
          mn: 'Лоренцын фактор',
          en: 'Lorentz factor',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
      {
        symbol: 'v',
        meaning: {
          mn: 'биеийн хурд',
          en: 'relative velocity',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
      {
        symbol: 'c',
        meaning: {
          mn: 'гэрлийн хурд',
          en: 'speed of light',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
    ],
  },
  {
    id: 'relativity-02',
    topicId: 'relativity',
    name: {
      mn: 'Хугацааны удаашрал',
      en: 'Time Dilation',
    },
    latex: 't = \\gamma t_0 = \\frac{t_0}{\\sqrt{1 - \\frac{v^2}{c^2}}}',
    variables: [
      {
        symbol: 't',
        meaning: {
          mn: 'хөдөлгөөнгүй тооллын систем дэх хугацаа',
          en: 'time in the stationary frame',
        },
        unit: {
          mn: 'с',
          en: 's',
        },
      },
      {
        symbol: 't_0',
        meaning: {
          mn: 'өөрийн хугацаа',
          en: 'proper time',
        },
        unit: {
          mn: 'с',
          en: 's',
        },
      },
    ],
  },
  {
    id: 'relativity-03',
    topicId: 'relativity',
    name: {
      mn: 'Уртын агшилт',
      en: 'Length Contraction',
    },
    latex: 'l = \\frac{l_0}{\\gamma} = l_0 \\sqrt{1 - \\frac{v^2}{c^2}}',
    variables: [
      {
        symbol: 'l',
        meaning: {
          mn: 'агшсан урт',
          en: 'contracted length',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
      {
        symbol: 'l_0',
        meaning: {
          mn: 'өөрийн урт',
          en: 'proper length',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
    ],
  },
  {
    id: 'relativity-04',
    topicId: 'relativity',
    name: {
      mn: 'Масс-энергийн хамаарал ба Бүтэн энерги',
      en: 'Mass–energy relation and total energy',
    },
    latex: 'E_0 = m_0 c^2, \\quad E^2 = (p c)^2 + (m_0 c^2)^2',
    variables: [
      {
        symbol: 'E_0',
        meaning: {
          mn: 'тайвны энерги',
          en: 'rest energy',
        },
        unit: {
          mn: 'Ж',
          en: 'J',
        },
      },
      {
        symbol: 'E',
        meaning: {
          mn: 'бүтэн энерги',
          en: 'total energy',
        },
        unit: {
          mn: 'Ж',
          en: 'J',
        },
      },
      {
        symbol: 'm_0',
        meaning: {
          mn: 'тайвны масс',
          en: 'rest mass',
        },
        unit: {
          mn: 'кг',
          en: 'kg',
        },
      },
      {
        symbol: 'p',
        meaning: {
          mn: 'релятивист импульс',
          en: 'relativistic momentum',
        },
        unit: {
          mn: 'кг·м/с',
          en: 'kg·m/s',
        },
      },
    ],
  },
  {
    id: 'relativity-05',
    topicId: 'relativity',
    name: {
      mn: 'Эйнштейний орон зайн муруйлтын тэгшитгэл',
      en: 'Einstein Field Equations (General Relativity)',
    },
    latex:
      'R_{\\mu\\nu} - \\frac{1}{2}R g_{\\mu\\nu} + \\Lambda g_{\\mu\\nu} = \\frac{8\\pi G}{c^4} T_{\\mu\\nu}',
    variables: [
      {
        symbol: 'R_{\\mu\\nu}',
        meaning: {
          mn: 'Риччийн тензор',
          en: 'Ricci tensor',
        },
        unit: {
          mn: 'м⁻²',
          en: 'm⁻²',
        },
      },
      {
        symbol: 'g_{\\mu\\nu}',
        meaning: {
          mn: 'метрик тензор',
          en: 'metric tensor',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
      {
        symbol: '\\Lambda',
        meaning: {
          mn: 'космологийн тогтмол',
          en: 'cosmological constant',
        },
        unit: {
          mn: 'м⁻²',
          en: 'm⁻²',
        },
      },
      {
        symbol: 'T_{\\mu\\nu}',
        meaning: {
          mn: 'энерги-импульсийн тензор',
          en: 'stress-energy tensor',
        },
        unit: {
          mn: 'Ж/м³',
          en: 'J/m³',
        },
      },
    ],
  },
  {
    id: 'relativity-total-energy',
    topicId: 'relativity',
    name: {
      mn: 'Харьцангуйн бүтэн энерги',
      en: 'Relativistic total energy',
    },
    latex: 'E = \\gamma m c^2',
    variables: [
      {
        symbol: 'E',
        meaning: {
          mn: 'бүтэн энерги',
          en: 'total energy',
        },
        unit: {
          mn: 'Ж',
          en: 'J',
        },
      },
      {
        symbol: '\\gamma',
        meaning: {
          mn: 'Лоренцын фактор',
          en: 'Lorentz factor',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
      {
        symbol: 'm',
        meaning: {
          mn: 'масс',
          en: 'mass',
        },
        unit: {
          mn: 'кг',
          en: 'kg',
        },
      },
      {
        symbol: 'c',
        meaning: {
          mn: 'гэрлийн хурд',
          en: 'speed of light',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
    ],
  },
  {
    id: 'relativity-momentum',
    topicId: 'relativity',
    name: {
      mn: 'Харьцангуйн импульс',
      en: 'Relativistic momentum',
    },
    latex: 'p = \\gamma m v',
    variables: [
      {
        symbol: 'p',
        meaning: {
          mn: 'импульс',
          en: 'momentum',
        },
        unit: {
          mn: 'кг·м/с',
          en: 'kg·m/s',
        },
      },
      {
        symbol: '\\gamma',
        meaning: {
          mn: 'Лоренцын фактор',
          en: 'Lorentz factor',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
      {
        symbol: 'm',
        meaning: {
          mn: 'масс',
          en: 'mass',
        },
        unit: {
          mn: 'кг',
          en: 'kg',
        },
      },
      {
        symbol: 'v',
        meaning: {
          mn: 'хурд',
          en: 'speed',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
    ],
  },
  {
    id: 'relativity-kinetic-energy',
    topicId: 'relativity',
    name: {
      mn: 'Харьцангуйн кинетик энерги',
      en: 'Relativistic kinetic energy',
    },
    latex: 'E_k = (\\gamma - 1) m c^2',
    variables: [
      {
        symbol: 'E_k',
        meaning: {
          mn: 'кинетик энерги',
          en: 'kinetic energy',
        },
        unit: {
          mn: 'Ж',
          en: 'J',
        },
      },
      {
        symbol: '\\gamma',
        meaning: {
          mn: 'Лоренцын фактор',
          en: 'Lorentz factor',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
      {
        symbol: 'm',
        meaning: {
          mn: 'масс',
          en: 'mass',
        },
        unit: {
          mn: 'кг',
          en: 'kg',
        },
      },
    ],
  },
  {
    id: 'relativity-velocity-addition',
    topicId: 'relativity',
    name: {
      mn: 'Харьцангуйн хурд нэмэх дүрэм',
      en: 'Relativistic velocity addition',
    },
    latex: "u = \\frac{u' + v}{1 + \\frac{u' v}{c^2}}",
    variables: [
      {
        symbol: 'u',
        meaning: {
          mn: 'үл хөдлөх системд хэмжсэн хурд',
          en: 'speed in the fixed frame',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
      {
        symbol: "u'",
        meaning: {
          mn: 'хөдлөх системд хэмжсэн хурд',
          en: 'speed in the moving frame',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
      {
        symbol: 'v',
        meaning: {
          mn: 'системийн хурд',
          en: 'speed of the moving frame',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
    ],
  },
  {
    id: 'relativity-mass-energy-change',
    topicId: 'relativity',
    name: {
      mn: 'Энерги ба массын өөрчлөлт',
      en: 'Energy and change of mass',
    },
    latex: '\\Delta E = \\Delta m \\, c^2',
    variables: [
      {
        symbol: '\\Delta E',
        meaning: {
          mn: 'энергийн өөрчлөлт',
          en: 'change in energy',
        },
        unit: {
          mn: 'Ж',
          en: 'J',
        },
      },
      {
        symbol: '\\Delta m',
        meaning: {
          mn: 'массын өөрчлөлт',
          en: 'change in mass',
        },
        unit: {
          mn: 'кг',
          en: 'kg',
        },
      },
      {
        symbol: 'c',
        meaning: {
          mn: 'гэрлийн хурд',
          en: 'speed of light',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
    ],
  },
  {
    id: 'relativity-doppler',
    topicId: 'relativity',
    name: {
      mn: 'Гэрлийн Доплерийн эффект (холдох үед)',
      en: 'Relativistic Doppler effect (receding source)',
    },
    latex: '\\nu = \\nu_0 \\sqrt{\\frac{1 - \\beta}{1 + \\beta}}, \\quad \\beta = \\frac{v}{c}',
    variables: [
      {
        symbol: '\\nu',
        meaning: {
          mn: 'ажиглагдах давтамж',
          en: 'observed frequency',
        },
        unit: {
          mn: 'Гц',
          en: 'Hz',
        },
      },
      {
        symbol: '\\nu_0',
        meaning: {
          mn: 'үүсгүүрийн давтамж',
          en: 'emitted frequency',
        },
        unit: {
          mn: 'Гц',
          en: 'Hz',
        },
      },
      {
        symbol: 'v',
        meaning: {
          mn: 'холдох хурд',
          en: 'speed of recession',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
    ],
  },
  {
    id: 'quantum-01',
    topicId: 'quantum',
    name: {
      mn: 'Фотоны энерги ба импульс',
      en: 'Photon energy and momentum',
    },
    latex: 'E = h \\nu = \\frac{h c}{\\lambda}, \\quad p = \\frac{h}{\\lambda}',
    variables: [
      {
        symbol: 'E',
        meaning: {
          mn: 'фотоны энерги',
          en: 'energy',
        },
        unit: {
          mn: 'Ж',
          en: 'J',
        },
      },
      {
        symbol: 'h',
        meaning: {
          mn: 'Планкийн тогтмол (6,626 × 10⁻³⁴)',
          en: 'Planck constant (6.626 × 10⁻³⁴)',
        },
        unit: {
          mn: 'Ж·с',
          en: 'J·s',
        },
      },
      {
        symbol: '\\nu',
        meaning: {
          mn: 'давтамж',
          en: 'frequency',
        },
        unit: {
          mn: 'Гц',
          en: 'Hz',
        },
      },
      {
        symbol: '\\lambda',
        meaning: {
          mn: 'долгионы урт',
          en: 'wavelength',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
    ],
  },
  {
    id: 'quantum-02',
    topicId: 'quantum',
    name: {
      mn: 'Фотоэффектийн Эйнштейний тэгшитгэл',
      en: 'Photoelectric Effect Equation',
    },
    latex: 'h \\nu = A_{\\text{гар}} + \\frac{m v_{\\max}^2}{2}',
    latexEn: 'h \\nu = A_{\\text{out}} + \\frac{m v_{\\max}^2}{2}',
    variables: [
      {
        symbol: 'h\\nu',
        meaning: {
          mn: 'фотоны энерги',
          en: 'photon energy',
        },
        unit: {
          mn: 'Ж',
          en: 'J',
        },
      },
      {
        symbol: 'A_{\\text{гар}}',
        symbolEn: 'A_{\\text{out}}',
        meaning: {
          mn: 'гаралтын ажил',
          en: 'work function',
        },
        unit: {
          mn: 'Ж',
          en: 'J',
        },
      },
      {
        symbol: 'v_{\\max}',
        meaning: {
          mn: 'фотоэлектроны хамгийн их хурд',
          en: 'maximum speed of the photoelectron',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
    ],
  },
  {
    id: 'quantum-03',
    topicId: 'quantum',
    name: {
      mn: 'Де Бройлийн долгионы урт',
      en: 'De Broglie Wavelength',
    },
    latex: '\\lambda = \\frac{h}{p} = \\frac{h}{m v}',
    variables: [
      {
        symbol: '\\lambda',
        meaning: {
          mn: 'де Бройлийн долгионы урт',
          en: 'wavelength',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
      {
        symbol: 'p',
        meaning: {
          mn: 'бөөмийн импульс',
          en: 'momentum',
        },
        unit: {
          mn: 'кг·м/с',
          en: 'kg·m/s',
        },
      },
    ],
  },
  {
    id: 'quantum-04',
    topicId: 'quantum',
    name: {
      mn: 'Борын II постулат ба Устөрөгчийн энергийн түвшин',
      en: "Bohr's second postulate and hydrogen energy levels",
    },
    latex: 'h \\nu = |E_n - E_m|, \\quad E_n = -\\frac{13.6}{n^2}\\text{ эВ}',
    latexEn: 'h \\nu = |E_n - E_m|, \\quad E_n = -\\frac{13.6}{n^2}\\text{ eV}',
    variables: [
      {
        symbol: 'E_n, E_m',
        meaning: {
          mn: 'энергийн түвшнүүд',
          en: 'energy levels',
        },
        unit: {
          mn: 'эВ',
          en: 'eV',
        },
      },
      {
        symbol: 'n',
        meaning: {
          mn: 'үндсэн квант тоо (1, 2, 3...)',
          en: 'principal quantum number',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
    ],
  },
  {
    id: 'quantum-05',
    topicId: 'quantum',
    name: {
      mn: 'Гейзенбергийн тодорхойгүйн зарчим',
      en: 'Heisenberg Uncertainty Principle',
    },
    latex: '\\Delta x \\cdot \\Delta p \\ge \\frac{\\hbar}{2}',
    variables: [
      {
        symbol: '\\Delta x',
        meaning: {
          mn: 'координатын тодорхойгүй байдал',
          en: 'position uncertainty',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
      {
        symbol: '\\Delta p',
        meaning: {
          mn: 'импульсийн тодорхойгүй байдал',
          en: 'momentum uncertainty',
        },
        unit: {
          mn: 'кг·м/с',
          en: 'kg·m/s',
        },
      },
      {
        symbol: '\\hbar',
        meaning: {
          mn: 'бууруулсан Планкийн тогтмол ħ = h/2π (1,055 × 10⁻³⁴)',
          en: 'reduced Planck constant ħ = h/2π (1.055 × 10⁻³⁴)',
        },
        unit: {
          mn: 'Ж·с',
          en: 'J·s',
        },
      },
    ],
  },
  {
    id: 'quantum-06',
    topicId: 'quantum',
    name: {
      mn: 'Шредингерийн тэгшитгэл',
      en: 'Time-Dependent Schrödinger Equation',
    },
    latex: 'i\\hbar \\frac{\\partial \\Psi}{\\partial t} = \\hat{H}\\Psi',
    variables: [
      {
        symbol: '\\Psi',
        meaning: {
          mn: 'долгионы функц',
          en: 'wave function',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
      {
        symbol: '\\hat{H}',
        meaning: {
          mn: 'Гамильтонианы оператор',
          en: 'Hamiltonian operator',
        },
        unit: {
          mn: 'Ж',
          en: 'J',
        },
      },
      {
        symbol: '\\hbar',
        meaning: {
          mn: 'бууруулсан Планкийн тогтмол ħ = h/2π (1,055 × 10⁻³⁴)',
          en: 'reduced Planck constant ħ = h/2π (1.055 × 10⁻³⁴)',
        },
        unit: {
          mn: 'Ж·с',
          en: 'J·s',
        },
      },
    ],
  },
  {
    id: 'quantum-07',
    topicId: 'quantum',
    name: {
      mn: 'Цөмийн массын дефект ба Холбоосын энерги',
      en: 'Mass defect and nuclear binding energy',
    },
    latex:
      '\\Delta m = (Z m_p + N m_n) - M_{\\text{цөм}}, \\quad E_{\\text{хол}} = \\Delta m \\cdot c^2',
    latexEn:
      '\\Delta m = (Z m_p + N m_n) - M_{\\text{nuc}}, \\quad E_{\\text{b}} = \\Delta m \\cdot c^2',
    variables: [
      {
        symbol: 'Z',
        meaning: {
          mn: 'протоны тоо',
          en: 'protons',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
      {
        symbol: 'N',
        meaning: {
          mn: 'нейтроны тоо',
          en: 'number of neutrons',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
      {
        symbol: 'E_{\\text{хол}}',
        symbolEn: 'E_{\\text{b}}',
        meaning: {
          mn: 'холбоосын энерги',
          en: 'binding energy',
        },
        unit: {
          mn: 'Ж эсвэл МэВ',
          en: 'J or MeV',
        },
      },
    ],
  },
  {
    id: 'quantum-08',
    topicId: 'quantum',
    name: {
      mn: 'Цацраг идэвхт задралын хууль',
      en: 'Radioactive Decay Law',
    },
    latex: 'N = N_0 \\cdot 2^{-\\frac{t}{T}}',
    variables: [
      {
        symbol: 'N',
        meaning: {
          mn: 'үлдсэн цөмийн тоо',
          en: 'remaining nuclei',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
      {
        symbol: 'N_0',
        meaning: {
          mn: 'анхны цөмийн тоо',
          en: 'initial nuclei',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
      {
        symbol: 't',
        meaning: {
          mn: 'хугацаа',
          en: 'time',
        },
        unit: {
          mn: 'с',
          en: 's',
        },
      },
      {
        symbol: 'T',
        meaning: {
          mn: 'хагас задралын үе',
          en: 'half-life',
        },
        unit: {
          mn: 'с',
          en: 's',
        },
      },
    ],
  },
  {
    id: 'quantum-threshold',
    topicId: 'quantum',
    name: {
      mn: 'Фотоэффектийн улаан хил',
      en: 'Threshold of the photoelectric effect',
    },
    latex: '\\nu_{\\min} = \\frac{A}{h}, \\quad \\lambda_{\\max} = \\frac{h c}{A}',
    variables: [
      {
        symbol: '\\nu_{\\min}',
        meaning: {
          mn: 'хамгийн бага давтамж',
          en: 'threshold frequency',
        },
        unit: {
          mn: 'Гц',
          en: 'Hz',
        },
      },
      {
        symbol: '\\lambda_{\\max}',
        meaning: {
          mn: 'хамгийн их долгионы урт',
          en: 'threshold wavelength',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
      {
        symbol: 'A',
        meaning: {
          mn: 'гаралтын ажил',
          en: 'work function',
        },
        unit: {
          mn: 'Ж',
          en: 'J',
        },
      },
      {
        symbol: 'h',
        meaning: {
          mn: 'Планкийн тогтмол',
          en: 'Planck constant',
        },
        unit: {
          mn: 'Ж·с',
          en: 'J·s',
        },
      },
    ],
  },
  {
    id: 'quantum-stopping-voltage',
    topicId: 'quantum',
    name: {
      mn: 'Зогсоох хүчдэл',
      en: 'Stopping voltage',
    },
    latex: 'e U_s = \\frac{m v_{\\max}^2}{2}',
    variables: [
      {
        symbol: 'e',
        meaning: {
          mn: 'электроны цэнэг',
          en: 'electron charge',
        },
        unit: {
          mn: 'Кл',
          en: 'C',
        },
      },
      {
        symbol: 'U_s',
        meaning: {
          mn: 'зогсоох хүчдэл',
          en: 'stopping voltage',
        },
        unit: {
          mn: 'В',
          en: 'V',
        },
      },
      {
        symbol: 'm',
        meaning: {
          mn: 'электроны масс',
          en: 'electron mass',
        },
        unit: {
          mn: 'кг',
          en: 'kg',
        },
      },
      {
        symbol: 'v_{\\max}',
        meaning: {
          mn: 'фотоэлектроны хамгийн их хурд',
          en: 'maximum speed of photoelectrons',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
    ],
  },
  {
    id: 'quantum-bohr-radius',
    topicId: 'quantum',
    name: {
      mn: 'Устөрөгчийн атомын тойргийн радиус',
      en: 'Radius of hydrogen orbits (Bohr)',
    },
    latex: 'r_n = n^2 r_1',
    variables: [
      {
        symbol: 'r_n',
        meaning: {
          mn: 'n-р тойргийн радиус',
          en: 'radius of the n-th orbit',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
      {
        symbol: 'r_1',
        meaning: {
          mn: 'Борын радиус (≈ 0,53·10⁻¹⁰ м)',
          en: 'Bohr radius (≈ 0.53×10⁻¹⁰ m)',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
      {
        symbol: 'n',
        meaning: {
          mn: 'үндсэн квант тоо',
          en: 'principal quantum number',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
    ],
  },
  {
    id: 'quantum-rydberg',
    topicId: 'quantum',
    name: {
      mn: 'Ридбергийн томьёо',
      en: 'Rydberg formula',
    },
    latex: '\\frac{1}{\\lambda} = R \\left( \\frac{1}{m^2} - \\frac{1}{n^2} \\right)',
    variables: [
      {
        symbol: '\\lambda',
        meaning: {
          mn: 'цацаргалтын долгионы урт',
          en: 'emitted wavelength',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
      {
        symbol: 'R',
        meaning: {
          mn: 'Ридбергийн тогтмол (≈ 1,097·10⁷ м⁻¹)',
          en: 'Rydberg constant (≈ 1.097×10⁷ m⁻¹)',
        },
        unit: {
          mn: 'м⁻¹',
          en: 'm⁻¹',
        },
      },
      {
        symbol: 'm, n',
        meaning: {
          mn: 'түвшнүүдийн дугаар (n > m)',
          en: 'level numbers (n > m)',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
    ],
  },
  {
    id: 'quantum-mass-number',
    topicId: 'quantum',
    name: {
      mn: 'Цөмийн массын тоо',
      en: 'Mass number',
    },
    latex: 'A = Z + N',
    variables: [
      {
        symbol: 'A',
        meaning: {
          mn: 'массын тоо',
          en: 'mass number',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
      {
        symbol: 'Z',
        meaning: {
          mn: 'протоны тоо',
          en: 'number of protons',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
      {
        symbol: 'N',
        meaning: {
          mn: 'нейтроны тоо',
          en: 'number of neutrons',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
    ],
  },
  {
    id: 'quantum-activity',
    topicId: 'quantum',
    name: {
      mn: 'Цацраг идэвхт байдал (идэвх)',
      en: 'Activity',
    },
    latex: 'A = \\lambda N, \\quad \\lambda = \\frac{\\ln 2}{T}',
    variables: [
      {
        symbol: 'A',
        meaning: {
          mn: 'идэвх',
          en: 'activity',
        },
        unit: {
          mn: 'Бк',
          en: 'Bq',
        },
      },
      {
        symbol: '\\lambda',
        meaning: {
          mn: 'задралын тогтмол',
          en: 'decay constant',
        },
        unit: {
          mn: 'с⁻¹',
          en: 's⁻¹',
        },
      },
      {
        symbol: 'N',
        meaning: {
          mn: 'задраагүй цөмийн тоо',
          en: 'number of undecayed nuclei',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
      {
        symbol: 'T',
        meaning: {
          mn: 'хагас задралын үе',
          en: 'half-life',
        },
        unit: {
          mn: 'с',
          en: 's',
        },
      },
    ],
  },
  {
    id: 'quantum-decay-exponential',
    topicId: 'quantum',
    name: {
      mn: 'Задралын хууль (экспонент хэлбэр)',
      en: 'Decay law (exponential form)',
    },
    latex: 'N = N_0 e^{-\\lambda t}',
    variables: [
      {
        symbol: 'N',
        meaning: {
          mn: 'үлдсэн цөмийн тоо',
          en: 'remaining nuclei',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
      {
        symbol: 'N_0',
        meaning: {
          mn: 'анхны цөмийн тоо',
          en: 'initial nuclei',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
      {
        symbol: '\\lambda',
        meaning: {
          mn: 'задралын тогтмол',
          en: 'decay constant',
        },
        unit: {
          mn: 'с⁻¹',
          en: 's⁻¹',
        },
      },
      {
        symbol: 't',
        meaning: {
          mn: 'хугацаа',
          en: 'time',
        },
        unit: {
          mn: 'с',
          en: 's',
        },
      },
    ],
  },
  {
    id: 'quantum-compton',
    topicId: 'quantum',
    name: {
      mn: 'Комптоны эффект',
      en: 'Compton scattering',
    },
    latex: '\\Delta \\lambda = \\frac{h}{m_e c} (1 - \\cos\\theta)',
    variables: [
      {
        symbol: '\\Delta\\lambda',
        meaning: {
          mn: 'долгионы уртын өөрчлөлт',
          en: 'change in wavelength',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
      {
        symbol: 'm_e',
        meaning: {
          mn: 'электроны масс',
          en: 'electron mass',
        },
        unit: {
          mn: 'кг',
          en: 'kg',
        },
      },
      {
        symbol: '\\theta',
        meaning: {
          mn: 'сарнилын өнцөг',
          en: 'scattering angle',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
    ],
  },
  {
    id: 'quantum-energy-time-uncertainty',
    topicId: 'quantum',
    name: {
      mn: 'Энерги–хугацааны тодорхойгүйн хамаарал',
      en: 'Energy–time uncertainty',
    },
    latex: '\\Delta E \\cdot \\Delta t \\ge \\frac{\\hbar}{2}',
    variables: [
      {
        symbol: '\\Delta E',
        meaning: {
          mn: 'энергийн тодорхойгүй байдал',
          en: 'uncertainty in energy',
        },
        unit: {
          mn: 'Ж',
          en: 'J',
        },
      },
      {
        symbol: '\\Delta t',
        meaning: {
          mn: 'хугацааны тодорхойгүй байдал',
          en: 'uncertainty in time',
        },
        unit: {
          mn: 'с',
          en: 's',
        },
      },
      {
        symbol: '\\hbar',
        meaning: {
          mn: 'Планкийн багасгасан тогтмол (h / 2π)',
          en: 'reduced Planck constant (h / 2π)',
        },
        unit: {
          mn: 'Ж·с',
          en: 'J·s',
        },
      },
    ],
  },
  {
    id: 'quantum-reaction-energy',
    topicId: 'quantum',
    name: {
      mn: 'Цөмийн урвалын энергийн гарц',
      en: 'Energy released in a nuclear reaction',
    },
    latex: 'Q = (m_1 - m_2) c^2',
    variables: [
      {
        symbol: 'Q',
        meaning: {
          mn: 'урвалын энерги',
          en: 'reaction energy',
        },
        unit: {
          mn: 'Ж',
          en: 'J',
        },
      },
      {
        symbol: 'm_1',
        meaning: {
          mn: 'урвалын өмнөх бөөмсийн нийт масс',
          en: 'total mass before the reaction',
        },
        unit: {
          mn: 'кг',
          en: 'kg',
        },
      },
      {
        symbol: 'm_2',
        meaning: {
          mn: 'урвалын дараах бөөмсийн нийт масс',
          en: 'total mass after the reaction',
        },
        unit: {
          mn: 'кг',
          en: 'kg',
        },
      },
    ],
  },
  {
    id: 'quantum-absorbed-dose',
    topicId: 'quantum',
    name: {
      mn: 'Шингээсэн цацрагийн тун',
      en: 'Absorbed dose',
    },
    latex: 'D = \\frac{E}{m}',
    variables: [
      {
        symbol: 'D',
        meaning: {
          mn: 'шингээсэн тун',
          en: 'absorbed dose',
        },
        unit: {
          mn: 'Гр',
          en: 'Gy',
        },
      },
      {
        symbol: 'E',
        meaning: {
          mn: 'шингэсэн энерги',
          en: 'energy absorbed',
        },
        unit: {
          mn: 'Ж',
          en: 'J',
        },
      },
      {
        symbol: 'm',
        meaning: {
          mn: 'биеийн масс',
          en: 'mass',
        },
        unit: {
          mn: 'кг',
          en: 'kg',
        },
      },
    ],
  },
  {
    id: 'quantum-equivalent-dose',
    topicId: 'quantum',
    name: {
      mn: 'Эквивалент тун',
      en: 'Equivalent dose',
    },
    latex: 'H = w_R D',
    variables: [
      {
        symbol: 'H',
        meaning: {
          mn: 'эквивалент тун',
          en: 'equivalent dose',
        },
        unit: {
          mn: 'Зв',
          en: 'Sv',
        },
      },
      {
        symbol: 'w_R',
        meaning: {
          mn: 'цацрагийн жингийн коэффициент',
          en: 'radiation weighting factor',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
      {
        symbol: 'D',
        meaning: {
          mn: 'шингээсэн тун',
          en: 'absorbed dose',
        },
        unit: {
          mn: 'Гр',
          en: 'Gy',
        },
      },
    ],
  },
  {
    id: 'quantum-particle-in-box',
    topicId: 'quantum',
    name: {
      mn: 'Хайрцаг дахь бөөмийн энергийн түвшин',
      en: 'Energy levels of a particle in a box',
    },
    latex: 'E_n = \\frac{n^2 h^2}{8 m L^2}',
    variables: [
      {
        symbol: 'E_n',
        meaning: {
          mn: 'n-р түвшний энерги',
          en: 'energy of level n',
        },
        unit: {
          mn: 'Ж',
          en: 'J',
        },
      },
      {
        symbol: 'n',
        meaning: {
          mn: 'квант тоо (1, 2, 3…)',
          en: 'quantum number (1, 2, 3…)',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
      {
        symbol: 'm',
        meaning: {
          mn: 'бөөмийн масс',
          en: 'mass of the particle',
        },
        unit: {
          mn: 'кг',
          en: 'kg',
        },
      },
      {
        symbol: 'L',
        meaning: {
          mn: 'хайрцгийн урт',
          en: 'width of the box',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
    ],
  },
  {
    id: 'astrophysics-01',
    topicId: 'astrophysics',
    name: {
      mn: 'Одны гэрэлтэлт (Стефан-Больцманы хууль)',
      en: 'Stefan-Boltzmann Law (Luminosity)',
    },
    latex: 'L = 4\\pi R^2 \\sigma T^4',
    variables: [
      {
        symbol: 'L',
        meaning: {
          mn: 'гэрэлтэлт',
          en: 'luminosity',
        },
        unit: {
          mn: 'Вт',
          en: 'W',
        },
      },
      {
        symbol: 'R',
        meaning: {
          mn: 'одны радиус',
          en: 'star radius',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
      {
        symbol: '\\sigma',
        meaning: {
          mn: 'Стефан-Больцманы тогтмол (5,67 × 10⁻⁸)',
          en: 'Stefan–Boltzmann constant (5.67 × 10⁻⁸)',
        },
        unit: {
          mn: 'Вт/(м²·К⁴)',
          en: 'W/(m²·K⁴)',
        },
      },
      {
        symbol: 'T',
        meaning: {
          mn: 'гадаргуугийн температур',
          en: 'surface temp',
        },
        unit: {
          mn: 'К',
          en: 'K',
        },
      },
    ],
  },
  {
    id: 'astrophysics-02',
    topicId: 'astrophysics',
    name: {
      mn: 'Винийн шилжилтийн хууль',
      en: "Wien's Displacement Law",
    },
    latex: '\\lambda_{\\max} T = b',
    variables: [
      {
        symbol: '\\lambda_{\\max}',
        meaning: {
          mn: 'хамгийн их цацаргалтын долгионы урт',
          en: 'peak wavelength',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
      {
        symbol: 'T',
        meaning: {
          mn: 'температур',
          en: 'temperature',
        },
        unit: {
          mn: 'К',
          en: 'K',
        },
      },
      {
        symbol: 'b',
        meaning: {
          mn: 'Винийн тогтмол (≈ 2,898 × 10⁻³)',
          en: "Wien's constant (≈ 2.898 × 10⁻³)",
        },
        unit: {
          mn: 'м·К',
          en: 'm·K',
        },
      },
    ],
  },
  {
    id: 'astrophysics-03',
    topicId: 'astrophysics',
    name: {
      mn: 'Шварцшильдийн радиус (Хар нүхний үзэгдлийн хаяа)',
      en: 'Schwarzschild Radius (Black Hole)',
    },
    latex: 'R_s = \\frac{2 G M}{c^2}',
    variables: [
      {
        symbol: 'R_s',
        meaning: {
          mn: 'Шварцшильдийн радиус',
          en: 'Schwarzschild radius',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
      {
        symbol: 'G',
        meaning: {
          mn: 'гравитацийн тогтмол (6,674 × 10⁻¹¹)',
          en: 'gravitational constant (6.674 × 10⁻¹¹)',
        },
        unit: {
          mn: 'Н·м²/кг²',
          en: 'N·m²/kg²',
        },
      },
      {
        symbol: 'M',
        meaning: {
          mn: 'хар нүхний масс',
          en: 'mass',
        },
        unit: {
          mn: 'кг',
          en: 'kg',
        },
      },
      {
        symbol: 'c',
        meaning: {
          mn: 'гэрлийн хурд',
          en: 'speed of light',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
    ],
  },
  {
    id: 'astrophysics-04',
    topicId: 'astrophysics',
    name: {
      mn: 'Хабблийн хууль (Орчлон ертөнцийн тэлэлт)',
      en: "Hubble's Law",
    },
    latex: 'v = H_0 d',
    variables: [
      {
        symbol: 'v',
        meaning: {
          mn: 'галактик холдох хурд',
          en: 'recession velocity',
        },
        unit: {
          mn: 'км/с',
          en: 'km/s',
        },
      },
      {
        symbol: 'H_0',
        meaning: {
          mn: 'Хабблийн тогтмол (≈ 70)',
          en: 'Hubble constant (≈ 70)',
        },
        unit: {
          mn: 'км/(с·Мпк)',
          en: 'km/(s·Mpc)',
        },
      },
      {
        symbol: 'd',
        meaning: {
          mn: 'галактик хүртэлх зай',
          en: 'distance',
        },
        unit: {
          mn: 'Мпк',
          en: 'Mpc',
        },
      },
    ],
  },
  {
    id: 'astrophysics-hubble-time',
    topicId: 'astrophysics',
    name: {
      mn: 'Орчлон ертөнцийн нас (ойролцоо)',
      en: 'Age of the universe (estimate)',
    },
    latex: 't \\approx \\frac{1}{H_0}',
    variables: [
      {
        symbol: 't',
        meaning: {
          mn: 'орчлон ертөнцийн нас',
          en: 'age of the universe',
        },
        unit: {
          mn: 'с',
          en: 's',
        },
      },
      {
        symbol: 'H_0',
        meaning: {
          mn: 'Хабблийн тогтмол',
          en: 'Hubble constant',
        },
        unit: {
          mn: 'с⁻¹',
          en: 's⁻¹',
        },
      },
    ],
  },
  {
    id: 'astrophysics-flux',
    topicId: 'astrophysics',
    name: {
      mn: 'Одноос ирэх гэрлийн урсгалын нягт',
      en: 'Flux received from a star',
    },
    latex: 'F = \\frac{L}{4 \\pi d^2}',
    variables: [
      {
        symbol: 'F',
        meaning: {
          mn: 'урсгалын нягт',
          en: 'flux',
        },
        unit: {
          mn: 'Вт/м²',
          en: 'W/m²',
        },
      },
      {
        symbol: 'L',
        meaning: {
          mn: 'одны гэрэлтэлт',
          en: 'luminosity',
        },
        unit: {
          mn: 'Вт',
          en: 'W',
        },
      },
      {
        symbol: 'd',
        meaning: {
          mn: 'од хүртэлх зай',
          en: 'distance to the star',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
    ],
  },
  {
    id: 'astrophysics-parallax',
    topicId: 'astrophysics',
    name: {
      mn: 'Параллаксаар зай тодорхойлох',
      en: 'Distance from parallax',
    },
    latex: 'd = \\frac{1}{p}',
    variables: [
      {
        symbol: 'd',
        meaning: {
          mn: 'од хүртэлх зай',
          en: 'distance to the star',
        },
        unit: {
          mn: 'пк',
          en: 'pc',
        },
      },
      {
        symbol: 'p',
        meaning: {
          mn: 'жилийн параллакс (нумын секунд)',
          en: 'annual parallax (arcseconds)',
        },
        unit: {
          mn: '″',
          en: '″',
        },
      },
    ],
  },
  {
    id: 'astrophysics-magnitude',
    topicId: 'astrophysics',
    name: {
      mn: 'Одны оддын хэмжигдэхүүн (Погсоны томьёо)',
      en: "Apparent magnitude (Pogson's formula)",
    },
    latex: 'm_1 - m_2 = -2{,}5 \\lg \\frac{F_1}{F_2}',
    latexEn: 'm_1 - m_2 = -2.5 \\log_{10} \\frac{F_1}{F_2}',
    variables: [
      {
        symbol: 'm_1, m_2',
        meaning: {
          mn: 'харагдах оддын хэмжигдэхүүн',
          en: 'apparent magnitudes',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
      {
        symbol: 'F_1, F_2',
        meaning: {
          mn: 'гэрлийн урсгал',
          en: 'fluxes',
        },
        unit: {
          mn: 'Вт/м²',
          en: 'W/m²',
        },
      },
    ],
  },
  {
    id: 'astrophysics-distance-modulus',
    topicId: 'astrophysics',
    name: {
      mn: 'Зайн модуль',
      en: 'Distance modulus',
    },
    latex: 'm - M = 5 \\lg \\frac{d}{10\\ \\text{пк}}',
    latexEn: 'm - M = 5 \\log_{10} \\frac{d}{10\\ \\text{pc}}',
    variables: [
      {
        symbol: 'm',
        meaning: {
          mn: 'харагдах оддын хэмжигдэхүүн',
          en: 'apparent magnitude',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
      {
        symbol: 'M',
        meaning: {
          mn: 'үнэмлэхүй оддын хэмжигдэхүүн',
          en: 'absolute magnitude',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
      {
        symbol: 'd',
        meaning: {
          mn: 'од хүртэлх зай',
          en: 'distance',
        },
        unit: {
          mn: 'пк',
          en: 'pc',
        },
      },
    ],
  },
  {
    id: 'astrophysics-redshift',
    topicId: 'astrophysics',
    name: {
      mn: 'Улаан шилжилт',
      en: 'Redshift',
    },
    latex: 'z = \\frac{\\Delta \\lambda}{\\lambda_0} \\approx \\frac{v}{c}',
    variables: [
      {
        symbol: 'z',
        meaning: {
          mn: 'улаан шилжилт',
          en: 'redshift',
        },
        unit: {
          mn: '—',
          en: '—',
        },
      },
      {
        symbol: '\\Delta\\lambda',
        meaning: {
          mn: 'долгионы уртын өөрчлөлт',
          en: 'change in wavelength',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
      {
        symbol: '\\lambda_0',
        meaning: {
          mn: 'цацруулсан долгионы урт',
          en: 'emitted wavelength',
        },
        unit: {
          mn: 'м',
          en: 'm',
        },
      },
      {
        symbol: 'v',
        meaning: {
          mn: 'холдох хурд (v ≪ c)',
          en: 'recession speed (v ≪ c)',
        },
        unit: {
          mn: 'м/с',
          en: 'm/s',
        },
      },
    ],
  },
  {
    id: 'astrophysics-mass-luminosity',
    topicId: 'astrophysics',
    name: {
      mn: 'Масс–гэрэлтэлтийн хамаарал',
      en: 'Mass–luminosity relation',
    },
    latex: '\\frac{L}{L_\\odot} \\approx \\left( \\frac{M}{M_\\odot} \\right)^{3{,}5}',
    latexEn: '\\frac{L}{L_\\odot} \\approx \\left( \\frac{M}{M_\\odot} \\right)^{3.5}',
    variables: [
      {
        symbol: 'L',
        meaning: {
          mn: 'одны гэрэлтэлт',
          en: 'luminosity of the star',
        },
        unit: {
          mn: 'Вт',
          en: 'W',
        },
      },
      {
        symbol: 'L_\\odot',
        meaning: {
          mn: 'Нарны гэрэлтэлт',
          en: 'luminosity of the Sun',
        },
        unit: {
          mn: 'Вт',
          en: 'W',
        },
      },
      {
        symbol: 'M',
        meaning: {
          mn: 'одны масс',
          en: 'mass of the star',
        },
        unit: {
          mn: 'кг',
          en: 'kg',
        },
      },
      {
        symbol: 'M_\\odot',
        meaning: {
          mn: 'Нарны масс',
          en: 'mass of the Sun',
        },
        unit: {
          mn: 'кг',
          en: 'kg',
        },
      },
    ],
  },
  {
    id: 'astrophysics-critical-density',
    topicId: 'astrophysics',
    name: {
      mn: 'Орчлон ертөнцийн кризисийн нягт',
      en: 'Critical density of the universe',
    },
    latex: '\\rho_c = \\frac{3 H_0^2}{8 \\pi G}',
    variables: [
      {
        symbol: '\\rho_c',
        meaning: {
          mn: 'кризисийн нягт',
          en: 'critical density',
        },
        unit: {
          mn: 'кг/м³',
          en: 'kg/m³',
        },
      },
      {
        symbol: 'H_0',
        meaning: {
          mn: 'Хабблийн тогтмол',
          en: 'Hubble constant',
        },
        unit: {
          mn: 'с⁻¹',
          en: 's⁻¹',
        },
      },
      {
        symbol: 'G',
        meaning: {
          mn: 'гравитацийн тогтмол',
          en: 'gravitational constant',
        },
        unit: {
          mn: 'Н·м²/кг²',
          en: 'N·m²/kg²',
        },
      },
    ],
  },
]

export const CONSTANTS: FormulaConstant[] = [
  {
    symbol: 'g',
    name: {
      mn: 'Чөлөөт уналтын хурдатгал',
      en: 'Free-fall acceleration',
    },
    value: '9.81',
    unit: {
      mn: 'м/с²',
      en: 'm/s²',
    },
  },
  {
    symbol: 'G',
    name: {
      mn: 'Гравитацийн тогтмол',
      en: 'Gravitational constant',
    },
    value: '6.674e-11',
    unit: {
      mn: 'Н·м²/кг²',
      en: 'N·m²/kg²',
    },
  },
  {
    symbol: 'c',
    name: {
      mn: 'Вакуум дахь гэрлийн хурд',
      en: 'Speed of light in vacuum',
    },
    value: '2.998e8',
    unit: {
      mn: 'м/с',
      en: 'm/s',
    },
  },
  {
    symbol: 'h',
    name: {
      mn: 'Планкийн тогтмол',
      en: 'Planck constant',
    },
    value: '6.626e-34',
    unit: {
      mn: 'Ж·с',
      en: 'J·s',
    },
  },
  {
    symbol: 'k_B',
    name: {
      mn: 'Больцманы тогтмол',
      en: 'Boltzmann constant',
    },
    value: '1.381e-23',
    unit: {
      mn: 'Ж/К',
      en: 'J/K',
    },
  },
  {
    symbol: 'N_A',
    name: {
      mn: 'Авогадрогийн тогтмол',
      en: 'Avogadro constant',
    },
    value: '6.022e23',
    unit: {
      mn: 'моль⁻¹',
      en: 'mol⁻¹',
    },
  },
  {
    symbol: 'R',
    name: {
      mn: 'Хийн түгээмэл тогтмол',
      en: 'Molar gas constant',
    },
    value: '8.314',
    unit: {
      mn: 'Ж/(моль·К)',
      en: 'J/(mol·K)',
    },
  },
  {
    symbol: 'k',
    name: {
      mn: 'Кулоны тогтмол',
      en: 'Coulomb constant',
    },
    value: '8.988e9',
    unit: {
      mn: 'Н·м²/Кл²',
      en: 'N·m²/C²',
    },
  },
  {
    symbol: 'e',
    name: {
      mn: 'Эгэл цэнэг',
      en: 'Elementary charge',
    },
    value: '1.602e-19',
    unit: {
      mn: 'Кл',
      en: 'C',
    },
  },
  {
    symbol: 'm_e',
    name: {
      mn: 'Электроны масс',
      en: 'Electron mass',
    },
    value: '9.109e-31',
    unit: {
      mn: 'кг',
      en: 'kg',
    },
  },
  {
    symbol: 'm_p',
    name: {
      mn: 'Протоны масс',
      en: 'Proton mass',
    },
    value: '1.673e-27',
    unit: {
      mn: 'кг',
      en: 'kg',
    },
  },
  {
    symbol: '\\sigma',
    name: {
      mn: 'Стефан-Больцманы тогтмол',
      en: 'Stefan–Boltzmann constant',
    },
    value: '5.670e-8',
    unit: {
      mn: 'Вт/(м²·К⁴)',
      en: 'W/(m²·K⁴)',
    },
  },
]
