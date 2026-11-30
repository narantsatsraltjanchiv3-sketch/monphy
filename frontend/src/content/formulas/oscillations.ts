import { formulas, tex, v } from './build'

export const oscillations = formulas('oscillations', [
  {
    id: 'period',
    name: ['Хэлбэлзлийн үе', 'Period of oscillation'],
    latex: tex`T = \frac{t}{N}`,
    vars: [
      v('T', 'үе', 'period', 's'),
      v('t', 'нийт хугацаа', 'total time', 's'),
      v('N', 'бүтэн хэлбэлзлийн тоо', 'number of full oscillations'),
    ],
    usage: [
      'Нэг бүтэн хэлбэлзэлд зарцуулах хугацааг олно.',
      'Use to find the time for one full oscillation.',
    ],
    example: [
      '10 с-д 20 удаа хэлбэлзвэл $T = 10 / 20 = 0{,}5$ с.',
      '20 oscillations in 10 s: $T = 10 / 20 = 0.5$ s.',
    ],
    grades: [9, 10],
  },
  {
    id: 'frequency',
    name: ['Давтамж', 'Frequency'],
    latex: tex`\nu = \frac{1}{T}`,
    vars: [v('\\nu', 'давтамж', 'frequency', 'Hz'), v('T', 'үе', 'period', 's')],
    usage: [
      'Секундэд хэдэн удаа хэлбэлзэхийг олно.',
      'Use to find how many oscillations happen each second.',
    ],
    example: [
      '$T = 0{,}5$ с бол $\\nu = 1 / 0{,}5 = 2$ Гц.',
      'If $T = 0.5$ s, then $\\nu = 1 / 0.5 = 2$ Hz.',
    ],
    grades: [9, 10],
  },
  {
    id: 'angular-frequency',
    name: ['Цикл давтамж', 'Angular frequency'],
    latex: tex`\omega = 2\pi\nu = \frac{2\pi}{T}`,
    vars: [
      v('\\omega', 'цикл давтамж', 'angular frequency', 'rad/s'),
      v('\\nu', 'давтамж', 'frequency', 'Hz'),
      v('T', 'үе', 'period', 's'),
    ],
    usage: [
      'Гармоник хэлбэлзлийн тэгшитгэлд хэрэглэнэ.',
      'Used in the equation of harmonic motion.',
    ],
    example: [
      '$\\nu = 2$ Гц бол $\\omega = 2\\pi \\cdot 2 = 4\\pi \\approx 12{,}6$ рад/с.',
      'If $\\nu = 2$ Hz, then $\\omega = 2\\pi \\cdot 2 = 4\\pi \\approx 12.6$ rad/s.',
    ],
    grades: [10, 11],
  },
  {
    id: 'harmonic-motion',
    name: ['Гармоник хэлбэлзлийн тэгшитгэл', 'Equation of simple harmonic motion'],
    latex: tex`x = A \cos(\omega t + \varphi_0)`,
    vars: [
      v('x', 'тэнцвэрийн байрлалаас хазайлт', 'displacement from equilibrium', 'm'),
      v('A', 'далайц', 'amplitude', 'm'),
      v('\\omega', 'цикл давтамж', 'angular frequency', 'rad/s'),
      v('t', 'хугацаа', 'time', 's'),
      v('\\varphi_0', 'анхны фаз', 'initial phase', 'rad'),
    ],
    usage: [
      'Хэлбэлзэж буй бие ямар ч агшинд хаана байгааг олно.',
      'Gives the position of an oscillating object at any moment.',
    ],
    example: [
      '$A = 0{,}05$ м, $\\omega = \\pi$ рад/с, $\\varphi_0 = 0$, $t = 1$ с: $x = 0{,}05 \\cos\\pi = -0{,}05$ м.',
      '$A = 0.05$ m, $\\omega = \\pi$ rad/s, $\\varphi_0 = 0$, $t = 1$ s: $x = 0.05 \\cos\\pi = -0.05$ m.',
    ],
    grades: [11],
  },
  {
    id: 'pendulum',
    name: ['Математик дүүжингийн үе', 'Period of a simple pendulum'],
    latex: tex`T = 2\pi \sqrt{\frac{l}{g}}`,
    vars: [
      v('T', 'үе', 'period', 's'),
      v('l', 'утасны урт', 'length of the string', 'm'),
      v('g', 'чөлөөт уналтын хурдатгал', 'free-fall acceleration', 'm/s²'),
    ],
    usage: [
      'Жижиг хазайлттай дүүжингийн үеийг олно. Үе нь массаас хамаардаггүй.',
      'Use for a pendulum swinging through small angles. The period does not depend on the mass.',
    ],
    example: [
      '$l = 2{,}5$ м, $g = 10$ м/с²: $T = 2\\pi\\sqrt{0{,}25} = \\pi \\approx 3{,}14$ с.',
      '$l = 2.5$ m, $g = 10$ m/s²: $T = 2\\pi\\sqrt{0.25} = \\pi \\approx 3.14$ s.',
    ],
    grades: [10, 11],
  },
  {
    id: 'spring-pendulum',
    name: ['Пүршин дүүжингийн үе', 'Period of a mass on a spring'],
    latex: tex`T = 2\pi \sqrt{\frac{m}{k}}`,
    vars: [
      v('T', 'үе', 'period', 's'),
      v('m', 'ачааны масс', 'mass', 'kg'),
      v('k', 'пүршний хатуулаг', 'spring constant', 'N/m'),
    ],
    usage: [
      'Пүршинд өлгөсөн ачааны хэлбэлзлийн үеийг олно.',
      'Use for a mass bouncing on a spring.',
    ],
    example: [
      '$m = 0{,}1$ кг, $k = 40$ Н/м: $T = 2\\pi\\sqrt{0{,}0025} = 0{,}1\\pi \\approx 0{,}31$ с.',
      '$m = 0.1$ kg, $k = 40$ N/m: $T = 2\\pi\\sqrt{0.0025} = 0.1\\pi \\approx 0.31$ s.',
    ],
    grades: [10, 11],
  },
  {
    id: 'oscillation-energy',
    name: ['Пүршин дүүжингийн бүтэн энерги', 'Energy of a spring oscillator'],
    latex: tex`E = \frac{k A^2}{2}`,
    vars: [
      v('E', 'бүтэн механик энерги', 'total mechanical energy', 'J'),
      v('k', 'пүршний хатуулаг', 'spring constant', 'N/m'),
      v('A', 'далайц', 'amplitude', 'm'),
    ],
    usage: [
      'Үрэлтгүй хэлбэлзэх системийн энергийг олно.',
      'Use for the energy of an oscillator without friction.',
    ],
    example: [
      '$k = 100$ Н/м, $A = 0{,}1$ м: $E = 100 \\cdot 0{,}01 / 2 = 0{,}5$ Дж.',
      '$k = 100$ N/m, $A = 0.1$ m: $E = 100 \\cdot 0.01 / 2 = 0.5$ J.',
    ],
    grades: [11],
  },
  {
    id: 'wave-speed',
    name: ['Долгионы тархалтын хурд', 'Wave speed'],
    latex: tex`v = \lambda \nu = \frac{\lambda}{T}`,
    vars: [
      v('v', 'долгионы хурд', 'wave speed', 'm/s'),
      v('\\lambda', 'долгионы урт', 'wavelength', 'm'),
      v('\\nu', 'давтамж', 'frequency', 'Hz'),
      v('T', 'үе', 'period', 's'),
    ],
    usage: [
      'Аливаа долгион (дуу, ус, гэрэл)-ы хурд, урт, давтамжийг холбоно.',
      'Links speed, wavelength and frequency for any wave (sound, water, light).',
    ],
    example: [
      'Дуу: $\\lambda = 0{,}68$ м, $\\nu = 500$ Гц бол $v = 0{,}68 \\cdot 500 = 340$ м/с.',
      'Sound with $\\lambda = 0.68$ m and $\\nu = 500$ Hz: $v = 0.68 \\cdot 500 = 340$ m/s.',
    ],
    grades: [9, 11],
  },
  {
    id: 'thomson',
    name: ['Томсоны томьёо (хэлбэлзлийн хүрээ)', "Thomson's formula (LC circuit)"],
    latex: tex`T = 2\pi \sqrt{L C}`,
    vars: [
      v('T', 'цахилгаан хэлбэлзлийн үе', 'period of the oscillation', 's'),
      v('L', 'ороомгийн индукцлэл', 'inductance', 'H'),
      v('C', 'конденсаторын багтаамж', 'capacitance', 'F'),
    ],
    usage: [
      'Ороомог ба конденсатороос тогтсон хүрээний хэлбэлзлийн үеийг олно (радио).',
      'Use for the natural period of a coil-and-capacitor circuit (radio tuning).',
    ],
    example: [
      '$L = 10^{-3}$ Гн, $C = 10^{-9}$ Ф: $T = 2\\pi \\cdot 10^{-6} \\approx 6{,}3 \\cdot 10^{-6}$ с.',
      '$L = 10^{-3}$ H, $C = 10^{-9}$ F: $T = 2\\pi \\times 10^{-6} \\approx 6.3 \\times 10^{-6}$ s.',
    ],
    grades: [11],
  },
])
