import { formulas, tex, v } from './build'

export const optics = formulas('optics', [
  {
    id: 'reflection',
    name: ['Гэрлийн ойлтын хууль', 'Law of reflection'],
    latex: tex`\alpha = \beta`,
    vars: [
      v('\\alpha', 'тусгалын өнцөг', 'angle of incidence'),
      v('\\beta', 'ойлтын өнцөг', 'angle of reflection'),
    ],
    usage: [
      'Толинд ойсон цацрагийн чиглэлийг олно. Өнцгийг нормалаас хэмждэг.',
      'Use to find where a ray goes after a mirror. Angles are measured from the normal.',
    ],
    example: [
      'Цацраг толинд $30^\\circ$ өнцгөөр тусвал $30^\\circ$ өнцгөөр ойно.',
      'A ray hitting a mirror at $30^\\circ$ reflects at $30^\\circ$.',
    ],
    grades: [8],
  },
  {
    id: 'refraction',
    name: ['Гэрлийн хугарлын хууль (Снеллиус)', "Snell's law of refraction"],
    latex: tex`n_1 \sin\alpha = n_2 \sin\gamma`,
    vars: [
      v('n_1', 'эхний орчны хугарлын илтгэгч', 'refractive index of the first medium'),
      v('n_2', 'хоёр дахь орчны хугарлын илтгэгч', 'refractive index of the second medium'),
      v('\\alpha', 'тусгалын өнцөг', 'angle of incidence'),
      v('\\gamma', 'хугарлын өнцөг', 'angle of refraction'),
    ],
    usage: [
      'Гэрэл нэг орчноос нөгөөд ороход хэр хугарахыг олно.',
      'Use to find how much light bends when it enters another material.',
    ],
    example: [
      'Агаараас ус руу ($n = 1{,}33$) $30^\\circ$-аар тусвал $\\sin\\gamma = 0{,}5 / 1{,}33 \\approx 0{,}38$, $\\gamma \\approx 22^\\circ$.',
      'From air into water ($n = 1.33$) at $30^\\circ$: $\\sin\\gamma = 0.5 / 1.33 \\approx 0.38$, so $\\gamma \\approx 22^\\circ$.',
    ],
    grades: [8, 12],
  },
  {
    id: 'refractive-index',
    name: ['Хугарлын үнэмлэхүй илтгэгч', 'Refractive index'],
    latex: tex`n = \frac{c}{v}`,
    vars: [
      v('n', 'хугарлын илтгэгч', 'refractive index'),
      v(
        'c',
        'вакуум дахь гэрлийн хурд ($3 \\cdot 10^8$)',
        'speed of light in vacuum ($3 \\times 10^8$)',
        'm/s',
      ),
      v('v', 'орчин дахь гэрлийн хурд', 'speed of light in the material', 'm/s'),
    ],
    usage: [
      'Орчинд гэрэл хэдэн дахин удааширдгийг харуулна.',
      'Shows how many times slower light travels in a material.',
    ],
    example: [
      'Шилэнд гэрэл $2 \\cdot 10^8$ м/с хурдтай бол $n = 3 \\cdot 10^8 / (2 \\cdot 10^8) = 1{,}5$.',
      'In glass light moves at $2 \\times 10^8$ m/s: $n = 3 \\times 10^8 / (2 \\times 10^8) = 1.5$.',
    ],
    grades: [12],
  },
  {
    id: 'total-internal-reflection',
    name: ['Бүрэн дотоод ойлтын хязгаар өнцөг', 'Critical angle (total internal reflection)'],
    latex: tex`\sin\alpha_0 = \frac{n_2}{n_1}`,
    vars: [
      v('\\alpha_0', 'хязгаар өнцөг', 'critical angle'),
      v('n_1', 'нягт орчны хугарлын илтгэгч', 'index of the denser medium'),
      v('n_2', 'сийрэг орчны хугарлын илтгэгч', 'index of the less dense medium'),
    ],
    usage: [
      'Гэрэл нягт орчноос сийрэг рүү гарахад бүрэн ойж эхлэх өнцгийг олно (оптик шилэн кабель).',
      'Use for light going from a denser to a less dense medium; beyond this angle it all reflects (optical fibres).',
    ],
    example: [
      'Уснаас ($n_1 = 1{,}33$) агаар руу: $\\sin\\alpha_0 = 1 / 1{,}33 \\approx 0{,}75$, $\\alpha_0 \\approx 49^\\circ$.',
      'From water ($n_1 = 1.33$) to air: $\\sin\\alpha_0 = 1 / 1.33 \\approx 0.75$, so $\\alpha_0 \\approx 49^\\circ$.',
    ],
    grades: [12],
  },
  {
    id: 'thin-lens',
    name: ['Нимгэн линзийн томьёо', 'Thin lens equation'],
    latex: tex`\frac{1}{F} = \frac{1}{d} + \frac{1}{f}`,
    vars: [
      v('F', 'линзийн фокусын зай', 'focal length', 'm'),
      v('d', 'биеэс линз хүртэлх зай', 'distance from object to lens', 'm'),
      v('f', 'линзээс дүрс хүртэлх зай', 'distance from lens to image', 'm'),
    ],
    usage: [
      'Линз дүрсийг хаана үүсгэхийг олно. Сарниулагч линз, хуурмаг дүрсийн хувьд $F$ эсвэл $f$ сөрөг байна.',
      'Use to find where a lens forms an image. For a diverging lens or a virtual image, $F$ or $f$ is negative.',
    ],
    example: [
      '$F = 0{,}1$ м, $d = 0{,}3$ м: $1/f = 10 - 3{,}33 = 6{,}67$, $f = 0{,}15$ м.',
      '$F = 0.1$ m, $d = 0.3$ m: $1/f = 10 - 3.33 = 6.67$, so $f = 0.15$ m.',
    ],
    grades: [8, 12],
  },
  {
    id: 'optical-power',
    name: ['Линзийн оптик хүч', 'Optical power of a lens'],
    latex: tex`D = \frac{1}{F}`,
    vars: [v('D', 'оптик хүч', 'optical power', 'dpt'), v('F', 'фокусын зай', 'focal length', 'm')],
    usage: [
      'Нүдний шилний "хүч"-ийг диоптрээр илэрхийлнэ.',
      'Used for glasses; measured in dioptres.',
    ],
    example: [
      '$F = 0{,}25$ м линзийн оптик хүч $D = 1 / 0{,}25 = 4$ дптр.',
      'A lens with $F = 0.25$ m has $D = 1 / 0.25 = 4$ dpt.',
    ],
    grades: [8, 12],
  },
  {
    id: 'magnification',
    name: ['Линзийн өсгөлт', 'Magnification of a lens'],
    latex: tex`\Gamma = \frac{H}{h} = \frac{f}{d}`,
    vars: [
      v('\\Gamma', 'өсгөлт', 'magnification'),
      v('H', 'дүрсийн өндөр', 'image height', 'm'),
      v('h', 'биеийн өндөр', 'object height', 'm'),
      v('f', 'линзээс дүрс хүртэлх зай', 'image distance', 'm'),
      v('d', 'биеэс линз хүртэлх зай', 'object distance', 'm'),
    ],
    usage: [
      'Дүрс биеэсээ хэд дахин том эсвэл жижиг болохыг олно.',
      'Use to find how many times bigger or smaller the image is.',
    ],
    example: [
      '$f = 0{,}15$ м, $d = 0{,}3$ м бол $\\Gamma = 0{,}5$ буюу дүрс 2 дахин жижиг.',
      '$f = 0.15$ m, $d = 0.3$ m: $\\Gamma = 0.5$, so the image is half the size.',
    ],
    grades: [12],
  },
  {
    id: 'diffraction-grating',
    name: ['Дифракцын торын томьёо', 'Diffraction grating'],
    latex: tex`d \sin\varphi = k \lambda`,
    vars: [
      v('d', 'торын үе (зураас хоорондын зай)', 'grating spacing', 'm'),
      v('\\varphi', 'максимумын чиглэлийн өнцөг', 'angle of the bright line'),
      v('k', 'максимумын эрэмбэ (0, 1, 2, …)', 'order of the maximum (0, 1, 2, …)'),
      v('\\lambda', 'гэрлийн долгионы урт', 'wavelength', 'm'),
    ],
    usage: [
      'Тор гэрлийг ямар өнцгөөр гэрэлтэй зураас болгон задлахыг олно.',
      'Use to find the angles of the bright lines made by a grating.',
    ],
    example: [
      '$d = 2 \\cdot 10^{-6}$ м, $\\lambda = 5 \\cdot 10^{-7}$ м, $k = 1$: $\\sin\\varphi = 0{,}25$, $\\varphi \\approx 14{,}5^\\circ$.',
      '$d = 2 \\times 10^{-6}$ m, $\\lambda = 5 \\times 10^{-7}$ m, $k = 1$: $\\sin\\varphi = 0.25$, $\\varphi \\approx 14.5^\\circ$.',
    ],
    grades: [12],
  },
  {
    id: 'light-wave',
    name: ['Гэрлийн долгионы урт ба давтамж', 'Wavelength and frequency of light'],
    latex: tex`c = \lambda \nu`,
    vars: [
      v('c', 'гэрлийн хурд ($3 \\cdot 10^8$)', 'speed of light ($3 \\times 10^8$)', 'm/s'),
      v('\\lambda', 'долгионы урт', 'wavelength', 'm'),
      v('\\nu', 'давтамж', 'frequency', 'Hz'),
    ],
    usage: [
      'Гэрлийн өнгө (долгионы урт)-өөс давтамжийг олно.',
      'Use to get the frequency of light from its wavelength (colour).',
    ],
    example: [
      'Ногоон гэрэл $\\lambda = 5 \\cdot 10^{-7}$ м бол $\\nu = 3 \\cdot 10^8 / (5 \\cdot 10^{-7}) = 6 \\cdot 10^{14}$ Гц.',
      'Green light, $\\lambda = 5 \\times 10^{-7}$ m: $\\nu = 3 \\times 10^8 / (5 \\times 10^{-7}) = 6 \\times 10^{14}$ Hz.',
    ],
    grades: [12],
  },
])
