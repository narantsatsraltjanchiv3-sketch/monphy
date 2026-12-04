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
  /** symbol → generated placeholder; file → real image at /images/<id>.webp (frontend/public/images) */
  images: {
    /** number in the file name (e.g. poster 1.2 → 02); defaults to the position */
    n?: number
    symbol?: string
    file?: { width: number; height: number }
    title: Localized
    description: Localized
    tags: string[]
  }[]
}

const SEED: Record<Grade, Seed[]> = {
  6: [
    {
      topic: 'energy-motion',
      name: { mn: 'Энерги ба хөдөлгөөн', en: 'Energy and motion' },
      images: [
        {
          file: { width: 946, height: 930 },
          title: { mn: 'Энерги ба хөдөлгөөн — постер', en: 'Energy and motion — poster' },
          description: {
            mn: 'Хөдөлж буй бие энергитэй. Сургууль дээр: дүүжингийн хэлбэлзэл, пүршний харимхай энерги, налуу хавтгай ба бөмбөг. Гэртээ: савлуур, бөмбөг ойх, унадаг дугуй. Утсаар: зай хэмжих, алхам тоологч, утасны чичиргээ.',
            en: 'Moving things have energy. At school: a swinging pendulum, elastic energy of a spring, a ball on a ramp. At home: a swing, a bouncing ball, riding a bike. With a phone: measuring distance, a step counter, phone vibration.',
          },
          tags: [
            'энерги',
            'хөдөлгөөн',
            'дүүжин',
            'пүрш',
            'савлуур',
            'energy',
            'motion',
            'pendulum',
            'spring',
          ],
        },
      ],
    },
    {
      topic: 'energy-forms',
      name: { mn: 'Энергийн хэлбэр', en: 'Forms of energy' },
      images: [
        {
          file: { width: 960, height: 918 },
          title: { mn: 'Энергийн хэлбэр — постер', en: 'Forms of energy — poster' },
          description: {
            mn: 'Энерги олон хэлбэртэй: цахилгаан, гэрэл, дулаан, химийн, уян харимхай. Сургууль дээр: батерей чийдэн асаах, ус халаах, жимсний батерей. Гэртээ: данх, хоол хүнс, резин. Утсаар: утас халах, гэрэлтүүлэг, цэнэглэх.',
            en: 'Energy comes in many forms: electrical, light, thermal, chemical and elastic. At school: a battery lighting a bulb, heating water, a fruit battery. At home: a kettle, food, a rubber band. With a phone: the phone warming up, the flashlight, charging.',
          },
          tags: [
            'энергийн хэлбэр',
            'цахилгаан',
            'дулаан',
            'химийн',
            'гэрэл',
            'forms of energy',
            'electrical',
            'thermal',
            'chemical',
            'light',
          ],
        },
      ],
    },
    {
      topic: 'energy-sources',
      name: { mn: 'Энергийн эх үүсвэр', en: 'Energy sources' },
      images: [
        {
          file: { width: 942, height: 910 },
          title: { mn: 'Энергийн эх үүсвэр — постер', en: 'Energy sources — poster' },
          description: {
            mn: 'Энерги хаанаас гардаг вэ? Сургууль дээр: нарны зай, салхин сэнсний загвар, батерей ба хэлхээ. Гэртээ: нарны хавтан, хийн ба түлшний зуух, цахилгаан данх. Утсаар: нарны цэнэглэгч, зөөврийн цэнэглэгч, лити-ион батерей.',
            en: 'Where does energy come from? At school: a solar cell, a model wind turbine, batteries in a circuit. At home: solar panels, a gas stove, an electric kettle. With a phone: a solar charger, a power bank, a lithium-ion battery.',
          },
          tags: [
            'эх үүсвэр',
            'нар',
            'салхи',
            'батерей',
            'түлш',
            'energy sources',
            'solar',
            'wind',
            'battery',
            'fuel',
          ],
        },
      ],
    },
    {
      topic: 'interactions',
      name: { mn: 'Харилцан үйлчлэлийг дүрслэх арга', en: 'Describing interactions' },
      images: [
        {
          file: { width: 920, height: 876 },
          title: {
            mn: 'Харилцан үйлчлэлийг дүрслэх арга — постер',
            en: 'Describing interactions — poster',
          },
          description: {
            mn: 'Хүч бол биетүүдийн харилцан үйлчлэл: түлхэх эсвэл татах. Сургууль дээр: тэрэг түлхэх ба татах, соронзон харилцан үйлчлэл, хүчний чиглэл ба хэмжээ. Гэртээ: ачаа өргөх, бөмбөг өшиглөх, хаалга татах. Утсаар: дэлгэцэнд хүрэх, товч дарах, утасны тавиур.',
            en: 'A force is an interaction between objects: a push or a pull. At school: pushing and pulling a cart, magnets, the direction and size of a force. At home: lifting a box, kicking a ball, pulling a door. With a phone: touching the screen, pressing a button, a phone stand.',
          },
          tags: [
            'харилцан үйлчлэл',
            'хүч',
            'түлхэх',
            'татах',
            'соронз',
            'interaction',
            'force',
            'push',
            'pull',
            'magnet',
          ],
        },
      ],
    },
    {
      topic: 'measuring-force',
      name: { mn: 'Хүчийг хэмжих арга', en: 'Measuring force' },
      images: [
        {
          file: { width: 922, height: 930 },
          title: { mn: 'Хүчийг хэмжих арга — постер', en: 'Measuring force — poster' },
          description: {
            mn: 'Хүчийг ньютоноор (Н) хэмжинэ. Сургууль дээр: пүрштэй динамометр, туухай ба тэнцвэр, үрэлтийн хүч хэмжих. Гэртээ: цахилгаан жин, гар жин, биеийн жин хэмжигч. Утсаар: дэлгэцийн даралт мэдрэгч, хурдатгал мэдрэгч (акселерометр), жин хэмжих апп.',
            en: 'Force is measured in newtons (N). At school: a spring force meter, a balance with weights, measuring friction. At home: a kitchen scale, a hand-held spring scale, a bathroom scale. With a phone: the touch pressure sensor, the accelerometer, a weighing app.',
          },
          tags: [
            'хүч хэмжих',
            'динамометр',
            'ньютон',
            'жин',
            'акселерометр',
            'measuring force',
            'force meter',
            'newton',
            'scale',
            'accelerometer',
          ],
        },
      ],
    },
    {
      topic: 'gravity-mass',
      name: { mn: 'Хүндийн хүч ба масс', en: 'Gravity and mass' },
      images: [
        {
          file: { width: 942, height: 934 },
          title: { mn: 'Хүндийн хүч ба масс — постер', en: 'Gravity and mass — poster' },
          description: {
            mn: 'Масс нь биеийн бодисын хэмжээ (кг), хүндийн хүч нь Дэлхий биеийг татах хүч (Н). Сургууль дээр: масс хэмжих, динамометрээр хүндийн хүч хэмжих, чөлөөт уналт. Гэртээ: жимсний масс, алим унах, хүнд ба хөнгөн ачаа. Утсаар: чиглэл мэдрэгч, утас унах, Дэлхий ба Сарны таталцал.',
            en: 'Mass is how much matter an object has (kg); gravity is the pull of the Earth on it (N). At school: measuring mass, measuring weight with a force meter, free fall. At home: weighing fruit, a falling apple, heavy and light boxes. With a phone: the orientation sensor, a falling phone, gravity on the Earth and the Moon.',
          },
          tags: [
            'хүндийн хүч',
            'масс',
            'жин',
            'чөлөөт уналт',
            'таталцал',
            'gravity',
            'mass',
            'weight',
            'free fall',
            'moon',
          ],
        },
      ],
    },
    {
      topic: 'friction',
      name: { mn: 'Үрэлтийн хүч', en: 'Friction' },
      images: [
        {
          file: { width: 928, height: 926 },
          title: { mn: 'Үрэлтийн хүч — постер', en: 'Friction — poster' },
          description: {
            mn: 'Үрэлт нь хөдөлгөөнийг эсэргүүцэх хүч. Сургууль дээр: өөр гадаргуу дээр чирэх, өнхрөх ба гулсах үрэлт, самбар дээр шохойгоор бичих. Гэртээ: гутлын ул, дугуйн тоормос, гар үрж дулаацуулах. Утсаар: дэлгэц гүйлгэх, халтирдаггүй гэр, утас ширээн дээр гулсах.',
            en: 'Friction is a force that resists motion. At school: dragging on different surfaces, rolling and sliding friction, writing with chalk. At home: shoe soles, bike brakes, rubbing hands to warm them. With a phone: swiping the screen, a non-slip case, a phone sliding on a table.',
          },
          tags: [
            'үрэлт',
            'гулсах',
            'өнхрөх',
            'тоормос',
            'friction',
            'sliding',
            'rolling',
            'brakes',
            'grip',
          ],
        },
      ],
    },
    {
      topic: 'light',
      name: { mn: 'Гэрлийн үзэгдэл', en: 'Light phenomena' },
      images: [
        {
          file: { width: 918, height: 812 },
          title: { mn: 'Гэрлийн үзэгдэл — постер', en: 'Light phenomena — poster' },
          description: {
            mn: 'Гэрэл шулуун тархаж, ойж, хугарна. Сургууль дээр: гэрэл шулуун тархах, толиноос ойх (тусгалын өнцөг = ойлтын өнцөг), гэрлийн хугарал. Гэртээ: сүүдэр үүсэх, толинд дүрс харагдах, цонхоор нарны гэрэл тусах. Утсаар: утасны гэрэл ба сүүдэр, компьютерийн дэлгэц, дэлгэцийн гэрэлтүүлэг.',
            en: 'Light travels in straight lines, reflects and refracts. At school: light in a straight line, reflection in a mirror (angle in = angle out), refraction. At home: shadows, your image in a mirror, sunlight through a window. With a phone: the flashlight and shadows, a computer screen, screen brightness.',
          },
          tags: [
            'гэрэл',
            'сүүдэр',
            'толь',
            'ойлт',
            'хугарал',
            'light',
            'shadow',
            'mirror',
            'reflection',
            'refraction',
          ],
        },
      ],
    },
    {
      topic: 'light-colour',
      name: { mn: 'Гэрлийн өнгө', en: 'Colours of light' },
      images: [
        {
          file: { width: 974, height: 542 },
          title: { mn: 'Гэрлийн өнгө — постер', en: 'Colours of light — poster' },
          description: {
            mn: 'Цагаан гэрэл олон өнгөнөөс тогтоно. Сургууль дээр: призмээр гэрэл задрах, өнгөт гэрэл холих, Ньютоны өнгөт хүрд. Гэртээ: ус ба нарны солонго, CD дискний солонго, өнгөт шил ба шүүлтүүр. Утсаар: дэлгэцийн RGB пиксел, дэлгэцийн өнгө, өнгөний тохиргоо.',
            en: "White light is made of many colours. At school: a prism splitting light, mixing coloured lights, Newton's colour wheel. At home: a rainbow from water, colours on a CD, coloured glass and filters. With a phone: RGB pixels on the screen, screen colour, colour settings.",
          },
          tags: ['өнгө', 'призм', 'солонго', 'RGB', 'colour', 'color', 'prism', 'rainbow', 'pixel'],
        },
      ],
    },
  ],
  7: [
    {
      topic: 'measurement',
      name: { mn: 'Хэмжилт', en: 'Measurement' },
      images: [
        {
          n: 2,
          file: { width: 1600, height: 381 },
          title: { mn: '1.2 Массыг хэмжих', en: '1.2 Measuring mass' },
          description: {
            mn: 'Массыг килограммаар (кг) хэмжинэ. Лабораторид: туухайтай тэнцүү мөрт жин. Гал тогоонд: цахилгаан жингээр алим жигнэх. Төхөөрөмж дээр: жингийн загвар апп.',
            en: 'Mass is measured in kilograms (kg). In the lab: a balance with weights. In the kitchen: weighing apples on a digital scale. On a device: a balance simulation app.',
          },
          tags: ['масс', 'жин', 'килограмм', 'туухай', 'mass', 'balance', 'scale', 'kilogram'],
        },
        {
          n: 3,
          file: { width: 1584, height: 672 },
          title: { mn: '1.3 Хугацааг хэмжих', en: '1.3 Measuring time' },
          description: {
            mn: 'Хугацааг секундээр (с) хэмжинэ. Лабораторид: секундомер ба дүүжингийн хэлбэлзэл. Гэртээ: нарны цаг. Төхөөрөмж дээр: орчин үеийн цаг хэмжигч, секундомер.',
            en: 'Time is measured in seconds (s). In the lab: a stopwatch and a swinging pendulum. At home: a sundial. On a device: modern timers and stopwatches.',
          },
          tags: [
            'хугацаа',
            'секунд',
            'секундомер',
            'цаг',
            'дүүжин',
            'time',
            'second',
            'stopwatch',
            'clock',
            'sundial',
          ],
        },
        {
          n: 4,
          file: { width: 1584, height: 672 },
          title: { mn: '1.4 Эзлэхүүнийг хэмжих', en: '1.4 Measuring volume' },
          description: {
            mn: 'Эзлэхүүнийг куб метр (м³), литр (л) эсвэл миллилитрээр (мл) хэмжинэ. Лабораторид: хэмжих цилиндр. Гал тогоонд: хуваарьтай хэмжих аяга. Төхөөрөмж дээр: цахим хэмжүүр.',
            en: 'Volume is measured in cubic metres (m³), litres (L) or millilitres (mL). In the lab: a measuring cylinder. In the kitchen: a measuring jug. On a device: a digital measuring tool.',
          },
          tags: [
            'эзлэхүүн',
            'литр',
            'миллилитр',
            'хэмжих цилиндр',
            'volume',
            'litre',
            'millilitre',
            'measuring cylinder',
          ],
        },
        {
          n: 5,
          file: { width: 1584, height: 672 },
          title: { mn: '1.5 Нягтыг хэмжих', en: '1.5 Measuring density' },
          description: {
            mn: 'Нягт нь масс ба эзлэхүүний харьцаа: ρ = m / V (кг/м³ эсвэл г/см³). Лабораторид: биеийг жинлээд, эзлэхүүнийг усаар хэмжинэ. Гал тогоонд: ус ба тосыг харьцуулах. Төхөөрөмж дээр: нягтын тоолуур, материал таних. Усны нягт 1 г/мл.',
            en: 'Density is mass divided by volume: ρ = m / V (kg/m³ or g/cm³). In the lab: weigh an object, then measure its volume with water. In the kitchen: compare water and oil. On a device: a density calculator that identifies materials. Water has a density of 1 g/mL.',
          },
          tags: ['нягт', 'масс', 'эзлэхүүн', 'тос', 'density', 'mass', 'volume', 'oil'],
        },
      ],
    },
    {
      topic: 'magnetism',
      name: { mn: 'Соронзон', en: 'Magnetism' },
      images: [
        {
          n: 1,
          file: { width: 1584, height: 672 },
          title: { mn: '2.1 Соронзны шинж чанар', en: '2.1 Properties of magnets' },
          description: {
            mn: 'Соронз хойд (N) ба өмнөд (S) туйлтай. Ижил туйлууд түлхэлцэж, эсрэг туйлууд таталцана. Соронз төмөр, никель, кобальтыг татна. Лабораторид: туйлын туршилт. Гэртээ: хөргөгчний соронз. Төхөөрөмж дээр: соронзон орны апп ба мэдрэгч.',
            en: 'A magnet has a north (N) and a south (S) pole. Like poles repel and unlike poles attract. Magnets attract iron, nickel and cobalt. In the lab: testing the poles. At home: fridge magnets. On a device: a magnetic field app and sensor.',
          },
          tags: ['соронз', 'туйл', 'таталцах', 'түлхэлцэх', 'magnet', 'pole', 'attract', 'repel'],
        },
        {
          n: 2,
          file: { width: 1584, height: 672 },
          title: { mn: '2.2 Гүйдлийн соронзон шинж', en: '2.2 Magnetic effect of a current' },
          description: {
            mn: 'Гүйдэл гүйж буй дамжуулагчийн эргэн тойронд соронзон орон үүснэ. Лабораторид: ороомог, луужин ба төмрийн үртэс. Гэртээ: индукцийн плитка. Төхөөрөмж дээр: соронзон орны шугамын загварчлал.',
            en: 'A wire carrying a current has a magnetic field around it. In the lab: a coil, a compass and iron filings. At home: an induction cooktop. On a device: a simulation of the magnetic field lines.',
          },
          tags: [
            'гүйдэл',
            'соронзон орон',
            'ороомог',
            'луужин',
            'current',
            'magnetic field',
            'coil',
            'compass',
          ],
        },
        {
          n: 3,
          file: { width: 1584, height: 672 },
          title: { mn: '2.3 Цахилгаан соронзон', en: '2.3 Electromagnets' },
          description: {
            mn: 'Төмөр зүрхэвчтэй ороомгоор гүйдэл гүйлгэхэд цахилгаан соронз үүснэ. Гүйдлийг таслахад соронзон чанар алга болно. Лабораторид: цахилгаан соронз хийх. Гэртээ: чанга яригчийн ороомог. Төхөөрөмж дээр: реле ба загварчлал.',
            en: 'A current through a coil with an iron core makes an electromagnet. Switch the current off and the magnetism disappears. In the lab: building an electromagnet. At home: the coil in a speaker. On a device: a relay and a simulation.',
          },
          tags: [
            'цахилгаан соронз',
            'ороомог',
            'чанга яригч',
            'реле',
            'electromagnet',
            'coil',
            'speaker',
            'relay',
          ],
        },
      ],
    },
    {
      topic: 'sound',
      name: { mn: 'Дуу авиа', en: 'Sound' },
      images: [
        {
          n: 1,
          file: { width: 1584, height: 672 },
          title: { mn: '3.1 Дуу авиа үүсэх', en: '3.1 How sound is made' },
          description: {
            mn: 'Дуу авиа нь биеийн хэлбэлзлээс үүснэ. Лабораторид: камертоныг цохиход бөмбөлөг үсэрнэ. Гал тогоонд: устай шилэн савыг цохих. Төхөөрөмж дээр: дууны долгионыг харуулах апп.',
            en: 'Sound is made by vibrating objects. In the lab: a struck tuning fork makes a ball bounce. In the kitchen: tapping glass jars with water. On a device: an app that shows the sound wave.',
          },
          tags: [
            'дуу',
            'хэлбэлзэл',
            'камертон',
            'долгион',
            'sound',
            'vibration',
            'tuning fork',
            'wave',
          ],
        },
        {
          n: 2,
          file: { width: 1584, height: 672 },
          title: { mn: '3.2 Дууны үүсгүүр', en: '3.2 Sources of sound' },
          description: {
            mn: 'Хэлбэлзэж буй аливаа бие дууны үүсгүүр болно: хонх, бөмбөр, камертон, гитарын утас, чанга яригч. Гэртээ: данх, резинэн утастай хайрцаг. Төхөөрөмж дээр: давтамжийг герцээр (Гц) хэмжих.',
            en: 'Anything that vibrates is a source of sound: a bell, a drum, a tuning fork, a guitar string, a speaker. At home: a kettle, a box with rubber bands. On a device: measuring frequency in hertz (Hz).',
          },
          tags: [
            'дууны үүсгүүр',
            'хонх',
            'бөмбөр',
            'давтамж',
            'герц',
            'sound source',
            'bell',
            'drum',
            'frequency',
            'hertz',
          ],
        },
        {
          n: 3,
          file: { width: 1584, height: 672 },
          title: { mn: '3.3 Дуу тархах', en: '3.3 How sound travels' },
          description: {
            mn: 'Дуу хатуу, шингэн, хийн орчинд тархдаг боловч вакуумд тархдаггүй. Агаарт ойролцоогоор 340 м/с хурдтай. Лабораторид: агааргүй бүрхүүл доорх хонх. Гэртээ: лаазан утас. Төхөөрөмж дээр: дууны тархалтын загвар.',
            en: 'Sound travels through solids, liquids and gases, but not through a vacuum. In air it moves at about 340 m/s. In the lab: a bell inside a vacuum jar. At home: a tin-can telephone. On a device: a model of how sound travels.',
          },
          tags: [
            'дуу тархах',
            'вакуум',
            'орчин',
            '340 м/с',
            'sound travels',
            'vacuum',
            'medium',
            'speed of sound',
          ],
        },
        {
          n: 4,
          file: { width: 1584, height: 672 },
          title: { mn: '3.4 Дуу хүлээн авагч', en: '3.4 Receiving sound' },
          description: {
            mn: 'Дууг чих болон микрофон хүлээн авна. Лабораторид: чихний загвар, микрофон ба осциллограф. Гэртээ: сонсголын аппарат. Төхөөрөмж дээр: микрофон ба чихний бүтцийг харуулах апп.',
            en: 'Sound is received by the ear and by microphones. In the lab: a model ear, a microphone and an oscilloscope. At home: a hearing aid. On a device: an app showing a microphone and the parts of the ear.',
          },
          tags: [
            'чих',
            'микрофон',
            'сонсгол',
            'осциллограф',
            'ear',
            'microphone',
            'hearing',
            'oscilloscope',
          ],
        },
        {
          n: 5,
          file: { width: 1024, height: 443 },
          title: { mn: '3.5 Дууг хэмжих', en: '3.5 Measuring sound' },
          description: {
            mn: 'Дууны чангыг децибелээр (дБ) хэмжинэ. Лабораторид: осциллограф ба дууны түвшин хэмжигч. Гал тогоонд: холигчийн чимээ ойролцоогоор 80 дБ. Төхөөрөмж дээр: дуу хэмжих апп.',
            en: 'Loudness is measured in decibels (dB). In the lab: an oscilloscope and a sound level meter. In the kitchen: a blender is about 80 dB. On a device: a sound meter app.',
          },
          tags: [
            'дуу хэмжих',
            'децибел',
            'чанга',
            'осциллограф',
            'measuring sound',
            'decibel',
            'loudness',
            'sound level meter',
          ],
        },
      ],
    },
  ],
  8: [
    {
      topic: 'pressure',
      name: { mn: 'Даралт ба хөшүүрэг', en: 'Pressure and levers' },
      images: [
        {
          n: 1,
          file: { width: 1535, height: 672 },
          title: { mn: '1.1 Хатуу биеийн даралт', en: '1.1 Pressure of solids' },
          description: {
            mn: 'Даралт нь гадаргууд перпендикуляр үйлчлэх хүчийг талбайд харьцуулсан хэмжигдэхүүн: p = F / S, нэгж нь паскаль (Па). Ижил хүч бага талбайд их даралт үүсгэнэ. Лабораторид: хөөсөн дээр тавьсан блокууд. Гал тогоонд: хурц хутгаар зүсэх. Төхөөрөмж дээр: даралтын загварчлал.',
            en: 'Pressure is the force on a surface divided by its area: p = F / A, measured in pascals (Pa). The same force on a smaller area gives more pressure. In the lab: blocks pressing into sponge. In the kitchen: cutting with a sharp knife. On a device: a pressure simulation.',
          },
          tags: ['даралт', 'хатуу бие', 'талбай', 'паскаль', 'pressure', 'solid', 'area', 'pascal'],
        },
        {
          n: 2,
          file: { width: 1535, height: 672 },
          title: { mn: '1.2 Шингэн ба хийн даралт', en: '1.2 Pressure in liquids and gases' },
          description: {
            mn: 'Шингэний даралт гүн рүү ихэснэ: p = ρgh. Хий ч гэсэн даралт үүсгэдэг (агаар мандлын даралт). Лабораторид: нүхтэй лонхноос ус цацрах, манометр. Гал тогоонд: сорогчоор ундаа сорох. Төхөөрөмж дээр: даралт мэдрэгч ба загварчлал.',
            en: 'Pressure in a liquid increases with depth: p = ρgh. Gases also exert pressure (air pressure). In the lab: water jets from holes in a bottle, a manometer. In the kitchen: drinking through a straw. On a device: a pressure sensor and simulation.',
          },
          tags: [
            'шингэний даралт',
            'хийн даралт',
            'агаар мандлын даралт',
            'манометр',
            'liquid pressure',
            'gas pressure',
            'air pressure',
            'manometer',
          ],
        },
        {
          n: 3,
          file: { width: 1535, height: 672 },
          title: { mn: '1.3 Хөшүүргийн эргэх шалтгаан', en: '1.3 Why levers turn' },
          description: {
            mn: 'Хөшүүрэг хүчний моментын тэнцвэрээр ажиллана: F₁·d₁ = F₂·d₂. Урт мөр нь бага хүчээр их ачаа өргөх боломж олгоно. Лабораторид: ачаатай хөшүүргийн тэнцвэр. Гал тогоонд: самар хагалагч. Төхөөрөмж дээр: хөшүүргийн тэнцвэрийн загварчлал.',
            en: 'A lever balances when the turning effects (moments) are equal: F₁·d₁ = F₂·d₂. A longer arm lets a small force move a large load. In the lab: balancing weights on a lever. In the kitchen: a nutcracker. On a device: a lever balance simulation.',
          },
          tags: [
            'хөшүүрэг',
            'момент',
            'тэнцвэр',
            'мөр',
            'lever',
            'moment',
            'balance',
            'nutcracker',
          ],
        },
      ],
    },
    {
      topic: 'motion-energy',
      name: { mn: 'Хөдөлгөөн, ажил ба энерги', en: 'Motion, work and energy' },
      images: [
        {
          n: 1,
          file: { width: 1535, height: 672 },
          title: { mn: '2.1 Жигд хөдөлгөөн', en: '2.1 Uniform motion' },
          description: {
            mn: 'Жигд хөдөлгөөнд бие тэнцүү хугацаанд тэнцүү зам туулна: v = s / t. Лабораторид: мэдрэгчтэй замаар тэрэг хөдлөх. Гэртээ: робот тоос сорогчийн хурдыг метр ба секундомероор хэмжих. Төхөөрөмж дээр: зам–хугацааны график.',
            en: 'In uniform motion an object covers equal distances in equal times: v = s / t. In the lab: a cart on a track with sensors. At home: timing a robot vacuum over a measured distance. On a device: a distance–time graph.',
          },
          tags: [
            'жигд хөдөлгөөн',
            'хурд',
            'зам',
            'хугацаа',
            'uniform motion',
            'speed',
            'distance',
            'time',
          ],
        },
        {
          n: 2,
          file: { width: 1535, height: 672 },
          title: { mn: '2.2 Жигд хувьсах хөдөлгөөн', en: '2.2 Uniformly accelerated motion' },
          description: {
            mn: 'Хурд тэнцүү хугацаанд тэнцүү хэмжээгээр өөрчлөгдвөл жигд хувьсах хөдөлгөөн: a = (v − v₀) / t. Лабораторид: налуу замаар гулсах тэрэг. Гал тогоонд: алим унах хугацааг утсаар хэмжих. Төхөөрөмж дээр: хурд–хугацааны график.',
            en: 'When velocity changes by equal amounts in equal times, the motion is uniformly accelerated: a = (v − v₀) / t. In the lab: a cart rolling down a slope. In the kitchen: timing a falling apple with a phone. On a device: a velocity–time graph.',
          },
          tags: [
            'жигд хувьсах',
            'хурдатгал',
            'хурд',
            'график',
            'acceleration',
            'velocity',
            'graph',
            'uniformly accelerated',
          ],
        },
        {
          n: 3,
          file: { width: 1535, height: 672 },
          title: { mn: '2.3 Механик энерги', en: '2.3 Mechanical energy' },
          description: {
            mn: 'Механик энерги нь потенциал (Eп = mgh) ба кинетик (Eк = mv²/2) энергийн нийлбэр. Өндөрт байх тусам потенциал энерги их. Лабораторид: муруй замаар өнхрөх бөмбөлөг. Гал тогоонд: өөр өөр өндрийн тавиур дээрх эд зүйл. Төхөөрөмж дээр: скейтбордын энергийн загварчлал.',
            en: 'Mechanical energy is potential energy (Eₚ = mgh) plus kinetic energy (Eₖ = mv²/2). The higher an object, the more potential energy it has. In the lab: a ball rolling down a curved track. In the kitchen: things on shelves at different heights. On a device: a skate-park energy simulation.',
          },
          tags: [
            'механик энерги',
            'потенциал энерги',
            'кинетик энерги',
            'өндөр',
            'mechanical energy',
            'potential energy',
            'kinetic energy',
            'height',
          ],
        },
        {
          n: 4,
          file: { width: 1535, height: 672 },
          title: { mn: '2.4 Механик ажил, чадал', en: '2.4 Work and power' },
          description: {
            mn: 'Механик ажил A = F·s (жоуль, Дж), чадал нь нэгж хугацаанд хийсэн ажил N = A / t (ватт, Вт). Лабораторид: динамометрээр блок чирэх, секундомер. Гэртээ: ачаа өргөх. Төхөөрөмж дээр: өргөгч кран ба ажил, чадлын загварчлал.',
            en: 'Work is force times distance: A = F·s (joules, J). Power is work done per second: N = A / t (watts, W). In the lab: pulling a block with a force meter and a stopwatch. At home: lifting a box of groceries. On a device: a crane simulation showing work and power.',
          },
          tags: ['механик ажил', 'чадал', 'жоуль', 'ватт', 'work', 'power', 'joule', 'watt'],
        },
      ],
    },
    {
      topic: 'electricity',
      name: { mn: 'Цахилгаан ба соронзон', en: 'Electricity and magnetism' },
      images: [
        {
          n: 1,
          file: { width: 1535, height: 672 },
          title: { mn: '3.1 Цахилгаанжих үзэгдэл', en: '3.1 Static electricity' },
          description: {
            mn: 'Биеийг үрэхэд цэнэг шилжиж цахилгаанжина. Ижил цэнэгүүд түлхэлцэж, эсрэг цэнэгүүд таталцана. Лабораторид: ноосоор үрсэн саваа ба электроскоп. Гэртээ: үрсэн самнаар усны урсгалыг хазайлгах. Байгальд: аянга цахилгаан.',
            en: 'Rubbing objects moves charge and makes them electrically charged. Like charges repel, unlike charges attract. In the lab: a rod rubbed with wool and an electroscope. At home: a rubbed comb bending a stream of water. In nature: lightning.',
          },
          tags: [
            'цахилгаанжих',
            'цэнэг',
            'электроскоп',
            'аянга',
            'static electricity',
            'charge',
            'electroscope',
            'lightning',
          ],
        },
        {
          n: 2,
          file: { width: 1535, height: 672 },
          title: { mn: '3.2 Цахилгаан хэлхээ', en: '3.2 Electric circuits' },
          description: {
            mn: 'Цахилгаан хэлхээ нь гүйдлийн үүсгэвэр, дамжуулагч, түлхүүр ба хэрэглэгчээс тогтоно. Хэлхээ битүү үед гүйдэл гүйнэ. Лабораторид: батерей, чийдэн, түлхүүр, амперметр. Гал тогоонд: цахилгаан данх. Төхөөрөмж дээр: компьютерийн эх хавтан.',
            en: 'An electric circuit has a power source, wires, a switch and a device. Current flows only when the circuit is closed. In the lab: a battery, bulb, switch and ammeter. In the kitchen: an electric kettle. On a device: a computer motherboard.',
          },
          tags: [
            'цахилгаан хэлхээ',
            'гүйдэл',
            'батерей',
            'чийдэн',
            'electric circuit',
            'current',
            'battery',
            'bulb',
          ],
        },
        {
          n: 3,
          file: { width: 1535, height: 672 },
          title: { mn: '3.3 Гүйдлийн соронзон шинж', en: '3.3 Magnetic effect of a current' },
          description: {
            mn: 'Гүйдэл гүйж буй ороомог соронз шиг төмрийг татна; гүйдлийг таслахад зогсоно. Лабораторид: цахилгаан соронзоор хавчаар татах, луужин. Гал тогоонд: индукцийн плитка. Төхөөрөмж дээр: утасны утасгүй цэнэглэгч.',
            en: 'A coil carrying a current attracts iron like a magnet, and stops when the current is switched off. In the lab: an electromagnet picking up paper clips, a compass. In the kitchen: an induction cooktop. On a device: a wireless phone charger.',
          },
          tags: [
            'цахилгаан соронз',
            'гүйдэл',
            'индукц',
            'утасгүй цэнэглэгч',
            'electromagnet',
            'current',
            'induction',
            'wireless charger',
          ],
        },
      ],
    },
    {
      topic: 'energy',
      name: { mn: 'Энерги ба түүний хувирал', en: 'Energy and its changes' },
      images: [
        {
          n: 1,
          file: { width: 1535, height: 672 },
          title: { mn: '4.1 Бидэнд энерги хэрэгтэй юу?', en: '4.1 Why do we need energy?' },
          description: {
            mn: 'Энерги нь ажил хийх чадвар бөгөөд нэг хэлбэрээс нөгөөд хувирна. Лабораторид: гар генератороор чийдэн, сэнс ажиллуулах. Гэртээ: хоол хүнс биеийн энерги болно. Байгальд: салхин ба нарны цахилгаан станц, гэр дэх нарны хавтан.',
            en: 'Energy is the ability to do work, and it changes from one form to another. In the lab: a hand generator powering a lamp and a fan. At home: food gives our bodies energy. Outdoors: wind turbines, solar panels and a ger with its own solar panel.',
          },
          tags: [
            'энерги',
            'генератор',
            'нар',
            'салхи',
            'хоол',
            'energy',
            'generator',
            'solar',
            'wind',
            'food',
          ],
        },
        {
          n: 2,
          file: { width: 1376, height: 768 },
          title: {
            mn: '4.2 Энерги зөөгдөх ба нөөцлөгдөх',
            en: '4.2 Transferring and storing energy',
          },
          description: {
            mn: 'Энерги нэг биеэс нөгөөд зөөгдөж, янз бүрийн хэлбэрээр нөөцлөгдөнө. Лабораторид: чавх (уян харимхай энерги), Ньютоны савлуур. Гал тогоонд: термос дулааныг хадгалах, батерей цэнэглэх. Төхөөрөмж дээр: гибрид машины хөдөлгүүр ба батерей.',
            en: 'Energy can move from one object to another and be stored in different forms. In the lab: a slingshot (elastic energy) and Newton’s cradle. In the kitchen: a thermos keeping heat, charging batteries. On a device: the engine and battery of a hybrid car.',
          },
          tags: [
            'энерги зөөгдөх',
            'нөөцлөх',
            'термос',
            'батерей',
            'гибрид',
            'energy transfer',
            'energy storage',
            'thermos',
            'battery',
            'hybrid',
          ],
        },
        {
          n: 3,
          file: { width: 1376, height: 768 },
          title: { mn: '4.3 Энерги үр ашиггүй хэлбэрт шилжих', en: '4.3 Wasted energy' },
          description: {
            mn: 'Энерги хувирах бүрт нэг хэсэг нь ихэвчлэн дулаан болж үр ашиггүй алдагдана. Лабораторид: улайсах чийдэн гэрлээс гадна дулаан ялгаруулна. Гал тогоонд: данхны уур. Төхөөрөмж дээр: цэнэглэгч залгаатай орхиход цахилгаан дэмий зарцуулагдана.',
            en: 'Every time energy changes form, some of it is usually wasted, mostly as heat. In the lab: a filament bulb gives off heat as well as light. In the kitchen: steam escaping from a kettle. On a device: a charger left plugged in still uses electricity.',
          },
          tags: [
            'үр ашиг',
            'алдагдал',
            'дулаан',
            'чийдэн',
            'efficiency',
            'wasted energy',
            'heat',
            'bulb',
          ],
        },
        {
          n: 4,
          file: { width: 1408, height: 768 },
          title: { mn: '4.4 Дулааны энерги', en: '4.4 Thermal energy' },
          description: {
            mn: 'Дулааны энерги нь бөөмсийн хөдөлгөөний энерги; халахад бөөмс хурдан хөдөлнө. Дулаан дамжуулалтаар шилждэг: металл сайн дамжуулна, мод ба хуванцар нь тусгаарлагч. Лабораторид: спиртэн дэн дээр ус халаах. Гал тогоонд: хайруулын таваг. Төхөөрөмж дээр: утасны батерей халах.',
            en: 'Thermal energy is the energy of moving particles; heating makes them move faster. It spreads by conduction: metals conduct heat well, wood and plastic are insulators. In the lab: heating water over a burner. In the kitchen: a frying pan. On a device: a phone battery getting warm.',
          },
          tags: [
            'дулааны энерги',
            'дулаан дамжуулалт',
            'тусгаарлагч',
            'бөөм',
            'thermal energy',
            'conduction',
            'insulator',
            'particles',
          ],
        },
      ],
    },
  ],
  9: [
    {
      topic: 'heat',
      name: { mn: 'Бодис ба дулаан', en: 'Matter and heat' },
      images: [
        {
          n: 1,
          file: { width: 1376, height: 768 },
          title: { mn: '1.1 Бодисын төлөв байдал', en: '1.1 States of matter' },
          description: {
            mn: 'Бодис хатуу, шингэн, хий гэсэн гурван төлөвтэй. Лабораторид: хуурай мөс (хатуу CO₂) шууд хий болж хувирна. Гал тогоонд: шоколад хайлах, хийжүүлсэн ундааны бөмбөлөг. Төхөөрөмж дээр: бодисын төлөвийг харуулах апп.',
            en: 'Matter exists as a solid, a liquid or a gas. In the lab: dry ice (solid CO₂) turns straight into gas. In the kitchen: chocolate melting, bubbles in a fizzy drink. On a device: an app showing the states of matter.',
          },
          tags: [
            'бодисын төлөв',
            'хатуу',
            'шингэн',
            'хий',
            'хуурай мөс',
            'states of matter',
            'solid',
            'liquid',
            'gas',
            'dry ice',
          ],
        },
        {
          n: 2,
          file: { width: 1376, height: 768 },
          title: {
            mn: '1.2 Температур, дулааны хөдөлгөөн, дулааны энерги',
            en: '1.2 Temperature, thermal motion and thermal energy',
          },
          description: {
            mn: 'Температур өндөр байх тусам бөөмс хурдан хөдөлнө. Лабораторид: колбыг халаахад агаар тэлж бөмбөлөг томорно. Гал тогоонд: будаг халуун усанд хурдан, хүйтэн усанд удаан тархана (диффуз). Хөргөгч доторх дулааныг гадагшлуулж температурыг бууруулна.',
            en: 'The higher the temperature, the faster the particles move. In the lab: heating a flask makes the air expand and inflate a balloon. In the kitchen: ink spreads fast in hot water and slowly in cold water (diffusion). A fridge removes heat from inside to keep it cold.',
          },
          tags: [
            'температур',
            'дулааны хөдөлгөөн',
            'бөөм',
            'диффуз',
            'хөргөгч',
            'temperature',
            'thermal motion',
            'particles',
            'diffusion',
            'refrigerator',
          ],
        },
        {
          n: 3,
          file: { width: 1584, height: 672 },
          title: { mn: '1.3 Дулаан шилжилт', en: '1.3 Heat transfer' },
          description: {
            mn: 'Дулаан гурван аргаар шилжинэ: дулаан дамжуулалт, конвекц, цацаргалт. Лабораторид: радиатор металлаар дулаан дамжуулна. Гал тогоонд: тогоон доторх усны конвекц — халуун ус дээшилж, хүйтэн ус доошилно. Гал ба Нар инфраулаан цацрагаар дулаан цацаргана.',
            en: 'Heat moves in three ways: conduction, convection and radiation. In the lab: a radiator conducts heat through metal. In the kitchen: convection in a pot — hot water rises, cold water sinks. A fire and the Sun give off heat as infrared radiation.',
          },
          tags: [
            'дулаан шилжилт',
            'дулаан дамжуулалт',
            'конвекц',
            'цацаргалт',
            'heat transfer',
            'conduction',
            'convection',
            'radiation',
            'infrared',
          ],
        },
      ],
    },
    {
      topic: 'fields',
      name: { mn: 'Соронзон ба цахилгаан орон', en: 'Magnetic and electric fields' },
      images: [
        {
          n: 1,
          file: { width: 1456, height: 736 },
          title: { mn: '2.1 Соронзон орон', en: '2.1 Magnetic field' },
          description: {
            mn: 'Соронз ба гүйдэлтэй дамжуулагчийн эргэн тойронд соронзон орон үүснэ. Лабораторид: хадаас ороосон цахилгаан соронз хавчаар татна. Гэртээ: хөргөгчний тогтмол соронз. Төхөөрөмж дээр: утасгүй цэнэглэгчийн ороомгийн соронзон орон утсанд гүйдэл үүсгэнэ.',
            en: 'There is a magnetic field around magnets and around wires carrying a current. In the lab: an electromagnet made from a nail picks up paper clips. At home: permanent magnets on a fridge. On a device: the magnetic field of a wireless charger’s coil makes a current in the phone.',
          },
          tags: [
            'соронзон орон',
            'цахилгаан соронз',
            'утасгүй цэнэглэгч',
            'magnetic field',
            'electromagnet',
            'wireless charger',
          ],
        },
        {
          n: 2,
          file: { width: 950, height: 420 },
          title: {
            mn: '2.2 Цахилгаанжих ба цахилгаан орон',
            en: '2.2 Static electricity and electric fields',
          },
          description: {
            mn: 'Үрэлтээр бие цахилгаанжиж, түүний эргэн тойронд цахилгаан орон үүснэ. Лабораторид: электроскоп ба электрофорын машин. Гэртээ: үсэнд үрсэн бөмбөлөг үсийг татна. Төхөөрөмж дээр: агаар цэвэршүүлэгч цэнэгтэй тоосыг цахилгаан орноор барина.',
            en: 'Rubbing charges an object and creates an electric field around it. In the lab: an electroscope and an electrostatic generator. At home: a balloon rubbed on hair attracts the hair. On a device: an air purifier catches charged dust with an electric field.',
          },
          tags: [
            'цахилгаанжих',
            'цахилгаан орон',
            'цэнэг',
            'электроскоп',
            'static electricity',
            'electric field',
            'charge',
            'electroscope',
          ],
        },
      ],
    },
    {
      topic: 'electric-current',
      name: { mn: 'Цахилгаан гүйдэл', en: 'Electric current' },
      images: [
        {
          n: 1,
          file: { width: 950, height: 420 },
          title: { mn: '3.1 Цахилгаан хүчдэл', en: '3.1 Voltage' },
          description: {
            mn: 'Хүчдэл (U) нь цахилгаан орны нэгж цэнэгийг шилжүүлэх ажил бөгөөд вольтоор (В) хэмжигдэнэ: U = A / q. Лабораторид: хэлхээний иж бүрдэл. Гэртээ: нимбэгээр батерей хийж вольтметрээр хэмжих. Төхөөрөмж дээр: цэнэглэгчийн гаралтын хүчдэл.',
            en: 'Voltage (U) is the work done per unit charge, measured in volts (V): U = A / q. In the lab: a circuit kit. At home: a lemon battery measured with a voltmeter. On a device: the output voltage of a charger.',
          },
          tags: [
            'хүчдэл',
            'вольт',
            'вольтметр',
            'нимбэгийн батерей',
            'voltage',
            'volt',
            'voltmeter',
            'lemon battery',
          ],
        },
        {
          n: 2,
          file: { width: 950, height: 420 },
          title: { mn: '3.2 Цахилгаан эсэргүүцэл', en: '3.2 Electrical resistance' },
          description: {
            mn: 'Эсэргүүцэл (R) нь дамжуулагч гүйдлийг хэр саатуулахыг илэрхийлж, омоор (Ом) хэмжигдэнэ: R = ρl / S. Лабораторид: реостат ба резистор. Гэртээ: халаагуурын спираль их эсэргүүцэлтэй тул халдаг. Төхөөрөмж дээр: мультиметрээр эсэргүүцэл хэмжих.',
            en: 'Resistance (R) shows how much a conductor opposes the current, measured in ohms (Ω): R = ρl / S. In the lab: a rheostat and resistors. At home: a heater coil has high resistance, so it gets hot. On a device: measuring resistance with a multimeter.',
          },
          tags: [
            'эсэргүүцэл',
            'ом',
            'реостат',
            'мультиметр',
            'resistance',
            'ohm',
            'rheostat',
            'multimeter',
          ],
        },
        {
          n: 3,
          file: { width: 1556, height: 688 },
          title: { mn: '3.3 Цуваа ба зэрэгцээ холболт', en: '3.3 Series and parallel circuits' },
          description: {
            mn: 'Цуваа холболтод гүйдэл ижил, эсэргүүцлүүд нэмэгдэнэ: R = R₁ + R₂. Зэрэгцээ холболтод хүчдэл ижил: 1/R = 1/R₁ + 1/R₂. Лабораторид: чийдэнг хоёр аргаар холбох. Гэртээ: сунгагч утсанд хэрэгслүүд зэрэгцээ залгагдана. Төхөөрөмж дээр: гэрэлт чимэглэл.',
            en: 'In series the current is the same and resistances add: R = R₁ + R₂. In parallel the voltage is the same: 1/R = 1/R₁ + 1/R₂. In the lab: connecting bulbs both ways. At home: devices on an extension lead are in parallel. On a device: a string of fairy lights.',
          },
          tags: [
            'цуваа холболт',
            'зэрэгцээ холболт',
            'чийдэн',
            'series',
            'parallel',
            'circuit',
            'bulbs',
          ],
        },
        {
          n: 4,
          file: { width: 1491, height: 704 },
          title: { mn: '3.4 Цахилгаан энерги ба чадал', en: '3.4 Electrical energy and power' },
          description: {
            mn: 'Цахилгаан чадал P = UI (ватт, Вт), энерги W = Pt (жоуль эсвэл кВт·ц). Лабораторид: батерейгаар мотор ажиллуулах. Гал тогоонд: 2000 Вт данх 900 Вт шарах шүүгээнээс илүү энерги зарцуулна. Төхөөрөмж дээр: цахилгаан машины цэнэглэгч 400 В × 56 А ≈ 22 кВт.',
            en: 'Electric power P = UI (watts, W) and energy W = Pt (joules or kWh). In the lab: running a motor from batteries. In the kitchen: a 2000 W kettle uses more energy than a 900 W toaster. On a device: an EV charger, 400 V × 56 A ≈ 22 kW.',
          },
          tags: [
            'цахилгаан энерги',
            'чадал',
            'ватт',
            'кВт·ц',
            'electrical energy',
            'power',
            'watt',
            'kWh',
          ],
        },
      ],
    },
    {
      topic: 'light',
      name: { mn: 'Гэрлийн үзэгдэл', en: 'Light' },
      images: [
        {
          n: 1,
          file: { width: 1491, height: 704 },
          title: { mn: '4.1 Гэрэл тархах', en: '4.1 How light travels' },
          description: {
            mn: 'Гэрэл нэгэн төрлийн орчинд шулуун замаар тархдаг тул сүүдэр үүснэ. Лабораторид: гэрлийн үүсгүүр ба дэлгэц дээрх сүүдэр. Гэртээ: хөшигний завсраар орох нарны цацраг. Төхөөрөмж дээр: проектор гэрлийг дэлгэц рүү шулуун тусгана.',
            en: 'Light travels in straight lines in a uniform medium, which is why shadows form. In the lab: a lamp casting shadows on a screen. At home: sunbeams through window blinds. On a device: a projector sends light straight to the screen.',
          },
          tags: [
            'гэрэл тархах',
            'сүүдэр',
            'шулуун',
            'проектор',
            'light travels',
            'shadow',
            'straight line',
            'projector',
          ],
        },
        {
          n: 2,
          file: { width: 1491, height: 704 },
          title: { mn: '4.2 Гэрэл ойх', en: '4.2 Reflection of light' },
          description: {
            mn: 'Ойлтын хууль: тусгалын өнцөг ойлтын өнцөгтэй тэнцүү. Лабораторид: перископ хоёр толиор гэрлийг ойлгоно. Гэртээ: толь дахь дүрс. Төхөөрөмж дээр: толин камер доторх 45°-ийн толь гэрлийг харах цонх руу ойлгоно.',
            en: 'Law of reflection: the angle of incidence equals the angle of reflection. In the lab: a periscope reflects light with two mirrors. At home: your image in a mirror. On a device: the 45° mirror inside a DSLR camera reflects light to the viewfinder.',
          },
          tags: [
            'гэрэл ойх',
            'ойлт',
            'толь',
            'перископ',
            'reflection',
            'mirror',
            'periscope',
            'camera',
          ],
        },
        {
          n: 3,
          file: { width: 1584, height: 672 },
          title: { mn: '4.3 Гэрэл хугарах', en: '4.3 Refraction of light' },
          description: {
            mn: 'Гэрэл нэг орчноос нөгөөд ороход чиглэлээ өөрчилж хугарна. Лабораторид: цуглуулагч линз гэрлийг фокусын цэгт цуглуулна. Төхөөрөмж дээр: шилэн кабель гэрлийг бүрэн дотоод ойлтоор дамжуулна.',
            en: 'Light changes direction when it passes from one material into another. In the lab: a converging lens brings light to a focus. On a device: an optical fibre carries light by total internal reflection.',
          },
          tags: [
            'гэрэл хугарах',
            'хугарал',
            'линз',
            'шилэн кабель',
            'refraction',
            'lens',
            'optical fibre',
            'focus',
          ],
        },
        {
          n: 4,
          file: { width: 1584, height: 672 },
          title: { mn: '4.4 Линз', en: '4.4 Lenses' },
          description: {
            mn: 'Цуглуулагч линз биеэс хол байхад урвуу бодит дүрс, ойр байхад томорсон хуурмаг дүрс үүсгэнэ. Лабораторид: лаа, линз ба дэлгэцээр дүрс гаргах. Гэртээ: нүдний шил ба нүдний торлог дээрх фокус. Төхөөрөмж дээр: утасны камерын олон линз гэрлийг мэдрэгч дээр цуглуулна.',
            en: 'A converging lens makes an inverted real image when the object is far away, and an enlarged virtual image when it is close. In the lab: forming an image of a candle on a screen. At home: glasses and the focus on the retina. On a device: a phone camera’s lenses focus light onto the sensor.',
          },
          tags: [
            'линз',
            'цуглуулагч линз',
            'бодит дүрс',
            'хуурмаг дүрс',
            'камер',
            'lens',
            'converging lens',
            'real image',
            'virtual image',
            'camera',
          ],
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
      const id = `${grade}-${s.topic}-${String(img.n ?? i + 1).padStart(2, '0')}`
      IMAGES.push({
        id,
        grade,
        topicId: s.topic,
        title: img.title,
        description: img.description,
        src: img.file ? `/images/${id}.webp` : placeholderSvg(id, img.symbol ?? '?', grade),
        width: img.file?.width ?? PLACEHOLDER_W,
        height: img.file?.height ?? PLACEHOLDER_H,
        tags: img.tags,
      })
    })
  }
}
