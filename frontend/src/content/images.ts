/**
 * Seed content for Section 1: physics images by grade.
 * Images are placeholders for now. Real images will come from AWS S3 via the API (Prompt 10).
 * See docs/adding-images.md for how to add images.
 */
import { PLACEHOLDER_H, PLACEHOLDER_W, placeholderSvg } from './placeholder'
import type { Grade, ImageItem, Localized, Topic } from './types'

type Seed = {
  topic: string
  name: Localized
  images: { symbol: string; title: Localized; description: Localized; tags: string[] }[]
}

const SEED: Record<Grade, Seed[]> = {
  6: [
    {
      topic: 'measurement',
      name: { mn: 'Хэмжигдэхүүн ба хэмжилт', en: 'Measurement' },
      images: [
        {
          symbol: 'l = 12 см',
          title: { mn: 'Урт хэмжих', en: 'Measuring length' },
          description: {
            mn: 'Шугамаар уртыг хэмжихдээ нүдээ хуваарийн яг дээр байлгана. Уртын СИ нэгж нь метр (м).',
            en: 'When measuring with a ruler, keep your eye directly above the mark. The SI unit of length is the metre (m).',
          },
          tags: ['шугам', 'урт', 'метр', 'ruler', 'length', 'metre'],
        },
        {
          symbol: 'V = 50 мл',
          title: { mn: 'Эзлэхүүн хэмжих', en: 'Measuring volume' },
          description: {
            mn: 'Хэмжих саваар шингэний эзлэхүүнийг хэмжинэ. Шингэний хотгор гадаргын доод түвшнээр уншина.',
            en: 'A measuring cylinder measures the volume of a liquid. Read it at the bottom of the curved surface (meniscus).',
          },
          tags: ['эзлэхүүн', 'хэмжих сав', 'литр', 'volume', 'cylinder', 'meniscus'],
        },
      ],
    },
    {
      topic: 'states-of-matter',
      name: { mn: 'Бодисын төлөв', en: 'States of matter' },
      images: [
        {
          symbol: '● ○ ·',
          title: { mn: 'Хатуу, шингэн, хий', en: 'Solid, liquid and gas' },
          description: {
            mn: 'Хатуу биед бөөмс нягт байрлаж, байрандаа хэлбэлзэнэ. Шингэнд ойрхон боловч хөдөлгөөнтэй, хийд бие биеэсээ хол, чөлөөтэй хөдөлнө.',
            en: 'In a solid, particles are tightly packed and vibrate in place. In a liquid they are close but move around. In a gas they are far apart and move freely.',
          },
          tags: ['бөөм', 'хатуу', 'шингэн', 'хий', 'particles', 'solid', 'liquid', 'gas'],
        },
        {
          symbol: '❄ → 💧 → ☁',
          title: { mn: 'Төлөв шилжилт', en: 'Changes of state' },
          description: {
            mn: 'Хайлах, ууршах, конденсацлах, хөлдөх үед бодисын төлөв өөрчлөгдөнө. Үүнд дулаан шингээх эсвэл ялгаруулна.',
            en: 'Melting, evaporating, condensing and freezing change the state of a substance. Heat is absorbed or released.',
          },
          tags: ['хайлах', 'ууршах', 'хөлдөх', 'melting', 'evaporation', 'freezing'],
        },
      ],
    },
    {
      topic: 'light-shadow',
      name: { mn: 'Гэрэл ба сүүдэр', en: 'Light and shadows' },
      images: [
        {
          symbol: '☀ ▮ ▓',
          title: { mn: 'Сүүдэр үүсэх нь', en: 'How shadows form' },
          description: {
            mn: 'Гэрэл шулуун замаар тархдаг тул тунгалаг бус биеийн ард гэрэл хүрэхгүй хэсэг буюу сүүдэр үүснэ.',
            en: 'Light travels in straight lines, so an opaque object blocks it and leaves a shadow behind.',
          },
          tags: ['сүүдэр', 'гэрэл', 'shadow', 'light', 'opaque'],
        },
        {
          symbol: '→ → →',
          title: { mn: 'Гэрлийн шулуун тархалт', en: 'Light travels in straight lines' },
          description: {
            mn: 'Гэрлийн цацрагийг чиглэлийг нь заасан сумтай шулуун шугамаар дүрсэлдэг.',
            en: 'We draw light rays as straight lines with arrows that show the direction.',
          },
          tags: ['цацраг', 'гэрэл', 'ray', 'light', 'straight line'],
        },
      ],
    },
  ],
  7: [
    {
      topic: 'motion',
      name: { mn: 'Механик хөдөлгөөн', en: 'Motion' },
      images: [
        {
          symbol: 'v = s / t',
          title: { mn: 'Хурд', en: 'Speed' },
          description: {
            mn: 'Хурд нь туулсан замыг хугацаанд харьцуулсан харьцаа: v = s / t. Нэгж нь м/с.',
            en: 'Speed is distance divided by time: v = s / t. The unit is m/s.',
          },
          tags: ['хурд', 'зам', 'хугацаа', 'speed', 'distance', 'time'],
        },
        {
          symbol: 's(t)',
          title: { mn: 'Зам–хугацааны график', en: 'Distance–time graph' },
          description: {
            mn: 'Шугамын налуу их байх тусам хурд их. Хэвтээ шугам нь бие зогсож байгааг харуулна.',
            en: 'A steeper line means faster motion. A flat line means the object is not moving.',
          },
          tags: ['график', 'хурд', 'graph', 'speed', 'distance-time'],
        },
      ],
    },
    {
      topic: 'forces',
      name: { mn: 'Хүч', en: 'Forces' },
      images: [
        {
          symbol: '↑ N   ↓ mg',
          title: { mn: 'Биед үйлчлэх хүчнүүд', en: 'Forces on an object' },
          description: {
            mn: 'Ширээн дээрх биед хүндийн хүч доош, тулгуурын урвалын хүч дээш үйлчилнэ. Хүчийг ньютоноор (Н) хэмжинэ.',
            en: 'For an object on a table, gravity pulls down and the normal force pushes up. Force is measured in newtons (N).',
          },
          tags: ['хүндийн хүч', 'ньютон', 'gravity', 'normal force', 'newton'],
        },
        {
          symbol: 'F = kx',
          title: { mn: 'Динамометр', en: 'Spring scale' },
          description: {
            mn: 'Пүршний сунилт түүнд үйлчлэх хүчтэй шууд пропорциональ тул динамометрээр хүч хэмждэг.',
            en: "A spring's stretch is proportional to the force on it, so a spring scale can measure force.",
          },
          tags: ['пүрш', 'динамометр', 'spring', 'force meter', 'hooke'],
        },
      ],
    },
    {
      topic: 'pressure',
      name: { mn: 'Даралт', en: 'Pressure' },
      images: [
        {
          symbol: 'p = F / S',
          title: { mn: 'Даралт ба талбай', en: 'Pressure and area' },
          description: {
            mn: 'Даралт нь хүчийг талбайд харьцуулсан харьцаа. Ижил хүч бага талбайд үйлчлэхэд даралт их байна.',
            en: 'Pressure is force divided by area. The same force on a smaller area gives more pressure.',
          },
          tags: ['даралт', 'талбай', 'паскаль', 'pressure', 'area', 'pascal'],
        },
        {
          symbol: 'p = ρgh',
          title: { mn: 'Шингэний даралт', en: 'Pressure in liquids' },
          description: {
            mn: 'Шингэний гүн рүү орох тусам даралт ихэснэ: p = ρgh.',
            en: 'Pressure in a liquid increases with depth: p = ρgh.',
          },
          tags: ['гүн', 'ус', 'даралт', 'depth', 'water', 'pressure'],
        },
      ],
    },
  ],
  8: [
    {
      topic: 'heat',
      name: { mn: 'Дулаан', en: 'Heat' },
      images: [
        {
          symbol: '🔥 → ≈ → ☀',
          title: { mn: 'Дулаан дамжих аргууд', en: 'How heat moves' },
          description: {
            mn: 'Дулаан нь дулаан дамжуулалт, конвекц, цацаргалт гэсэн гурван аргаар дамжина.',
            en: 'Heat moves in three ways: conduction, convection and radiation.',
          },
          tags: [
            'дулаан дамжуулалт',
            'конвекц',
            'цацаргалт',
            'conduction',
            'convection',
            'radiation',
          ],
        },
        {
          symbol: 't °C',
          title: { mn: 'Температур', en: 'Temperature' },
          description: {
            mn: 'Термометр нь температурыг Цельсийн хэмээр (°C) хэмжинэ. Ус 0 °C-д хөлдөж, 100 °C-д буцална.',
            en: 'A thermometer measures temperature in degrees Celsius (°C). Water freezes at 0 °C and boils at 100 °C.',
          },
          tags: ['термометр', 'температур', 'thermometer', 'temperature', 'celsius'],
        },
      ],
    },
    {
      topic: 'work-energy',
      name: { mn: 'Ажил ба энерги', en: 'Work and energy' },
      images: [
        {
          symbol: 'Ep → Ek',
          title: { mn: 'Энергийн хувирал', en: 'Energy changes' },
          description: {
            mn: 'Унаж буй бөмбөгний потенциал энерги аажмаар кинетик энерги болж хувирна.',
            en: 'As a ball falls, its potential energy gradually changes into kinetic energy.',
          },
          tags: ['энерги', 'потенциал', 'кинетик', 'energy', 'potential', 'kinetic'],
        },
        {
          symbol: 'F₁l₁ = F₂l₂',
          title: { mn: 'Хөшүүрэг', en: 'Lever' },
          description: {
            mn: 'Хөшүүргийн тэнцвэрийн нөхцөл: F₁l₁ = F₂l₂. Урт мөр нь бага хүчээр хүнд ачаа өргөх боломж олгоно.',
            en: 'A lever balances when F₁l₁ = F₂l₂. A longer arm lets a small force lift a heavy load.',
          },
          tags: ['хөшүүрэг', 'мөр', 'энгийн механизм', 'lever', 'simple machine'],
        },
      ],
    },
    {
      topic: 'light',
      name: { mn: 'Гэрлийн үзэгдэл', en: 'Light' },
      images: [
        {
          symbol: 'α = β',
          title: { mn: 'Ойлтын хууль', en: 'Law of reflection' },
          description: {
            mn: 'Толинд тусах гэрлийн тусгалын өнцөг ойлтын өнцөгтэй тэнцүү.',
            en: 'For light hitting a mirror, the angle of incidence equals the angle of reflection.',
          },
          tags: ['толь', 'ойлт', 'mirror', 'reflection', 'angle'],
        },
        {
          symbol: 'n₁ → n₂',
          title: { mn: 'Гэрлийн хугарал', en: 'Refraction' },
          description: {
            mn: 'Гэрэл агаараас ус руу ороход хурд нь өөрчлөгдөж, чиглэлээ өөрчилнө.',
            en: 'When light passes from air into water, its speed changes and it bends.',
          },
          tags: ['хугарал', 'ус', 'refraction', 'water', 'bending'],
        },
      ],
    },
  ],
  9: [
    {
      topic: 'electric-current',
      name: { mn: 'Цахилгаан гүйдэл', en: 'Electric current' },
      images: [
        {
          symbol: '⊣|— ⊗',
          title: { mn: 'Энгийн цахилгаан хэлхээ', en: 'A simple circuit' },
          description: {
            mn: 'Батерей, түлхүүр, чийдэнг утсаар холбоход битүү хэлхээ үүсч, гүйдэл гүйнэ.',
            en: 'A battery, a switch and a bulb joined by wires make a closed circuit, so current flows.',
          },
          tags: ['хэлхээ', 'батерей', 'чийдэн', 'circuit', 'battery', 'bulb'],
        },
        {
          symbol: 'I = U / R',
          title: { mn: 'Омын хууль', en: "Ohm's law" },
          description: {
            mn: 'Гүйдлийн хүч хүчдэлтэй шууд, эсэргүүцэлтэй урвуу пропорциональ: I = U / R.',
            en: 'Current is proportional to voltage and inversely proportional to resistance: I = V / R.',
          },
          tags: ['ом', 'гүйдэл', 'хүчдэл', 'эсэргүүцэл', 'ohm', 'current', 'voltage', 'resistance'],
        },
      ],
    },
    {
      topic: 'magnetism',
      name: { mn: 'Соронзон', en: 'Magnetism' },
      images: [
        {
          symbol: 'N ⟶ S',
          title: { mn: 'Соронзон орон', en: 'Magnetic field' },
          description: {
            mn: 'Соронзон орны шугам хойд туйлаас (N) гарч өмнөд туйл (S) руу орно.',
            en: 'Magnetic field lines leave the north pole (N) and enter the south pole (S).',
          },
          tags: ['соронз', 'туйл', 'орон', 'magnet', 'pole', 'field'],
        },
        {
          symbol: '∿∿∿ I',
          title: { mn: 'Цахилгаан соронзон', en: 'Electromagnet' },
          description: {
            mn: 'Ороомгоор гүйдэл гүйхэд соронзон орон үүснэ. Төмөр зүрхэвч орныг хүчтэй болгоно.',
            en: 'Current through a coil creates a magnetic field. An iron core makes it stronger.',
          },
          tags: ['ороомог', 'гүйдэл', 'coil', 'electromagnet', 'iron core'],
        },
      ],
    },
    {
      topic: 'waves-sound',
      name: { mn: 'Долгион ба дуу', en: 'Waves and sound' },
      images: [
        {
          symbol: 'v = λf',
          title: { mn: 'Долгионы шинж чанар', en: 'Parts of a wave' },
          description: {
            mn: 'Долгионы урт λ, далайц A, давтамж f. Долгионы хурд v = λf.',
            en: 'A wave has wavelength λ, amplitude A and frequency f. Wave speed v = λf.',
          },
          tags: ['долгион', 'давтамж', 'далайц', 'wave', 'frequency', 'amplitude', 'wavelength'],
        },
        {
          symbol: '))) 🔊',
          title: { mn: 'Дууны тархалт', en: 'How sound travels' },
          description: {
            mn: 'Дуу нь орчны хэлбэлзлээр тархдаг тул вакуумд тархдаггүй. Агаарт ойролцоогоор 340 м/с хурдтай.',
            en: 'Sound travels as vibrations of a medium, so it cannot cross a vacuum. In air it moves at about 340 m/s.',
          },
          tags: ['дуу', 'хэлбэлзэл', 'вакуум', 'sound', 'vibration', 'vacuum'],
        },
      ],
    },
  ],
  10: [
    {
      topic: 'kinematics',
      name: { mn: 'Кинематик', en: 'Kinematics' },
      images: [
        {
          symbol: 'v(t)',
          title: { mn: 'Хурд–хугацааны график', en: 'Velocity–time graph' },
          description: {
            mn: 'Графикийн налуу нь хурдатгал, график доорх талбай нь шилжилттэй тэнцүү.',
            en: 'The slope of the graph is the acceleration; the area under it is the displacement.',
          },
          tags: ['хурдатгал', 'шилжилт', 'график', 'acceleration', 'displacement', 'graph'],
        },
        {
          symbol: 'y = gt²/2',
          title: { mn: 'Хэвтээ шидэлт', en: 'Projectile motion' },
          description: {
            mn: 'Хэвтээ чиглэлд хурд тогтмол, босоо чиглэлд g хурдатгалтай хөдөлдөг тул зам нь парабол хэлбэртэй.',
            en: 'Horizontal velocity stays constant while the object accelerates downward at g, so the path is a parabola.',
          },
          tags: ['шидэлт', 'парабол', 'projectile', 'parabola', 'gravity'],
        },
      ],
    },
    {
      topic: 'dynamics',
      name: { mn: 'Динамик', en: 'Dynamics' },
      images: [
        {
          symbol: 'F = ma',
          title: { mn: 'Ньютоны II хууль', en: "Newton's second law" },
          description: {
            mn: 'Биеийн хурдатгал түүнд үйлчлэх хүчтэй шууд, масстай урвуу пропорциональ: F = ma.',
            en: "An object's acceleration is proportional to the net force and inversely proportional to its mass: F = ma.",
          },
          tags: ['ньютон', 'хүч', 'масс', 'хурдатгал', 'newton', 'force', 'mass', 'acceleration'],
        },
        {
          symbol: 'F = μN',
          title: { mn: 'Үрэлтийн хүч', en: 'Friction' },
          description: {
            mn: 'Гулсалтын үрэлтийн хүч хөдөлгөөний эсрэг чиглэх ба F = μN.',
            en: 'Sliding friction acts against the motion, and F = μN.',
          },
          tags: ['үрэлт', 'гулсалт', 'friction', 'sliding', 'coefficient'],
        },
      ],
    },
    {
      topic: 'conservation',
      name: { mn: 'Хадгалагдах хуулиуд', en: 'Conservation laws' },
      images: [
        {
          symbol: 'Σp = const',
          title: { mn: 'Импульс хадгалагдах хууль', en: 'Conservation of momentum' },
          description: {
            mn: 'Битүү системд мөргөлдөөний өмнөх ба дараах нийт импульс тэнцүү байна.',
            en: 'In a closed system, total momentum before a collision equals total momentum after.',
          },
          tags: ['импульс', 'мөргөлдөөн', 'momentum', 'collision'],
        },
        {
          symbol: 'Ek + Ep',
          title: { mn: 'Механик энерги хадгалагдах', en: 'Conservation of mechanical energy' },
          description: {
            mn: 'Үрэлтгүй үед дүүжингийн кинетик ба потенциал энергийн нийлбэр тогтмол хэвээр байна.',
            en: "Without friction, a pendulum's kinetic plus potential energy stays constant.",
          },
          tags: ['дүүжин', 'энерги', 'pendulum', 'energy', 'conservation'],
        },
      ],
    },
  ],
  11: [
    {
      topic: 'molecular-physics',
      name: { mn: 'Молекул физик', en: 'Molecular physics' },
      images: [
        {
          symbol: 'pV = νRT',
          title: { mn: 'Хийн даралт', en: 'Gas pressure' },
          description: {
            mn: 'Хийн молекулууд савны ханыг мөргөхөд даралт үүснэ. Идеал хийн төлөвийн тэгшитгэл: pV = νRT.',
            en: 'Gas pressure comes from molecules hitting the container walls. Ideal gas law: pV = nRT.',
          },
          tags: ['хий', 'молекул', 'даралт', 'gas', 'molecules', 'ideal gas'],
        },
        {
          symbol: 'pV = const',
          title: { mn: 'Изотерм процесс', en: 'Isothermal process' },
          description: {
            mn: 'Температур тогтмол үед хийн даралт ба эзлэхүүний үржвэр тогтмол: pV = const.',
            en: 'At constant temperature, the product of pressure and volume is constant: pV = constant.',
          },
          tags: ['изотерм', 'бойль', 'isothermal', 'boyle'],
        },
      ],
    },
    {
      topic: 'electrostatics',
      name: { mn: 'Электростатик', en: 'Electrostatics' },
      images: [
        {
          symbol: 'F = kq₁q₂/r²',
          title: { mn: 'Кулоны хууль', en: "Coulomb's law" },
          description: {
            mn: 'Ижил цэнэгүүд түлхэлцэж, эсрэг цэнэгүүд таталцана. Хүч нь зайн квадраттай урвуу пропорциональ.',
            en: 'Like charges repel and unlike charges attract. The force falls with the square of the distance.',
          },
          tags: ['цэнэг', 'кулон', 'charge', 'coulomb'],
        },
        {
          symbol: '+ ⟶ −',
          title: { mn: 'Цахилгаан орны шугам', en: 'Electric field lines' },
          description: {
            mn: 'Цахилгаан орны шугам эерэг цэнэгээс гарч сөрөг цэнэг рүү орно.',
            en: 'Electric field lines start on positive charges and end on negative charges.',
          },
          tags: ['цахилгаан орон', 'шугам', 'electric field', 'field lines'],
        },
      ],
    },
    {
      topic: 'dc-circuits',
      name: { mn: 'Тогтмол гүйдлийн хэлхээ', en: 'DC circuits' },
      images: [
        {
          symbol: 'R = R₁ + R₂',
          title: { mn: 'Цуваа холболт', en: 'Series circuit' },
          description: {
            mn: 'Цуваа холболтод нийт эсэргүүцэл R = R₁ + R₂ бөгөөд бүх хэсгээр ижил гүйдэл гүйнэ.',
            en: 'In series, total resistance is R = R₁ + R₂ and the same current flows through every part.',
          },
          tags: ['цуваа', 'эсэргүүцэл', 'series', 'resistance'],
        },
        {
          symbol: '1/R = 1/R₁ + 1/R₂',
          title: { mn: 'Зэрэгцээ холболт', en: 'Parallel circuit' },
          description: {
            mn: 'Зэрэгцээ холболтод 1/R = 1/R₁ + 1/R₂ бөгөөд салаа бүр ижил хүчдэлтэй.',
            en: 'In parallel, 1/R = 1/R₁ + 1/R₂ and every branch has the same voltage.',
          },
          tags: ['зэрэгцээ', 'салаа', 'parallel', 'branch'],
        },
      ],
    },
  ],
  12: [
    {
      topic: 'induction',
      name: { mn: 'Цахилгаан соронзон индукц', en: 'Electromagnetic induction' },
      images: [
        {
          symbol: 'ε = −ΔΦ/Δt',
          title: { mn: 'Фарадейн туршлага', en: "Faraday's experiment" },
          description: {
            mn: 'Соронзыг ороомог дотор хөдөлгөхөд соронзон урсгал өөрчлөгдөж, гүйдэл индукцлэгдэнэ.',
            en: 'Moving a magnet inside a coil changes the magnetic flux and induces a current.',
          },
          tags: ['индукц', 'фарадей', 'урсгал', 'induction', 'faraday', 'flux'],
        },
        {
          symbol: '⟳ ~',
          title: { mn: 'Генератор', en: 'Generator' },
          description: {
            mn: 'Соронзон орон дотор эргэлдэх ороомог механик энергийг цахилгаан энерги болгон хувиргана.',
            en: 'A coil rotating in a magnetic field turns mechanical energy into electrical energy.',
          },
          tags: ['генератор', 'хувьсах гүйдэл', 'generator', 'alternating current'],
        },
      ],
    },
    {
      topic: 'wave-optics',
      name: { mn: 'Долгионы оптик', en: 'Wave optics' },
      images: [
        {
          symbol: 'Δd = kλ',
          title: { mn: 'Интерференц', en: 'Interference' },
          description: {
            mn: 'Хоёр уялдаатай долгион давхцахад гэрэл, харанхуй ээлжилсэн судал үүснэ.',
            en: 'When two coherent waves overlap, alternating bright and dark fringes appear.',
          },
          tags: ['интерференц', 'судал', 'interference', 'fringes', 'young'],
        },
        {
          symbol: '▲ 🌈',
          title: { mn: 'Гэрлийн дисперс', en: 'Dispersion of light' },
          description: {
            mn: 'Призм цагаан гэрлийг солонгын өнгүүдэд задална, учир нь өнгө бүр өөр хэмжээгээр хугардаг.',
            en: 'A prism splits white light into rainbow colours because each colour bends by a different amount.',
          },
          tags: ['призм', 'солонго', 'дисперс', 'prism', 'rainbow', 'dispersion'],
        },
      ],
    },
    {
      topic: 'atomic-nuclear',
      name: { mn: 'Атом ба цөмийн физик', en: 'Atomic and nuclear physics' },
      images: [
        {
          symbol: 'p⁺ n⁰ e⁻',
          title: { mn: 'Атомын бүтэц', en: 'Structure of the atom' },
          description: {
            mn: 'Атомын цөмд протон ба нейтрон байх ба цөмийг тойрон электронууд байрлана.',
            en: 'The nucleus contains protons and neutrons; electrons are found around it.',
          },
          tags: ['атом', 'протон', 'нейтрон', 'электрон', 'atom', 'proton', 'neutron', 'electron'],
        },
        {
          symbol: 'N = N₀·2^(−t/T)',
          title: { mn: 'Цацраг идэвхт задрал', en: 'Radioactive decay' },
          description: {
            mn: 'Хагас задралын хугацаа бүрт задраагүй цөмийн тоо хоёр дахин багасна.',
            en: 'After each half-life, the number of undecayed nuclei halves.',
          },
          tags: ['задрал', 'хагас задрал', 'цацраг', 'decay', 'half-life', 'radioactive'],
        },
      ],
    },
  ],
}

// ---------- build typed lists ----------

export const TOPICS: Topic[] = []
export const IMAGES: ImageItem[] = []

for (const [g, seeds] of Object.entries(SEED)) {
  const grade = Number(g) as Grade
  for (const s of seeds) {
    TOPICS.push({ id: s.topic, grade, name: s.name })
    s.images.forEach((img, i) => {
      const id = `${grade}-${s.topic}-${String(i + 1).padStart(2, '0')}`
      IMAGES.push({
        id,
        grade,
        topicId: s.topic,
        title: img.title,
        description: img.description,
        src: placeholderSvg(id, img.symbol, grade),
        width: PLACEHOLDER_W,
        height: PLACEHOLDER_H,
        tags: img.tags,
      })
    })
  }
}
