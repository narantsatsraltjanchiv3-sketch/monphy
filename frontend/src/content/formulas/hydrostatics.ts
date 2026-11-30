import { formulas, tex, v } from './build'

export const hydrostatics = formulas('hydrostatics', [
  {
    id: 'density',
    name: ['Нягт', 'Density'],
    latex: tex`\rho = \frac{m}{V}`,
    vars: [
      v('\\rho', 'нягт', 'density', 'kg/m³'),
      v('m', 'масс', 'mass', 'kg'),
      v('V', 'эзлэхүүн', 'volume', 'm³'),
    ],
    usage: [
      'Бодисыг танихад болон масс, эзлэхүүнийг олоход хэрэглэнэ.',
      'Use to identify a material or to find mass or volume.',
    ],
    example: [
      '0,001 м³ эзлэхүүнтэй 2,7 кг биеийн нягт $\\rho = 2700$ кг/м³ (хөнгөнцагаан).',
      'A 2.7 kg block of 0.001 m³: $\\rho = 2700$ kg/m³ (aluminium).',
    ],
    grades: [7],
  },
  {
    id: 'pressure',
    name: ['Даралт', 'Pressure'],
    latex: tex`p = \frac{F}{S}`,
    vars: [
      v('p', 'даралт', 'pressure', 'Pa'),
      v('F', 'гадаргууд перпендикуляр хүч', 'force perpendicular to the surface', 'N'),
      v('S', 'талбай', 'area', 'm²'),
    ],
    usage: [
      'Хүч хэр том талбайд тархаж байгааг харгалзан даралтыг олно.',
      'Use to find pressure when a force is spread over an area.',
    ],
    example: [
      '600 Н жинтэй хүн 0,03 м² уллаар зогсвол $p = 600 / 0{,}03 = 20\\,000$ Па.',
      'A 600 N person standing on 0.03 m² of shoe sole: $p = 600 / 0.03 = 20\\,000$ Pa.',
    ],
    grades: [7],
  },
  {
    id: 'hydrostatic-pressure',
    name: ['Шингэний даралт', 'Pressure in a liquid'],
    latex: tex`p = \rho g h`,
    vars: [
      v('p', 'шингэний даралт', 'pressure due to the liquid', 'Pa'),
      v('\\rho', 'шингэний нягт', 'density of the liquid', 'kg/m³'),
      v('g', 'чөлөөт уналтын хурдатгал', 'free-fall acceleration', 'm/s²'),
      v('h', 'гүн', 'depth', 'm'),
    ],
    usage: [
      'Шингэний тодорхой гүн дэх даралтыг олно. Савны хэлбэрээс хамаарахгүй.',
      'Use for pressure at a depth in a liquid. The shape of the container does not matter.',
    ],
    example: [
      'Усны 5 м гүнд $p = 1000 \\cdot 10 \\cdot 5 = 50\\,000$ Па.',
      'At 5 m under water: $p = 1000 \\cdot 10 \\cdot 5 = 50\\,000$ Pa.',
    ],
    grades: [7, 10],
  },
  {
    id: 'total-pressure',
    name: ['Гүн дэх бүтэн даралт', 'Total pressure at depth'],
    latex: tex`p = p_0 + \rho g h`,
    vars: [
      v('p', 'бүтэн даралт', 'total pressure', 'Pa'),
      v(
        'p_0',
        'агаар мандлын даралт ($\\approx 10^5$)',
        'atmospheric pressure ($\\approx 10^5$)',
        'Pa',
      ),
      v('\\rho g h', 'шингэний даралт', 'pressure from the liquid', 'Pa'),
    ],
    usage: [
      'Шумбагч эсвэл усан доорх биед үйлчлэх нийт даралтыг олно.',
      'Use for the total pressure on a diver or anything under water.',
    ],
    example: [
      '5 м гүнд $p = 10^5 + 5 \\cdot 10^4 = 1{,}5 \\cdot 10^5$ Па.',
      'At 5 m depth: $p = 10^5 + 5 \\times 10^4 = 1.5 \\times 10^5$ Pa.',
    ],
    grades: [10],
  },
  {
    id: 'hydraulic-press',
    name: ['Гидравлик пресс', 'Hydraulic press'],
    latex: tex`\frac{F_1}{S_1} = \frac{F_2}{S_2}`,
    vars: [
      v('F_1, F_2', 'бүлүүрүүдэд үйлчлэх хүч', 'forces on the pistons', 'N'),
      v('S_1, S_2', 'бүлүүрүүдийн талбай', 'piston areas', 'm²'),
    ],
    usage: [
      'Паскалийн хуулиар бага хүчийг их хүч болгох (машин өргөгч, тоормос).',
      "Pascal's law: turns a small force into a large one (car lifts, brakes).",
    ],
    example: [
      '$F_1 = 100$ Н, $S_1 = 0{,}01$ м², $S_2 = 0{,}5$ м² бол $F_2 = 100 \\cdot 0{,}5 / 0{,}01 = 5000$ Н.',
      '$F_1 = 100$ N, $S_1 = 0.01$ m², $S_2 = 0.5$ m²: $F_2 = 100 \\cdot 0.5 / 0.01 = 5000$ N.',
    ],
    grades: [7],
  },
  {
    id: 'archimedes',
    name: ['Архимедийн хүч', 'Buoyant force (Archimedes)'],
    latex: tex`F_A = \rho \, g \, V`,
    vars: [
      v('F_A', 'түлхэх хүч', 'buoyant force', 'N'),
      v('\\rho', 'шингэний нягт', 'density of the fluid', 'kg/m³'),
      v('g', 'чөлөөт уналтын хурдатгал', 'free-fall acceleration', 'm/s²'),
      v('V', 'шингэнд живсэн хэсгийн эзлэхүүн', 'volume under the fluid', 'm³'),
    ],
    usage: [
      'Шингэн биеийг дээш түлхэх хүчийг олно. $F_A \\ge mg$ бол бие хөвнө.',
      'Use for the upward push of a fluid. If $F_A \\ge mg$, the object floats.',
    ],
    example: [
      '0,002 м³ эзлэхүүнтэй биеийг усанд бүрэн живүүлэхэд $F_A = 1000 \\cdot 10 \\cdot 0{,}002 = 20$ Н.',
      'A 0.002 m³ object fully under water: $F_A = 1000 \\cdot 10 \\cdot 0.002 = 20$ N.',
    ],
    grades: [7, 10],
  },
  {
    id: 'continuity',
    name: ['Тасралтгүй байдлын тэгшитгэл', 'Continuity equation'],
    latex: tex`S_1 v_1 = S_2 v_2`,
    vars: [
      v('S_1, S_2', 'хоолойн хөндлөн огтлол', 'cross-sectional areas', 'm²'),
      v('v_1, v_2', 'шингэний урсгалын хурд', 'flow speeds', 'm/s'),
    ],
    usage: [
      'Хоолой нарийсахад урсгал хурдсахыг тайлбарлана.',
      'Explains why fluid speeds up where a pipe gets narrower.',
    ],
    example: [
      '$S_1 = 4 \\cdot 10^{-4}$ м², $v_1 = 1$ м/с, $S_2 = 10^{-4}$ м² бол $v_2 = 4$ м/с.',
      '$S_1 = 4 \\times 10^{-4}$ m², $v_1 = 1$ m/s, $S_2 = 10^{-4}$ m²: $v_2 = 4$ m/s.',
    ],
    grades: [10, 13],
  },
  {
    id: 'bernoulli',
    name: ['Бернуллийн тэгшитгэл', "Bernoulli's equation"],
    latex: tex`p + \frac{\rho v^2}{2} + \rho g h = \text{const}`,
    vars: [
      v('p', 'статик даралт', 'static pressure', 'Pa'),
      v('\\rho', 'нягт', 'density', 'kg/m³'),
      v('v', 'урсгалын хурд', 'flow speed', 'm/s'),
      v('h', 'өндөр', 'height', 'm'),
    ],
    usage: [
      'Урсгал хурдсах газар даралт буурна (онгоцны далавч, шүршигч).',
      'Where a fluid flows faster, its pressure is lower (aircraft wings, sprayers).',
    ],
    example: [
      'Хэвтээ хоолойд ус 1 м/с-ээс 3 м/с болж хурдсахад $p_1 - p_2 = 1000 (9 - 1) / 2 = 4000$ Па.',
      'Water in a level pipe speeds up from 1 to 3 m/s: $p_1 - p_2 = 1000 (9 - 1) / 2 = 4000$ Pa.',
    ],
    grades: [10, 13],
  },
  {
    id: 'torricelli',
    name: ['Торричеллийн томьёо', "Torricelli's law"],
    latex: tex`v = \sqrt{2 g h}`,
    vars: [
      v('v', 'нүхнээс гарах урсгалын хурд', 'speed of the jet', 'm/s'),
      v('g', 'чөлөөт уналтын хурдатгал', 'free-fall acceleration', 'm/s²'),
      v('h', 'нүхнээс дээших шингэний өндөр', 'height of liquid above the hole', 'm'),
    ],
    usage: [
      'Савны ёроолын ойролцоох нүхнээс ус ямар хурдтай гарахыг олно.',
      'Use for how fast liquid flows out of a hole in a tank.',
    ],
    example: [
      'Нүхнээс дээш 5 м ус байвал $v = \\sqrt{2 \\cdot 10 \\cdot 5} = 10$ м/с.',
      'With 5 m of water above the hole: $v = \\sqrt{2 \\cdot 10 \\cdot 5} = 10$ m/s.',
    ],
    grades: [10, 13],
  },
])
