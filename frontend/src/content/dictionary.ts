export type DictTopic =
  | 'general'
  | 'mechanics'
  | 'thermo'
  | 'electricity'
  | 'magnetism'
  | 'waves'
  | 'optics'
  | 'modern'
  | 'astro'

export type Term = {
  id: string
  mn: string
  en: string
  def: { mn: string; en: string }
  symbol?: string
  topic: DictTopic
}

export const TERMS: Term[] = [
  {
    id: 'absolute-zero',
    mn: 'Абсолют тэг',
    en: 'Absolute zero',
    def: {
      mn: 'Онолын хамгийн бага температур: 0 К буюу −273,15 °C.',
      en: 'The lowest possible temperature: 0 K, or −273.15 °C.',
    },
    symbol: '0\\,K',
    topic: 'thermo',
  },
  {
    id: 'acceleration',
    mn: 'Хурдатгал',
    en: 'Acceleration',
    def: {
      mn: 'Хурд нэгж хугацаанд хэр өөрчлөгдөхийг заасан хэмжигдэхүүн. a = Δv/Δt, нэгж нь м/с².',
      en: 'How much velocity changes per unit time. a = Δv/Δt, measured in m/s².',
    },
    symbol: 'a',
    topic: 'mechanics',
  },
  {
    id: 'acceleration-due-to-gravity',
    mn: 'Чөлөөт уналтын хурдатгал',
    en: 'Acceleration due to gravity',
    def: {
      mn: 'Чөлөөт унаж буй биеийн хурдатгал. Дэлхийн гадарга дээр ойролцоогоор 9,8 м/с².',
      en: "The acceleration of a freely falling body. Near the Earth's surface it is about 9.8 m/s².",
    },
    symbol: 'g',
    topic: 'mechanics',
  },
  {
    id: 'alpha-decay',
    mn: 'Альфа задрал',
    en: 'Alpha decay',
    def: {
      mn: 'Цөм гелийн цөм (2 протон, 2 нейтрон) ялгаруулах задрал. Массын тоо 4-өөр, цэнэгийн тоо 2-оор буурна.',
      en: 'Decay in which a nucleus emits a helium nucleus (2 protons and 2 neutrons). The mass number falls by 4 and the atomic number by 2.',
    },
    symbol: '\\alpha',
    topic: 'modern',
  },
  {
    id: 'alternating-current',
    mn: 'Хувьсах гүйдэл',
    en: 'Alternating current',
    def: {
      mn: 'Хүч ба чиглэл нь үелэн өөрчлөгддөг цахилгаан гүйдэл. Монголын цахилгаан сүлжээнд давтамж нь 50 Гц.',
      en: 'Electric current whose size and direction change periodically. The mains frequency in Mongolia is 50 Hz.',
    },
    symbol: 'AC',
    topic: 'electricity',
  },
  {
    id: 'amplitude',
    mn: 'Далайц',
    en: 'Amplitude',
    def: {
      mn: 'Хэлбэлзэж буй биеийн тэнцвэрийн байрлалаас хамгийн их хазайлт.',
      en: 'The greatest displacement of an oscillating body from its equilibrium position.',
    },
    symbol: 'A',
    topic: 'waves',
  },
  {
    id: 'ampere-force',
    mn: 'Амперын хүч',
    en: 'Ampère force',
    def: {
      mn: 'Соронзон оронд байрлах гүйдэлтэй дамжуулагчид үйлчлэх хүч. F = BIl·sinα.',
      en: 'The force on a current-carrying wire in a magnetic field. F = BIL·sinα.',
    },
    symbol: 'F_A',
    topic: 'magnetism',
  },
  {
    id: 'astronomical-unit',
    mn: 'Одон орны нэгж',
    en: 'Astronomical unit',
    def: {
      mn: 'Дэлхийгээс Нар хүртэлх дундаж зай. Ойролцоогоор 1,5·10¹¹ м.',
      en: 'The average distance from the Earth to the Sun, about 1.5·10¹¹ m.',
    },
    symbol: 'AU',
    topic: 'astro',
  },
  {
    id: 'atmospheric-pressure',
    mn: 'Агаар мандлын даралт',
    en: 'Atmospheric pressure',
    def: {
      mn: 'Агаарын давхаргын жингийн улмаас үүсэх даралт. Далайн түвшинд ойролцоогоор 101 300 Па буюу 760 мм МУБ.',
      en: 'The pressure caused by the weight of the air above. At sea level it is about 101,300 Pa, or 760 mmHg.',
    },
    symbol: 'p_0',
    topic: 'mechanics',
  },
  {
    id: 'atom',
    mn: 'Атом',
    en: 'Atom',
    def: {
      mn: 'Химийн элементийн хамгийн жижиг хэсэг. Эерэг цэнэгтэй цөм ба түүнийг тойрох электронуудаас тогтоно.',
      en: 'The smallest particle of a chemical element. It is made of a positively charged nucleus surrounded by electrons.',
    },
    topic: 'modern',
  },
  {
    id: 'atomic-nucleus',
    mn: 'Атомын цөм',
    en: 'Atomic nucleus',
    def: {
      mn: 'Атомын төвд байрлах, протон ба нейтроноос тогтсон эерэг цэнэгтэй жижиг хэсэг. Атомын бараг бүх масс үүнд төвлөрнө.',
      en: "The tiny, positively charged centre of an atom, made of protons and neutrons. It holds almost all of the atom's mass.",
    },
    topic: 'modern',
  },
  {
    id: 'beta-decay',
    mn: 'Бета задрал',
    en: 'Beta decay',
    def: {
      mn: 'Цөм доторх нейтрон протон болж хувирч, электрон ялгаруулах задрал. Цэнэгийн тоо 1-ээр нэмэгдэнэ.',
      en: 'Decay in which a neutron in the nucleus turns into a proton and an electron is emitted. The atomic number rises by 1.',
    },
    symbol: '\\beta',
    topic: 'modern',
  },
  {
    id: 'big-bang',
    mn: 'Их тэсрэлт',
    en: 'Big Bang',
    def: {
      mn: 'Орчлон ертөнц ойролцоогоор 13,8 тэрбум жилийн өмнө маш нягт, халуун төлвөөс тэлж эхэлсэн гэсэн онол.',
      en: 'The theory that the universe began expanding from a very hot, dense state about 13.8 billion years ago.',
    },
    topic: 'astro',
  },
  {
    id: 'boiling',
    mn: 'Буцлалт',
    en: 'Boiling',
    def: {
      mn: 'Шингэний бүх эзэлхүүнд уурын бөмбөлөг үүсч эрчимтэй уурших үзэгдэл. Тодорхой температурт явагдана.',
      en: 'Rapid vaporisation in which vapour bubbles form throughout the liquid. It happens at a definite temperature.',
    },
    topic: 'thermo',
  },
  {
    id: 'buoyant-force',
    mn: 'Архимедийн хүч',
    en: 'Buoyant force',
    def: {
      mn: 'Шингэн буюу хийд дүрсэн биеийг дээш түлхэх хүч. Биеийн шахан гаргасан шингэний жинтэй тэнцүү. F = ρgV.',
      en: 'The upward force on a body in a liquid or gas. It equals the weight of the fluid the body displaces. F = ρgV.',
    },
    symbol: 'F_A',
    topic: 'mechanics',
  },
  {
    id: 'capacitor',
    mn: 'Конденсатор',
    en: 'Capacitor',
    def: {
      mn: 'Тусгаарлагчаар зааглагдсан хоёр дамжуулагч хавтангаас тогтох, цахилгаан цэнэг хуримтлуулах төхөөрөмж.',
      en: 'A device made of two conducting plates separated by an insulator, used to store electric charge.',
    },
    topic: 'electricity',
  },
  {
    id: 'conductor',
    mn: 'Дамжуулагч',
    en: 'Conductor',
    def: {
      mn: 'Цахилгаан гүйдлийг сайн дамжуулдаг бодис. Жишээ нь металлууд.',
      en: 'A material that lets electric current flow easily, such as a metal.',
    },
    topic: 'electricity',
  },
  {
    id: 'convection',
    mn: 'Конвекц',
    en: 'Convection',
    def: {
      mn: 'Шингэн буюу хийн урсгалаар дулаан дамжих үзэгдэл. Халсан хэсэг нь дээшилж, хүйтэн хэсэг нь доошилно.',
      en: 'Heat transfer by the flow of a liquid or gas. Warmer parts rise and cooler parts sink.',
    },
    topic: 'thermo',
  },
  {
    id: 'converging-lens',
    mn: 'Цуглуулагч линз',
    en: 'Converging lens',
    def: {
      mn: 'Зэрэгцээ цацрагуудыг хугалж нэг цэгт цуглуулдаг линз. Дунд хэсэг нь захаасаа зузаан.',
      en: 'A lens that bends parallel rays so they meet at one point. It is thicker in the middle than at the edges.',
    },
    topic: 'optics',
  },
  {
    id: 'coulombs-law',
    mn: 'Кулоны хууль',
    en: "Coulomb's law",
    def: {
      mn: 'Хоёр цэгэн цэнэгийн харилцан үйлчлэлийн хүч нь цэнэгүүдийн үржвэрт шууд, хоорондох зайн квадратад урвуу пропорционал.',
      en: 'The force between two point charges is proportional to the product of the charges and inversely proportional to the square of the distance between them.',
    },
    symbol: 'F = k\\frac{q_1 q_2}{r^2}',
    topic: 'electricity',
  },
  {
    id: 'density',
    mn: 'Нягт',
    en: 'Density',
    def: {
      mn: 'Нэгж эзэлхүүн дэх бодисын масс. ρ = m/V, нэгж нь кг/м³.',
      en: 'The mass of a substance per unit volume. ρ = m/V, measured in kg/m³.',
    },
    symbol: '\\rho',
    topic: 'mechanics',
  },
  {
    id: 'diffraction',
    mn: 'Дифракц',
    en: 'Diffraction',
    def: {
      mn: 'Долгион саадыг тойрох буюу нарийн нүхээр өнгөрөхдөө тархах үзэгдэл.',
      en: 'The spreading of a wave as it passes around an obstacle or through a narrow opening.',
    },
    topic: 'waves',
  },
  {
    id: 'diffusion',
    mn: 'Диффуз',
    en: 'Diffusion',
    def: {
      mn: 'Нэг бодисын молекулууд нөгөө бодисын молекулуудын завсраар өөрөө аяндаа нэвтрэн холилдох үзэгдэл.',
      en: 'The process in which particles of one substance spread out and mix with another on their own.',
    },
    topic: 'thermo',
  },
  {
    id: 'dispersion',
    mn: 'Гэрлийн дисперс',
    en: 'Dispersion of light',
    def: {
      mn: 'Хугарлын илтгэгч гэрлийн өнгө (долгионы урт)-өөс хамаарахын улмаас цагаан гэрэл өнгө өнгөөр задрах үзэгдэл.',
      en: 'The splitting of white light into colours because the refractive index depends on colour (wavelength).',
    },
    topic: 'optics',
  },
  {
    id: 'displacement',
    mn: 'Шилжилт',
    en: 'Displacement',
    def: {
      mn: 'Биеийн эхний байрлалаас эцсийн байрлал руу татсан чиглэлтэй хэрчим. Вектор хэмжигдэхүүн.',
      en: 'The directed line segment from the starting position of a body to its final position. It is a vector.',
    },
    symbol: '\\vec{s}',
    topic: 'mechanics',
  },
  {
    id: 'diverging-lens',
    mn: 'Сарниулагч линз',
    en: 'Diverging lens',
    def: {
      mn: 'Зэрэгцээ цацрагуудыг хугалж сарниулдаг линз. Дунд хэсэг нь захаасаа нимгэн.',
      en: 'A lens that bends parallel rays so they spread apart. It is thinner in the middle than at the edges.',
    },
    topic: 'optics',
  },
  {
    id: 'eclipse',
    mn: 'Хиртэлт',
    en: 'Eclipse',
    def: {
      mn: 'Нэг тэнгэрийн биет нөгөөгийнхөө сүүдэрт орох эсвэл түүнийг халхлах үзэгдэл. Нар ба Сар хиртэх нь жишээ.',
      en: 'When one celestial body passes into the shadow of another or hides it from view, as in solar and lunar eclipses.',
    },
    topic: 'astro',
  },
  {
    id: 'efficiency',
    mn: 'Ашигт үйлийн коэффициент',
    en: 'Efficiency',
    def: {
      mn: 'Ашигтай ажлыг нийт зарцуулсан ажилд харьцуулсан харьцаа. Ихэвчлэн хувиар илэрхийлэх бөгөөд үргэлж 100%-иас бага.',
      en: 'The ratio of useful work to the total work put in. Usually given as a percentage, and always less than 100%.',
    },
    symbol: '\\eta',
    topic: 'mechanics',
  },
  {
    id: 'electric-charge',
    mn: 'Цахилгаан цэнэг',
    en: 'Electric charge',
    def: {
      mn: 'Биеийн цахилгаан харилцан үйлчлэлд оролцох чадварыг илэрхийлэх хэмжигдэхүүн. Эерэг ба сөрөг гэсэн хоёр төрөлтэй, нэгж нь кулон (Кл).',
      en: 'The property that lets bodies take part in electric interactions. It can be positive or negative and is measured in coulombs (C).',
    },
    symbol: 'q',
    topic: 'electricity',
  },
  {
    id: 'electric-circuit',
    mn: 'Цахилгаан хэлхээ',
    en: 'Electric circuit',
    def: {
      mn: 'Гүйдлийн үүсгүүр, хэрэглэгч, утас, түлхүүрээс бүрдсэн битүү зам.',
      en: 'A closed path made of a power source, components, wires and a switch, through which current flows.',
    },
    topic: 'electricity',
  },
  {
    id: 'electric-current',
    mn: 'Цахилгаан гүйдэл',
    en: 'Electric current',
    def: {
      mn: 'Цэнэгтэй бөөмсийн чиглэлтэй хөдөлгөөн. Гүйдлийн хүч I = q/t, нэгж нь ампер (А).',
      en: 'The directed flow of charged particles. Current I = q/t, measured in amperes (A).',
    },
    symbol: 'I',
    topic: 'electricity',
  },
  {
    id: 'electric-field',
    mn: 'Цахилгаан орон',
    en: 'Electric field',
    def: {
      mn: 'Цэнэгийн эргэн тойронд оршиж, бусад цэнэгт хүчээр үйлчилдэг материйн хэлбэр.',
      en: 'The region around a charge in which other charges feel a force.',
    },
    topic: 'electricity',
  },
  {
    id: 'electric-motor',
    mn: 'Цахилгаан хөдөлгүүр',
    en: 'Electric motor',
    def: {
      mn: 'Соронзон оронд байгаа гүйдэлтэй хүрээнд үйлчлэх хүчийг ашиглан цахилгаан энергийг механик энерги болгох төхөөрөмж.',
      en: 'A machine that turns electrical energy into mechanical energy using the force on a current-carrying coil in a magnetic field.',
    },
    topic: 'magnetism',
  },
  {
    id: 'electric-power',
    mn: 'Цахилгаан гүйдлийн чадал',
    en: 'Electric power',
    def: {
      mn: 'Цахилгаан гүйдлийн нэгж хугацаанд хийх ажил. P = UI, нэгж нь ватт (Вт).',
      en: 'The work done by an electric current per unit time. P = VI, measured in watts (W).',
    },
    symbol: 'P = UI',
    topic: 'electricity',
  },
  {
    id: 'electromagnet',
    mn: 'Цахилгаан соронз',
    en: 'Electromagnet',
    def: {
      mn: 'Төмөр зүрхэвчтэй, гүйдэлтэй ороомог. Гүйдэл гүйх үед л соронзон шинж чанартай болно.',
      en: 'A coil of wire around an iron core that becomes a magnet only while current flows through it.',
    },
    topic: 'magnetism',
  },
  {
    id: 'electromagnetic-induction',
    mn: 'Цахилгаан соронзон индукц',
    en: 'Electromagnetic induction',
    def: {
      mn: 'Битүү хүрээг нэвтлэх соронзон урсгал өөрчлөгдөхөд түүнд гүйдэл үүсэх үзэгдэл.',
      en: 'The production of a current in a closed loop when the magnetic flux through it changes.',
    },
    topic: 'magnetism',
  },
  {
    id: 'electromagnetic-wave',
    mn: 'Цахилгаан соронзон долгион',
    en: 'Electromagnetic wave',
    def: {
      mn: 'Огторгуйд тархаж буй цахилгаан ба соронзон орны хэлбэлзэл. Вакуумд гэрлийн хурдаар тархана; радио долгион, гэрэл, рентген туяа үүнд хамаарна.',
      en: 'Oscillating electric and magnetic fields that travel through space at the speed of light in a vacuum. Radio waves, light and X-rays are examples.',
    },
    topic: 'waves',
  },
  {
    id: 'electromotive-force',
    mn: 'Цахилгаан хөдөлгөх хүч',
    en: 'Electromotive force',
    def: {
      mn: 'Гүйдлийн үүсгүүр дотор нэгж эерэг цэнэгийг шилжүүлэхэд гадны хүчний хийх ажил. Нэгж нь вольт (В).',
      en: 'The work done by non-electric forces inside a source to move a unit positive charge around the circuit. Measured in volts (V).',
    },
    symbol: '\\varepsilon',
    topic: 'electricity',
  },
  {
    id: 'electron',
    mn: 'Электрон',
    en: 'Electron',
    def: {
      mn: 'Сөрөг цэнэгтэй элементар бөөм. Цэнэг нь −1,6·10⁻¹⁹ Кл.',
      en: 'A negatively charged elementary particle. Its charge is −1.6·10⁻¹⁹ C.',
    },
    symbol: 'e',
    topic: 'modern',
  },
  {
    id: 'energy',
    mn: 'Энерги',
    en: 'Energy',
    def: {
      mn: 'Биеийн ажил хийх чадварыг илэрхийлэх хэмжигдэхүүн. Нэгж нь жоуль (Ж).',
      en: "A measure of a body's ability to do work. Measured in joules (J).",
    },
    symbol: 'E',
    topic: 'mechanics',
  },
  {
    id: 'evaporation',
    mn: 'Ууршилт',
    en: 'Evaporation',
    def: {
      mn: 'Шингэний чөлөөт гадаргаас аливаа температурт уур үүсэх үзэгдэл.',
      en: 'The formation of vapour from the free surface of a liquid at any temperature.',
    },
    topic: 'thermo',
  },
  {
    id: 'first-cosmic-velocity',
    mn: 'Сансрын нэгдүгээр хурд',
    en: 'First cosmic velocity',
    def: {
      mn: 'Дэлхийн гадаргын ойролцоо тойрог замаар эргэхэд шаардагдах хурд. Ойролцоогоор 7,9 км/с.',
      en: 'The speed needed to orbit the Earth just above its surface, about 7.9 km/s.',
    },
    symbol: 'v_1',
    topic: 'astro',
  },
  {
    id: 'first-law-of-thermodynamics',
    mn: 'Термодинамикийн нэгдүгээр хууль',
    en: 'First law of thermodynamics',
    def: {
      mn: 'Системд өгсөн дулаан нь дотоод энергийн өөрчлөлт ба системийн гадаад биеүүд дээр хийсэн ажилд зарцуулагдана. Q = ΔU + A.',
      en: 'Heat given to a system goes into changing its internal energy and doing work on its surroundings. Q = ΔU + W.',
    },
    symbol: 'Q = \\Delta U + A',
    topic: 'thermo',
  },
  {
    id: 'focal-length',
    mn: 'Фокусын зай',
    en: 'Focal length',
    def: {
      mn: 'Линзийн оптик төвөөс фокус хүртэлх зай.',
      en: 'The distance from the optical centre of a lens to its focus.',
    },
    symbol: 'F',
    topic: 'optics',
  },
  {
    id: 'force',
    mn: 'Хүч',
    en: 'Force',
    def: {
      mn: 'Нэг биеийн нөгөө биед үзүүлэх үйлчлэлийн хэмжээ. Биеийн хурдыг өөрчлөх эсвэл хэлбэрийг гажуудуулна. Нэгж нь ньютон (Н).',
      en: "A measure of how one body acts on another. It can change a body's velocity or shape. Measured in newtons (N).",
    },
    symbol: 'F',
    topic: 'mechanics',
  },
  {
    id: 'gravity',
    mn: 'Хүндийн хүч',
    en: 'Force of gravity',
    def: {
      mn: 'Дэлхий биеийг өөр рүүгээ татах хүч. F = mg.',
      en: 'The force with which the Earth pulls a body toward itself. F = mg.',
    },
    symbol: 'F = mg',
    topic: 'mechanics',
  },
  {
    id: 'free-fall',
    mn: 'Чөлөөт уналт',
    en: 'Free fall',
    def: {
      mn: 'Зөвхөн хүндийн хүчний үйлчлэлээр биеийн унах хөдөлгөөн. Агаарын эсэргүүцлийг тооцохгүй.',
      en: 'The motion of a body falling under gravity alone, ignoring air resistance.',
    },
    topic: 'mechanics',
  },
  {
    id: 'frequency',
    mn: 'Давтамж',
    en: 'Frequency',
    def: {
      mn: 'Нэгж хугацаанд хийх бүтэн хэлбэлзлийн тоо. ν = 1/T, нэгж нь герц (Гц).',
      en: 'The number of complete oscillations per unit time. f = 1/T, measured in hertz (Hz).',
    },
    symbol: '\\nu',
    topic: 'waves',
  },
  {
    id: 'friction-force',
    mn: 'Үрэлтийн хүч',
    en: 'Friction force',
    def: {
      mn: 'Хоёр биеийн шүргэлцэх гадаргуу дээр үүсч, хөдөлгөөнийг эсэргүүцэх хүч.',
      en: 'A force that arises where two surfaces touch and opposes their motion relative to each other.',
    },
    symbol: 'F_{fr}',
    topic: 'mechanics',
  },
  {
    id: 'galaxy',
    mn: 'Галактик',
    en: 'Galaxy',
    def: {
      mn: 'Таталцлын хүчээр холбогдсон асар олон од, хий, тоосны систем.',
      en: 'A huge system of stars, gas and dust held together by gravity.',
    },
    topic: 'astro',
  },
  {
    id: 'gamma-radiation',
    mn: 'Гамма цацраг',
    en: 'Gamma radiation',
    def: {
      mn: 'Цөмөөс ялгарах өндөр энергитэй цахилгаан соронзон цацраг. Нэвтрэх чадвар маш өндөр.',
      en: 'High-energy electromagnetic radiation emitted by nuclei. It is very penetrating.',
    },
    symbol: '\\gamma',
    topic: 'modern',
  },
  {
    id: 'generator',
    mn: 'Генератор',
    en: 'Generator',
    def: {
      mn: 'Цахилгаан соронзон индукцийн зарчмаар механик энергийг цахилгаан энерги болгон хувиргах төхөөрөмж.',
      en: 'A machine that turns mechanical energy into electrical energy using electromagnetic induction.',
    },
    topic: 'magnetism',
  },
  {
    id: 'half-life',
    mn: 'Хагас задралын хугацаа',
    en: 'Half-life',
    def: {
      mn: 'Цацраг идэвхт цөмүүдийн тал хувь нь задрах хугацаа.',
      en: 'The time it takes for half of the radioactive nuclei in a sample to decay.',
    },
    symbol: 'T_{1/2}',
    topic: 'modern',
  },
  {
    id: 'heat-engine',
    mn: 'Дулааны хөдөлгүүр',
    en: 'Heat engine',
    def: {
      mn: 'Түлшний дотоод энергийг механик ажил болгон хувиргадаг машин. Жишээ нь дотоод шаталтын хөдөлгүүр, уурын турбин.',
      en: 'A machine that turns the internal energy of fuel into mechanical work, such as a car engine or steam turbine.',
    },
    topic: 'thermo',
  },
  {
    id: 'hookes-law',
    mn: 'Гукийн хууль',
    en: "Hooke's law",
    def: {
      mn: 'Бага гажилтын үед харимхайн хүч нь сунасан хэмжээнд шууд пропорционал. F = kx.',
      en: 'For small deformations, the elastic force is directly proportional to the extension. F = kx.',
    },
    symbol: 'F = kx',
    topic: 'mechanics',
  },
  {
    id: 'ideal-gas',
    mn: 'Идеал хий',
    en: 'Ideal gas',
    def: {
      mn: 'Молекулуудын хэмжээ ба мөргөлдөхөөс бусад үеийн харилцан үйлчлэлийг тооцохгүй загвар хий. pV = νRT тэгшитгэлд захирагдана.',
      en: 'A model gas whose particles have negligible size and do not interact except in collisions. It obeys pV = nRT.',
    },
    symbol: 'pV = \\nu RT',
    topic: 'thermo',
  },
  {
    id: 'inertia',
    mn: 'Инерц',
    en: 'Inertia',
    def: {
      mn: 'Бусад биеийн үйлчлэлгүй үед бие хурдаа хадгалах шинж чанар.',
      en: 'The property of a body to keep its velocity unchanged when no other bodies act on it.',
    },
    topic: 'mechanics',
  },
  {
    id: 'insulator',
    mn: 'Тусгаарлагч',
    en: 'Insulator',
    def: {
      mn: 'Цахилгаан гүйдэл бараг дамжуулдаггүй бодис. Жишээ нь резин, шил, хуванцар.',
      en: 'A material that hardly lets electric current flow, such as rubber, glass or plastic.',
    },
    topic: 'electricity',
  },
  {
    id: 'interference',
    mn: 'Интерференц',
    en: 'Interference',
    def: {
      mn: 'Хоёр буюу түүнээс олон долгион давхцахад зарим цэгт хэлбэлзэл хүчтэй, заримд сул болох үзэгдэл.',
      en: 'When two or more waves overlap, so that the vibration is stronger at some points and weaker at others.',
    },
    topic: 'waves',
  },
  {
    id: 'internal-energy',
    mn: 'Дотоод энерги',
    en: 'Internal energy',
    def: {
      mn: 'Биеийг бүрдүүлэх бүх молекулын хөдөлгөөний кинетик ба харилцан үйлчлэлийн потенциал энергийн нийлбэр.',
      en: 'The total kinetic and potential energy of all the particles that make up a body.',
    },
    symbol: 'U',
    topic: 'thermo',
  },
  {
    id: 'si-system',
    mn: 'Олон улсын нэгжийн систем (SI)',
    en: 'International System of Units (SI)',
    def: {
      mn: 'Дэлхий нийтээр хэрэглэдэг хэмжих нэгжийн систем. Үндсэн нэгжүүд нь метр, килограмм, секунд, ампер, кельвин, моль, кандела.',
      en: 'The system of units used worldwide. Its base units are the metre, kilogram, second, ampere, kelvin, mole and candela.',
    },
    topic: 'general',
  },
  {
    id: 'isotope',
    mn: 'Изотоп',
    en: 'Isotope',
    def: {
      mn: 'Протоны тоо нь ижил, нейтроны тоо нь ялгаатай нэг элементийн атомууд.',
      en: 'Atoms of the same element with the same number of protons but different numbers of neutrons.',
    },
    topic: 'modern',
  },
  {
    id: 'keplers-laws',
    mn: 'Кеплерийн хуулиуд',
    en: "Kepler's laws",
    def: {
      mn: 'Гаригууд Нарыг эллипс тойрог замаар тойрон хөдөлдгийг тайлбарласан гурван хууль.',
      en: 'Three laws describing how planets move around the Sun in elliptical orbits.',
    },
    topic: 'astro',
  },
  {
    id: 'kinetic-energy',
    mn: 'Кинетик энерги',
    en: 'Kinetic energy',
    def: {
      mn: 'Биеийн хөдөлгөөнөөс шалтгаалах энерги. E = mv²/2.',
      en: 'The energy a body has because it is moving. E = mv²/2.',
    },
    symbol: 'E_k',
    topic: 'mechanics',
  },
  {
    id: 'conservation-of-energy',
    mn: 'Энерги хадгалагдах хууль',
    en: 'Law of conservation of energy',
    def: {
      mn: 'Энерги үүсэхгүй, устахгүй; зөвхөн нэг хэлбэрээс нөгөө хэлбэрт шилжинэ.',
      en: 'Energy is neither created nor destroyed; it only changes from one form to another.',
    },
    topic: 'mechanics',
  },
  {
    id: 'conservation-of-momentum',
    mn: 'Импульс хадгалагдах хууль',
    en: 'Law of conservation of momentum',
    def: {
      mn: 'Битүү системийн биеүүдийн импульсийн нийлбэр харилцан үйлчлэлийн үед өөрчлөгдөхгүй.',
      en: 'The total momentum of a closed system of bodies stays the same when the bodies interact.',
    },
    topic: 'mechanics',
  },
  {
    id: 'law-of-universal-gravitation',
    mn: 'Бүх ертөнцийн таталцлын хууль',
    en: 'Law of universal gravitation',
    def: {
      mn: 'Хоёр бие массынхаа үржвэрт шууд, хоорондох зайн квадратад урвуу пропорционал хүчээр таталцана. F = Gm₁m₂/r².',
      en: 'Two bodies attract each other with a force proportional to the product of their masses and inversely proportional to the square of the distance between them. F = Gm₁m₂/r².',
    },
    symbol: 'F = G\\frac{m_1 m_2}{r^2}',
    topic: 'mechanics',
  },
  {
    id: 'length',
    mn: 'Урт',
    en: 'Length',
    def: {
      mn: 'Хоёр цэгийн хоорондох зай. SI нэгж нь метр (м).',
      en: 'The distance between two points. Its SI unit is the metre (m).',
    },
    symbol: 'l',
    topic: 'general',
  },
  {
    id: 'lens',
    mn: 'Линз',
    en: 'Lens',
    def: {
      mn: 'Хоёр муруй гадаргуу эсвэл нэг муруй, нэг хавтгай гадаргуугаар хүрээлэгдсэн тунгалаг бие.',
      en: 'A transparent object bounded by two curved surfaces, or by one curved and one flat surface.',
    },
    topic: 'optics',
  },
  {
    id: 'lenzs-rule',
    mn: 'Ленцийн дүрэм',
    en: "Lenz's rule",
    def: {
      mn: 'Индукцийн гүйдэл нь өөрийг нь үүсгэсэн соронзон урсгалын өөрчлөлтийг эсэргүүцэх чиглэлтэй байна.',
      en: 'An induced current always flows in the direction that opposes the change in magnetic flux that caused it.',
    },
    topic: 'magnetism',
  },
  {
    id: 'lever',
    mn: 'Хөшүүрэг',
    en: 'Lever',
    def: {
      mn: 'Тулгуур цэгийг тойрон эргэх чадвартай хатуу бие. Бага хүчээр их ачаа өргөх боломж олгоно.',
      en: 'A rigid bar that can turn about a pivot. It lets a small force lift a large load.',
    },
    topic: 'mechanics',
  },
  {
    id: 'light',
    mn: 'Гэрэл',
    en: 'Light',
    def: {
      mn: 'Хүний нүдэнд харагдах цахилгаан соронзон долгион. Долгионы урт нь ойролцоогоор 400–760 нм.',
      en: 'Electromagnetic waves that the human eye can see, with wavelengths of about 400–760 nm.',
    },
    topic: 'optics',
  },
  {
    id: 'light-year',
    mn: 'Гэрлийн жил',
    en: 'Light-year',
    def: {
      mn: 'Гэрэл вакуумд нэг жилд туулах зай. Ойролцоогоор 9,46·10¹⁵ м.',
      en: 'The distance light travels in a vacuum in one year, about 9.46·10¹⁵ m.',
    },
    symbol: 'ly',
    topic: 'astro',
  },
  {
    id: 'longitudinal-wave',
    mn: 'Дагуу долгион',
    en: 'Longitudinal wave',
    def: {
      mn: 'Орчны бөөмс долгионы тархах чиглэлийн дагуу хэлбэлздэг долгион. Дууны долгион үүний жишээ.',
      en: 'A wave in which the particles of the medium vibrate along the direction the wave travels. Sound is an example.',
    },
    topic: 'waves',
  },
  {
    id: 'lorentz-force',
    mn: 'Лоренцын хүч',
    en: 'Lorentz force',
    def: {
      mn: 'Соронзон оронд хөдөлж буй цэнэгтэй бөөмд үйлчлэх хүч. F = qvB·sinα.',
      en: 'The force on a charged particle moving in a magnetic field. F = qvB·sinα.',
    },
    symbol: 'F_L',
    topic: 'magnetism',
  },
  {
    id: 'magnet',
    mn: 'Соронз',
    en: 'Magnet',
    def: {
      mn: 'Төмөр зэрэг бодисыг татах чадвартай, хойд ба өмнөд туйлтай бие.',
      en: 'A body that attracts iron and similar materials and has a north and a south pole.',
    },
    topic: 'magnetism',
  },
  {
    id: 'magnetic-field',
    mn: 'Соронзон орон',
    en: 'Magnetic field',
    def: {
      mn: 'Соронз ба гүйдэлтэй дамжуулагчийн эргэн тойронд оршиж, хөдөлж буй цэнэг болон соронзонд хүчээр үйлчилдэг орон.',
      en: 'The region around a magnet or a current-carrying wire in which moving charges and magnets feel a force.',
    },
    topic: 'magnetism',
  },
  {
    id: 'magnetic-flux',
    mn: 'Соронзон урсгал',
    en: 'Magnetic flux',
    def: {
      mn: 'Гадаргууг нэвтрэн гарах соронзон индукцийн хэмжээ. Φ = BS·cosα, нэгж нь вебер (Вб).',
      en: 'A measure of the magnetic field passing through a surface. Φ = BA·cosα, measured in webers (Wb).',
    },
    symbol: '\\Phi',
    topic: 'magnetism',
  },
  {
    id: 'magnetic-induction',
    mn: 'Соронзон индукц',
    en: 'Magnetic flux density',
    def: {
      mn: 'Соронзон орны хүчний шинж чанарыг илэрхийлэх вектор хэмжигдэхүүн. Нэгж нь тесла (Тл).',
      en: 'The vector quantity that describes the strength and direction of a magnetic field. Measured in teslas (T).',
    },
    symbol: 'B',
    topic: 'magnetism',
  },
  {
    id: 'magnetic-pole',
    mn: 'Соронзон туйл',
    en: 'Magnetic pole',
    def: {
      mn: 'Соронзны татах үйлчлэл хамгийн хүчтэй хэсэг. Ижил туйлууд түлхэлцэж, эсрэг туйлууд таталцана.',
      en: 'The part of a magnet where its effect is strongest. Like poles repel and unlike poles attract.',
    },
    topic: 'magnetism',
  },
  {
    id: 'mass',
    mn: 'Масс',
    en: 'Mass',
    def: {
      mn: 'Биеийн инерцийг тодорхойлдог хэмжигдэхүүн. SI нэгж нь килограмм (кг).',
      en: 'A measure of how much inertia a body has. Its SI unit is the kilogram (kg).',
    },
    symbol: 'm',
    topic: 'general',
  },
  {
    id: 'melting',
    mn: 'Хайлалт',
    en: 'Melting',
    def: {
      mn: 'Бодис хатуу төлвөөс шингэн төлөвт шилжих үзэгдэл. Талст бодис тодорхой температурт хайлна.',
      en: 'The change of a substance from solid to liquid. A crystalline substance melts at a definite temperature.',
    },
    topic: 'thermo',
  },
  {
    id: 'milky-way',
    mn: 'Сүүн зам',
    en: 'Milky Way',
    def: {
      mn: 'Нарны аймаг багтдаг галактик.',
      en: 'The galaxy that contains the Solar System.',
    },
    topic: 'astro',
  },
  {
    id: 'molecule',
    mn: 'Молекул',
    en: 'Molecule',
    def: {
      mn: 'Бодисын химийн шинж чанарыг хадгалсан хамгийн жижиг хэсэг. Нэг буюу хэд хэдэн атомаас тогтоно.',
      en: 'The smallest particle of a substance that keeps its chemical properties. It is made of one or more atoms.',
    },
    topic: 'general',
  },
  {
    id: 'momentum',
    mn: 'Импульс',
    en: 'Momentum',
    def: {
      mn: 'Биеийн масс ба хурдны үржвэр. p = mv, нэгж нь кг·м/с.',
      en: "The product of a body's mass and velocity. p = mv, measured in kg·m/s.",
    },
    symbol: 'p',
    topic: 'mechanics',
  },
  {
    id: 'neutron',
    mn: 'Нейтрон',
    en: 'Neutron',
    def: {
      mn: 'Атомын цөмд байх цэнэггүй бөөм. Масс нь протоны масстай ойролцоо.',
      en: 'An uncharged particle in the atomic nucleus, with a mass close to that of the proton.',
    },
    symbol: 'n',
    topic: 'modern',
  },
  {
    id: 'newtons-first-law',
    mn: 'Ньютоны нэгдүгээр хууль',
    en: "Newton's first law",
    def: {
      mn: 'Биед хүч үйлчлэхгүй буюу хүчнүүд нь тэнцвэржсэн үед бие тайван байдлаа эсвэл жигд шулуун хөдөлгөөнөө хадгална.',
      en: 'If no force acts on a body, or the forces are balanced, the body stays at rest or keeps moving uniformly in a straight line.',
    },
    topic: 'mechanics',
  },
  {
    id: 'newtons-second-law',
    mn: 'Ньютоны хоёрдугаар хууль',
    en: "Newton's second law",
    def: {
      mn: 'Биеийн хурдатгал нь үйлчлэх хүчинд шууд, массад урвуу пропорционал. F = ma.',
      en: 'The acceleration of a body is directly proportional to the net force and inversely proportional to its mass. F = ma.',
    },
    symbol: 'F = ma',
    topic: 'mechanics',
  },
  {
    id: 'newtons-third-law',
    mn: 'Ньютоны гуравдугаар хууль',
    en: "Newton's third law",
    def: {
      mn: 'Хоёр бие бие биедээ хэмжээгээр тэнцүү, чиглэлээр эсрэг хүчээр үйлчилнэ.',
      en: 'Two bodies act on each other with forces that are equal in size and opposite in direction.',
    },
    topic: 'mechanics',
  },
  {
    id: 'nuclear-fission',
    mn: 'Цөмийн хуваагдал',
    en: 'Nuclear fission',
    def: {
      mn: 'Хүнд цөм хоёр хөнгөн цөм болон хуваагдаж, их хэмжээний энерги ялгаруулах урвал.',
      en: 'A reaction in which a heavy nucleus splits into two lighter nuclei and releases a large amount of energy.',
    },
    topic: 'modern',
  },
  {
    id: 'nuclear-fusion',
    mn: 'Термоцөмийн урвал',
    en: 'Nuclear fusion',
    def: {
      mn: 'Маш өндөр температурт хөнгөн цөмүүд нийлж илүү хүнд цөм үүсгэх, энерги ялгаруулах урвал. Нар ба одод ийм урвалаар гэрэлтэнэ.',
      en: 'A reaction at very high temperature in which light nuclei join to form a heavier nucleus and release energy. It powers the Sun and stars.',
    },
    topic: 'modern',
  },
  {
    id: 'ohms-law',
    mn: 'Омын хууль',
    en: "Ohm's law",
    def: {
      mn: 'Хэлхээний хэсэг дэх гүйдлийн хүч нь хүчдэлд шууд, эсэргүүцэлд урвуу пропорционал. I = U/R.',
      en: 'The current through part of a circuit is directly proportional to the voltage and inversely proportional to the resistance. I = V/R.',
    },
    symbol: 'I = \\frac{U}{R}',
    topic: 'electricity',
  },
  {
    id: 'optical-power',
    mn: 'Оптик хүч',
    en: 'Optical power',
    def: {
      mn: 'Фокусын зайн урвуу хэмжигдэхүүн. D = 1/F, нэгж нь диоптр (дптр).',
      en: 'The reciprocal of the focal length. D = 1/f, measured in dioptres (D).',
    },
    symbol: 'D',
    topic: 'optics',
  },
  {
    id: 'orbit',
    mn: 'Тойрог зам',
    en: 'Orbit',
    def: {
      mn: 'Тэнгэрийн биет таталцлын хүчний үйлчлэлээр өөр биетийг тойрон хөдлөх зам.',
      en: 'The path a celestial body follows around another body because of gravity.',
    },
    topic: 'astro',
  },
  {
    id: 'oscillation',
    mn: 'Хэлбэлзэл',
    en: 'Oscillation',
    def: {
      mn: 'Тэнцвэрийн байрлалын орчим тодорхой хугацаанд давтагдах хөдөлгөөн.',
      en: 'A motion that repeats itself at regular intervals about an equilibrium position.',
    },
    topic: 'waves',
  },
  {
    id: 'parallel-connection',
    mn: 'Зэрэгцээ холболт',
    en: 'Parallel connection',
    def: {
      mn: 'Хэрэглэгчдийг ижил хоёр цэгийн хооронд холбох. Хүчдэл бүгдэд ижил, 1/R = 1/R₁ + 1/R₂.',
      en: 'Components joined between the same two points. The voltage across each is the same, and 1/R = 1/R₁ + 1/R₂.',
    },
    topic: 'electricity',
  },
  {
    id: 'pascals-law',
    mn: 'Паскалийн хууль',
    en: "Pascal's law",
    def: {
      mn: 'Шингэн буюу хийд үзүүлсэн даралт бүх чиглэлд өөрчлөгдөлгүй дамжина.',
      en: 'Pressure applied to a liquid or gas is passed on unchanged in all directions.',
    },
    topic: 'mechanics',
  },
  {
    id: 'pendulum',
    mn: 'Дүүжин',
    en: 'Pendulum',
    def: {
      mn: 'Өлгөөтэй, тэнцвэрийн байрлалынхаа орчим хэлбэлзэх бие. Математик дүүжингийн үе T = 2π√(l/g).',
      en: 'A suspended body that swings about its equilibrium position. A simple pendulum has period T = 2π√(L/g).',
    },
    symbol: 'T = 2\\pi\\sqrt{l/g}',
    topic: 'waves',
  },
  {
    id: 'period',
    mn: 'Үе',
    en: 'Period',
    def: {
      mn: 'Нэг бүтэн хэлбэлзэл хийхэд зарцуулах хугацаа. T = 1/ν, нэгж нь секунд (с).',
      en: 'The time taken for one complete oscillation. T = 1/f, measured in seconds (s).',
    },
    symbol: 'T',
    topic: 'waves',
  },
  {
    id: 'photoelectric-effect',
    mn: 'Фотоэффект',
    en: 'Photoelectric effect',
    def: {
      mn: 'Гэрлийн үйлчлэлээр бодисоос электрон сугаран гарах үзэгдэл.',
      en: 'The emission of electrons from a material when light shines on it.',
    },
    topic: 'modern',
  },
  {
    id: 'photon',
    mn: 'Фотон',
    en: 'Photon',
    def: {
      mn: 'Гэрлийн квант. Энерги нь E = hν.',
      en: 'A quantum of light. Its energy is E = hf.',
    },
    symbol: 'E = h\\nu',
    topic: 'modern',
  },
  {
    id: 'physical-quantity',
    mn: 'Физик хэмжигдэхүүн',
    en: 'Physical quantity',
    def: {
      mn: 'Биет буюу үзэгдлийн хэмжиж болох шинж чанар. Тоон утга ба хэмжих нэгжээр илэрхийлэгдэнэ.',
      en: 'A measurable property of an object or phenomenon. It is expressed as a number together with a unit.',
    },
    topic: 'general',
  },
  {
    id: 'planet',
    mn: 'Гараг',
    en: 'Planet',
    def: {
      mn: 'Одыг тойрон эргэдэг, өөрөө гэрэлтдэггүй, бөмбөрцөг хэлбэртэй том тэнгэрийн биет. Нарны аймагт 8 гараг бий.',
      en: 'A large, round celestial body that orbits a star and does not shine by itself. The Solar System has 8 planets.',
    },
    topic: 'astro',
  },
  {
    id: 'potential-energy',
    mn: 'Потенциал энерги',
    en: 'Potential energy',
    def: {
      mn: 'Биеийн байрлал эсвэл гажилтаас шалтгаалах энерги. Дэлхийн гадаргаас h өндөрт E = mgh.',
      en: 'The energy a body has because of its position or deformation. At height h above the ground E = mgh.',
    },
    symbol: 'E_p',
    topic: 'mechanics',
  },
  {
    id: 'power',
    mn: 'Чадал',
    en: 'Power',
    def: {
      mn: 'Нэгж хугацаанд хийгдэх ажил. N = A/t, нэгж нь ватт (Вт).',
      en: 'The work done per unit time. P = W/t, measured in watts (W).',
    },
    symbol: 'N',
    topic: 'mechanics',
  },
  {
    id: 'pressure',
    mn: 'Даралт',
    en: 'Pressure',
    def: {
      mn: 'Гадаргуутай перпендикуляр үйлчлэх хүчийг талбайд харьцуулсан харьцаа. p = F/S, нэгж нь паскаль (Па).',
      en: 'The force acting perpendicular to a surface divided by its area. p = F/A, measured in pascals (Pa).',
    },
    symbol: 'p',
    topic: 'mechanics',
  },
  {
    id: 'proton',
    mn: 'Протон',
    en: 'Proton',
    def: {
      mn: 'Атомын цөмд байх эерэг цэнэгтэй бөөм. Цэнэг нь электроны цэнэгтэй хэмжээгээр тэнцүү.',
      en: "A positively charged particle in the atomic nucleus. Its charge is equal in size to the electron's.",
    },
    symbol: 'p',
    topic: 'modern',
  },
  {
    id: 'quantity-of-heat',
    mn: 'Дулааны тоо хэмжээ',
    en: 'Quantity of heat',
    def: {
      mn: 'Дулаан дамжих үед бие авах буюу алдах дотоод энергийн хэмжээ. Нэгж нь жоуль (Ж).',
      en: 'The amount of internal energy a body gains or loses by heat transfer. Measured in joules (J).',
    },
    symbol: 'Q',
    topic: 'thermo',
  },
  {
    id: 'radioactivity',
    mn: 'Цацраг идэвх',
    en: 'Radioactivity',
    def: {
      mn: 'Тогтворгүй атомын цөм өөрөө аяндаа задарч цацраг ялгаруулах үзэгдэл.',
      en: 'The spontaneous decay of unstable atomic nuclei, giving off radiation.',
    },
    topic: 'modern',
  },
  {
    id: 'real-image',
    mn: 'Бодит дүрс',
    en: 'Real image',
    def: {
      mn: 'Цацрагууд өөрсдөө огтлолцож үүсэх дүрс. Дэлгэц дээр буулгаж болно.',
      en: 'An image formed where light rays actually meet. It can be shown on a screen.',
    },
    topic: 'optics',
  },
  {
    id: 'reflection',
    mn: 'Ойлт',
    en: 'Reflection',
    def: {
      mn: 'Гэрэл хоёр орчны заагт ойж, анхны орчиндоо буцах үзэгдэл.',
      en: 'The bouncing back of light at the boundary between two media into the medium it came from.',
    },
    topic: 'optics',
  },
  {
    id: 'refraction',
    mn: 'Хугарал',
    en: 'Refraction',
    def: {
      mn: 'Гэрэл нэг орчноос нөгөө орчинд шилжихдээ тархах чиглэлээ өөрчлөх үзэгдэл.',
      en: 'The change in direction of light as it passes from one medium into another.',
    },
    topic: 'optics',
  },
  {
    id: 'refractive-index',
    mn: 'Хугарлын илтгэгч',
    en: 'Refractive index',
    def: {
      mn: 'Вакуум дахь гэрлийн хурдыг тухайн орчин дахь гэрлийн хурдад харьцуулсан харьцаа. n = c/v.',
      en: 'The ratio of the speed of light in a vacuum to its speed in a medium. n = c/v.',
    },
    symbol: 'n',
    topic: 'optics',
  },
  {
    id: 'resistance',
    mn: 'Эсэргүүцэл',
    en: 'Resistance',
    def: {
      mn: 'Дамжуулагч цахилгаан гүйдлийг хэр саатуулахыг илэрхийлэх хэмжигдэхүүн. R = U/I, нэгж нь ом (Ом).',
      en: 'How strongly a conductor opposes electric current. R = V/I, measured in ohms (Ω).',
    },
    symbol: 'R',
    topic: 'electricity',
  },
  {
    id: 'resistivity',
    mn: 'Хувийн эсэргүүцэл',
    en: 'Resistivity',
    def: {
      mn: 'Дамжуулагчийн материалын шинж чанар. R = ρl/S, нэгж нь Ом·м.',
      en: "A property of a conductor's material. R = ρL/A, measured in Ω·m.",
    },
    symbol: '\\rho',
    topic: 'electricity',
  },
  {
    id: 'satellite',
    mn: 'Дагуул',
    en: 'Satellite',
    def: {
      mn: 'Гаригийг тойрон эргэх байгалийн эсвэл хиймэл биет. Сар бол Дэлхийн байгалийн дагуул.',
      en: "A natural or artificial body that orbits a planet. The Moon is the Earth's natural satellite.",
    },
    topic: 'astro',
  },
  {
    id: 'scalar-quantity',
    mn: 'Скаляр хэмжигдэхүүн',
    en: 'Scalar quantity',
    def: {
      mn: 'Зөвхөн тоон утгаар бүрэн тодорхойлогддог хэмжигдэхүүн. Жишээ нь масс, хугацаа, температур.',
      en: 'A quantity fully described by its size alone, for example mass, time or temperature.',
    },
    topic: 'general',
  },
  {
    id: 'semiconductor',
    mn: 'Хагас дамжуулагч',
    en: 'Semiconductor',
    def: {
      mn: 'Дамжуулах чадвар нь дамжуулагч ба тусгаарлагчийн хооронд байх бодис. Температур ихсэхэд эсэргүүцэл нь буурна. Жишээ нь цахиур.',
      en: 'A material whose conductivity lies between that of conductors and insulators; its resistance falls as temperature rises. Silicon is an example.',
    },
    topic: 'electricity',
  },
  {
    id: 'series-connection',
    mn: 'Цуваа холболт',
    en: 'Series connection',
    def: {
      mn: 'Хэрэглэгчдийг нэг нэгийн араас холбох. Гүйдэл бүгдэд ижил, нийт эсэргүүцэл R = R₁ + R₂.',
      en: 'Components joined one after another. The current is the same in each, and the total resistance is R = R₁ + R₂.',
    },
    topic: 'electricity',
  },
  {
    id: 'solar-system',
    mn: 'Нарны аймаг',
    en: 'Solar System',
    def: {
      mn: 'Нар ба түүнийг тойрон эргэх гаригууд, тэдгээрийн дагуулууд, астероид, сүүлт од зэрэг биетүүд.',
      en: 'The Sun and the bodies that orbit it: planets and their moons, asteroids, comets and more.',
    },
    topic: 'astro',
  },
  {
    id: 'sound',
    mn: 'Дуу',
    en: 'Sound',
    def: {
      mn: 'Хий, шингэн, хатуу биед тархах механик дагуу долгион. Хүний чих ойролцоогоор 20 Гц-ээс 20 000 Гц давтамжийг сонсоно. Вакуумд тархахгүй.',
      en: 'A mechanical longitudinal wave that travels through gases, liquids and solids. Humans hear about 20 Hz to 20,000 Hz. It cannot travel through a vacuum.',
    },
    topic: 'waves',
  },
  {
    id: 'specific-heat-capacity',
    mn: 'Хувийн дулаан багтаамж',
    en: 'Specific heat capacity',
    def: {
      mn: '1 кг бодисын температурыг 1 °C-аар нэмэгдүүлэхэд шаардагдах дулааны тоо хэмжээ. Q = cmΔt, нэгж нь Ж/(кг·°C).',
      en: 'The heat needed to raise the temperature of 1 kg of a substance by 1 °C. Q = cmΔt, measured in J/(kg·°C).',
    },
    symbol: 'c',
    topic: 'thermo',
  },
  {
    id: 'specific-latent-heat-of-fusion',
    mn: 'Хайлахын хувийн дулаан',
    en: 'Specific latent heat of fusion',
    def: {
      mn: 'Хайлах температурт байгаа 1 кг талст бодисыг бүрэн хайлуулахад шаардагдах дулааны тоо хэмжээ. Q = λm.',
      en: 'The heat needed to melt 1 kg of a crystalline solid already at its melting point. Q = λm.',
    },
    symbol: '\\lambda',
    topic: 'thermo',
  },
  {
    id: 'specific-latent-heat-of-vaporization',
    mn: 'Уур үүсэхийн хувийн дулаан',
    en: 'Specific latent heat of vaporization',
    def: {
      mn: 'Буцлах температурт байгаа 1 кг шингэнийг бүрэн уур болгоход шаардагдах дулааны тоо хэмжээ. Q = Lm.',
      en: 'The heat needed to turn 1 kg of a liquid at its boiling point completely into vapour. Q = Lm.',
    },
    symbol: 'L',
    topic: 'thermo',
  },
  {
    id: 'speed',
    mn: 'Хурд',
    en: 'Speed',
    def: {
      mn: 'Биеийн нэгж хугацаанд туулах зам. v = s/t, нэгж нь м/с.',
      en: 'The distance a body travels per unit time. v = s/t, measured in m/s.',
    },
    symbol: 'v',
    topic: 'mechanics',
  },
  {
    id: 'speed-of-light',
    mn: 'Гэрлийн хурд',
    en: 'Speed of light',
    def: {
      mn: 'Вакуум дахь гэрлийн хурд ойролцоогоор 3·10⁸ м/с. Байгаль дахь хамгийн их хурд.',
      en: 'The speed of light in a vacuum, about 3·10⁸ m/s. Nothing travels faster.',
    },
    symbol: 'c',
    topic: 'optics',
  },
  {
    id: 'star',
    mn: 'Од',
    en: 'Star',
    def: {
      mn: 'Дотроо термоцөмийн урвал явагдаж, өөрөө гэрэл цацруулдаг асар том халуун хийн бөмбөрцөг.',
      en: 'A huge ball of hot gas that shines by its own light because of nuclear fusion inside it.',
    },
    topic: 'astro',
  },
  {
    id: 'temperature',
    mn: 'Температур',
    en: 'Temperature',
    def: {
      mn: 'Биеийн халуун, хүйтний хэмжээ. Бодисын молекулуудын эмх замбараагүй хөдөлгөөний дундаж кинетик энергитэй холбоотой.',
      en: "A measure of how hot or cold a body is. It is related to the average kinetic energy of the particles' random motion.",
    },
    symbol: 'T',
    topic: 'thermo',
  },
  {
    id: 'thermal-conduction',
    mn: 'Дулаан дамжуулалт',
    en: 'Thermal conduction',
    def: {
      mn: 'Бодис өөрөө шилжихгүйгээр биеийн халуун хэсгээс хүйтэн хэсэг рүү дулаан дамжих үзэгдэл.',
      en: 'The transfer of heat from a hotter part of a body to a colder part without the material itself moving.',
    },
    topic: 'thermo',
  },
  {
    id: 'thermal-radiation',
    mn: 'Дулааны цацаргалт',
    en: 'Thermal radiation',
    def: {
      mn: 'Цахилгаан соронзон долгионоор дулаан дамжих үзэгдэл. Вакуумд ч явагдана, жишээ нь Нарны дулаан.',
      en: 'Heat transfer by electromagnetic waves. It works even through a vacuum, as with heat from the Sun.',
    },
    topic: 'thermo',
  },
  {
    id: 'thin-lens-formula',
    mn: 'Нимгэн линзийн томъёо',
    en: 'Thin lens equation',
    def: {
      mn: 'Биеэс линз хүртэлх зай d, дүрсээс линз хүртэлх зай f, фокусын зай F-ийг холбосон томъёо: 1/F = 1/d + 1/f.',
      en: 'The equation linking object distance d, image distance f and focal length F of a thin lens: 1/F = 1/d + 1/f.',
    },
    symbol: '\\frac{1}{F} = \\frac{1}{d} + \\frac{1}{f}',
    topic: 'optics',
  },
  {
    id: 'time',
    mn: 'Хугацаа',
    en: 'Time',
    def: {
      mn: 'Үйл явц хэр удаан үргэлжлэхийг илэрхийлэх хэмжигдэхүүн. SI нэгж нь секунд (с).',
      en: 'The quantity that tells how long a process lasts. Its SI unit is the second (s).',
    },
    symbol: 't',
    topic: 'general',
  },
  {
    id: 'total-internal-reflection',
    mn: 'Бүрэн дотоод ойлт',
    en: 'Total internal reflection',
    def: {
      mn: 'Гэрэл оптик нягт орчноос сийрэг орчин руу хязгаар өнцгөөс их өнцгөөр тусахад бүхэлдээ ойх үзэгдэл. Шилэн кабельд ашиглана.',
      en: 'When light going from a denser to a less dense medium hits the boundary at more than the critical angle and is completely reflected. Used in optical fibres.',
    },
    topic: 'optics',
  },
  {
    id: 'transformer',
    mn: 'Трансформатор',
    en: 'Transformer',
    def: {
      mn: 'Хувьсах гүйдлийн хүчдэлийг өсгөх буюу бууруулах төхөөрөмж. U₁/U₂ = N₁/N₂.',
      en: 'A device that raises or lowers an alternating voltage. V₁/V₂ = N₁/N₂.',
    },
    topic: 'magnetism',
  },
  {
    id: 'transverse-wave',
    mn: 'Хөндлөн долгион',
    en: 'Transverse wave',
    def: {
      mn: 'Орчны бөөмс долгионы тархах чиглэлд перпендикуляр хэлбэлздэг долгион.',
      en: 'A wave in which the particles of the medium vibrate at right angles to the direction the wave travels.',
    },
    topic: 'waves',
  },
  {
    id: 'unit-of-measurement',
    mn: 'Хэмжих нэгж',
    en: 'Unit of measurement',
    def: {
      mn: 'Физик хэмжигдэхүүнийг харьцуулан хэмжихэд ашигладаг тохиролцсон хэмжээ. Жишээ нь метр, секунд, килограмм.',
      en: 'An agreed standard amount used to measure a physical quantity, for example the metre, second or kilogram.',
    },
    topic: 'general',
  },
  {
    id: 'vector-quantity',
    mn: 'Вектор хэмжигдэхүүн',
    en: 'Vector quantity',
    def: {
      mn: 'Тоон утга ба чиглэлтэй хэмжигдэхүүн. Жишээ нь хурд, хүч, шилжилт.',
      en: 'A quantity that has both size and direction, for example velocity, force or displacement.',
    },
    topic: 'general',
  },
  {
    id: 'virtual-image',
    mn: 'Хуурмаг дүрс',
    en: 'Virtual image',
    def: {
      mn: 'Цацрагуудын үргэлжлэл огтлолцож үүсэх дүрс. Дэлгэц дээр буулгах боломжгүй.',
      en: 'An image formed where the extensions of light rays meet. It cannot be shown on a screen.',
    },
    topic: 'optics',
  },
  {
    id: 'voltage',
    mn: 'Хүчдэл',
    en: 'Voltage',
    def: {
      mn: 'Хэлхээний хэсгээр нэгж цэнэгийг шилжүүлэхэд цахилгаан орны хийх ажил. U = A/q, нэгж нь вольт (В).',
      en: 'The work done by the electric field to move a unit charge through part of a circuit. V = W/q, measured in volts (V).',
    },
    symbol: 'U',
    topic: 'electricity',
  },
  {
    id: 'volume',
    mn: 'Эзэлхүүн',
    en: 'Volume',
    def: {
      mn: 'Биеийн огторгуйд эзлэх хэмжээ. SI нэгж нь куб метр (м³); 1 л = 0,001 м³.',
      en: 'The amount of space a body takes up. Its SI unit is the cubic metre (m³); 1 L = 0.001 m³.',
    },
    symbol: 'V',
    topic: 'general',
  },
  {
    id: 'wave',
    mn: 'Долгион',
    en: 'Wave',
    def: {
      mn: 'Орчинд хэлбэлзэл тархах үзэгдэл. Долгион бодисыг биш, энергийг зөөнө.',
      en: 'A disturbance that spreads through a medium. A wave carries energy, not matter.',
    },
    topic: 'waves',
  },
  {
    id: 'wave-speed',
    mn: 'Долгионы тархах хурд',
    en: 'Wave speed',
    def: {
      mn: 'Долгион орчинд тархах хурд. v = λν.',
      en: 'The speed at which a wave travels through a medium. v = fλ.',
    },
    symbol: 'v = \\lambda \\nu',
    topic: 'waves',
  },
  {
    id: 'wavelength',
    mn: 'Долгионы урт',
    en: 'Wavelength',
    def: {
      mn: 'Нэг үеийн хугацаанд долгионы тархах зай буюу ижил фазтай хэлбэлзэх хоёр хамгийн ойр цэгийн хоорондох зай.',
      en: 'The distance a wave travels in one period, or the distance between two nearest points vibrating in step.',
    },
    symbol: '\\lambda',
    topic: 'waves',
  },
  {
    id: 'weight',
    mn: 'Жин',
    en: 'Weight',
    def: {
      mn: 'Дэлхийн таталцлын улмаас бие тулгуур эсвэл өлгүүрт үйлчлэх хүч. Нэгж нь ньютон (Н).',
      en: 'The force with which a body presses on its support or pulls on its suspension because of gravity. Measured in newtons (N).',
    },
    symbol: 'P',
    topic: 'mechanics',
  },
  {
    id: 'work',
    mn: 'Ажил',
    en: 'Work',
    def: {
      mn: 'Хүчний үйлчлэлээр бие шилжих үед хийгдэх ажил. A = Fs·cosα, нэгж нь жоуль (Ж).',
      en: 'Done when a force moves a body. W = Fs·cosα, measured in joules (J).',
    },
    symbol: 'A',
    topic: 'mechanics',
  },
]
