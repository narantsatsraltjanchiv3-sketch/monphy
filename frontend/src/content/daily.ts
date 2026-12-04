type L = { mn: string; en: string }
export type DailyTip = { kind: 'tip'; id: string; title: L; text: L; grade?: number }
export type DailyProblem = {
  kind: 'problem'
  id: string
  grade: number
  question: L // the problem
  answer: L // the short final answer with unit
  solution: L // 1–3 short steps
}
export type DailyItem = DailyTip | DailyProblem

export const DAILY: DailyItem[] = [
  {
    kind: 'tip',
    id: 'tip-01',
    grade: 11,
    title: { mn: 'Тэнгэр яагаад цэнхэр вэ?', en: 'Why is the sky blue?' },
    text: {
      mn: 'Нарны цагаан гэрэл агаарын молекулуудад сарнидаг. Богино долгионы урттай цэнхэр гэрэл улаан гэрлээс хэд дахин хүчтэй сарнидаг тул тэнгэрийн аль ч хэсгээс бидэнд цэнхэр гэрэл ирж, тэнгэр цэнхэр харагдана.',
      en: 'Sunlight is scattered by air molecules. Short-wavelength blue light is scattered several times more strongly than red light, so blue light reaches us from every part of the sky and the sky looks blue.',
    },
  },
  {
    kind: 'problem',
    id: 'problem-01',
    grade: 6,
    question: {
      mn: 'Хүү $300$ м зайг $100$ с-д алхаж туулав. Түүний дундаж хурдыг ол.',
      en: 'A boy walks $300$ m in $100$ s. Find his average speed.',
    },
    answer: { mn: '$v = 3$ м/с', en: '$v = 3$ m/s' },
    solution: {
      mn: '$v = s/t = 300/100 = 3$ м/с.',
      en: '$v = s/t = 300/100 = 3$ m/s.',
    },
  },
  {
    kind: 'tip',
    id: 'tip-02',
    grade: 7,
    title: { mn: 'Мөс яагаад хөвдөг вэ?', en: 'Why does ice float?' },
    text: {
      mn: 'Ус хөлдөхдөө эзэлхүүн нь ойролцоогоор 9 хувиар ихэсдэг тул мөсний нягт ($\\approx 0{,}92$ г/см³) усныхаас бага байдаг. Тиймээс мөс усан дээр хөвж, нуур дээрээсээ доош хөлддөг.',
      en: 'When water freezes, its volume increases by about 9 percent, so ice is less dense ($\\approx 0.92$ g/cm³) than water. That is why ice floats and lakes freeze from the top down.',
    },
  },
  {
    kind: 'problem',
    id: 'problem-02',
    grade: 7,
    question: {
      mn: 'Хөнгөн цагаан биеийн масс $540$ г, эзэлхүүн $200$ см³. Түүний нягтыг ол.',
      en: 'An aluminium block has a mass of $540$ g and a volume of $200$ cm³. Find its density.',
    },
    answer: { mn: '$\\rho = 2{,}7$ г/см³', en: '$\\rho = 2.7$ g/cm³' },
    solution: {
      mn: '$\\rho = m/V = 540/200 = 2{,}7$ г/см³.',
      en: '$\\rho = m/V = 540/200 = 2.7$ g/cm³.',
    },
  },
  {
    kind: 'tip',
    id: 'tip-03',
    title: { mn: 'Хариугаа нэгжээр нь шалга', en: 'Check your answer with units' },
    text: {
      mn: 'Бодлогын төгсгөлд томьёонд тоонуудын оронд нэгжийг нь орлуулж шалгаарай. Хурд олох ёстой байтал хариу чинь секундээр гарвал хаа нэгтээ алдаа гарсан байна.',
      en: 'At the end of a problem, substitute the units into the formula instead of the numbers. If you are looking for a speed and your answer comes out in seconds, there is a mistake somewhere.',
    },
  },
  {
    kind: 'problem',
    id: 'problem-03',
    grade: 6,
    question: {
      mn: 'Галт тэрэг $20$ м/с тогтмол хурдтай $30$ с явав. Хэдэн метр зам туулсан бэ?',
      en: 'A train moves at a constant speed of $20$ m/s for $30$ s. How many metres does it travel?',
    },
    answer: { mn: '$s = 600$ м', en: '$s = 600$ m' },
    solution: {
      mn: '$s = vt = 20 \\cdot 30 = 600$ м.',
      en: '$s = vt = 20 \\cdot 30 = 600$ m.',
    },
  },
  {
    kind: 'tip',
    id: 'tip-04',
    grade: 8,
    title: { mn: 'Хөргөгч хэрхэн ажилладаг вэ?', en: 'How does a fridge work?' },
    text: {
      mn: 'Хөргөгчийн хоолойгоор хөргөгч бодис эргэлддэг. Тэр нь дотор талд уурших үедээ дулаан шингээж, компрессорт шахагдсаны дараа ар талын хоолойд конденсацлахдаа тэр дулааныг өрөөнд ялгаруулдаг. Тиймээс хөргөгчийн ар тал дулаахан байдаг.',
      en: 'A refrigerant circulates through the pipes of a fridge. It absorbs heat as it evaporates inside, and after the compressor squeezes it, it releases that heat into the room as it condenses in the coils at the back. That is why the back of a fridge feels warm.',
    },
  },
  {
    kind: 'problem',
    id: 'problem-04',
    grade: 7,
    question: {
      mn: 'Масс нь $5$ кг биеийн жинг ол ($g = 9{,}8$ м/с²).',
      en: 'Find the weight of a body with a mass of $5$ kg ($g = 9.8$ m/s²).',
    },
    answer: { mn: '$P = 49$ Н', en: '$W = 49$ N' },
    solution: {
      mn: '$P = mg = 5 \\cdot 9{,}8 = 49$ Н.',
      en: '$W = mg = 5 \\cdot 9.8 = 49$ N.',
    },
  },
  {
    kind: 'tip',
    id: 'tip-05',
    grade: 8,
    title: { mn: 'Сансарт дуу сонсогддоггүй', en: 'No sound in space' },
    text: {
      mn: 'Дуу авиа бол орчны хэлбэлзэл учраас вакуумд тархдаггүй. Агаарт дуу ойролцоогоор $340$ м/с, усанд $1500$ м/с орчим хурдтай тархана.',
      en: 'Sound is a vibration of a medium, so it cannot travel through a vacuum. In air it travels at about $340$ m/s, and in water at about $1500$ m/s.',
    },
  },
  {
    kind: 'problem',
    id: 'problem-05',
    grade: 8,
    question: {
      mn: 'Жин нь $600$ Н хүн цана өмсөж зогсож байна. Хоёр цаны нийт талбай $0{,}2$ м² бол цасанд үзүүлэх даралтыг ол.',
      en: 'A person weighing $600$ N stands on skis. If the total area of both skis is $0.2$ m², find the pressure on the snow.',
    },
    answer: { mn: '$p = 3000$ Па', en: '$p = 3000$ Pa' },
    solution: {
      mn: '$p = F/S = 600/0{,}2 = 3000$ Па.',
      en: '$p = F/S = 600/0.2 = 3000$ Pa.',
    },
  },
  {
    kind: 'tip',
    id: 'tip-06',
    grade: 8,
    title: { mn: 'Аянга хэр хол буув?', en: 'How far away was the lightning?' },
    text: {
      mn: 'Аянгын гэрэл бидэнд бараг агшин зуур хүрдэг бол дуу $1$ км-ийг ойролцоогоор $3$ с-д туулдаг. Цахилгаан гялсхийснээс аянга нүргэлэх хүртэлх секундийг $3$-т хуваавал зайг километрээр ойролцоогоор мэднэ.',
      en: 'Light from lightning reaches us almost instantly, while sound covers $1$ km in about $3$ s. Divide the number of seconds between the flash and the thunder by $3$ to estimate the distance in kilometres.',
    },
  },
  {
    kind: 'problem',
    id: 'problem-06',
    grade: 7,
    question: {
      mn: 'Хатуулаг нь $200$ Н/м пүршийг $0{,}05$ м-ээр сунгав. Уян харимхайн хүчийг ол.',
      en: 'A spring with a stiffness of $200$ N/m is stretched by $0.05$ m. Find the elastic force.',
    },
    answer: { mn: '$F = 10$ Н', en: '$F = 10$ N' },
    solution: {
      mn: '$F = kx = 200 \\cdot 0{,}05 = 10$ Н.',
      en: '$F = kx = 200 \\cdot 0.05 = 10$ N.',
    },
  },
  {
    kind: 'tip',
    id: 'tip-07',
    grade: 11,
    title: { mn: 'Богино долгионы зуух', en: 'The microwave oven' },
    text: {
      mn: 'Богино долгионы зуух доторх цахилгаан соронзон долгион хоолон дахь усны молекулуудыг байнга нааш цааш эргүүлдэг. Молекулуудын энэ хөдөлгөөн дулаан болж хувирснаар хоол халдаг.',
      en: 'The electromagnetic waves inside a microwave oven keep twisting the water molecules in food back and forth. This molecular motion turns into heat, which warms the food.',
    },
  },
  {
    kind: 'problem',
    id: 'problem-07',
    grade: 8,
    question: {
      mn: 'Нуурын $10$ м гүнд усны үүсгэх даралтыг ол (агаар мандлын даралтыг тооцохгүй). $\\rho = 1000$ кг/м³, $g \\approx 10$ м/с².',
      en: 'Find the pressure exerted by water at a depth of $10$ m in a lake (ignore atmospheric pressure). $\\rho = 1000$ kg/m³, $g \\approx 10$ m/s².',
    },
    answer: { mn: '$p = 100\\,000$ Па', en: '$p = 100\\,000$ Pa' },
    solution: {
      mn: '$p = \\rho g h = 1000 \\cdot 10 \\cdot 10 = 100\\,000$ Па $= 100$ кПа.',
      en: '$p = \\rho g h = 1000 \\cdot 10 \\cdot 10 = 100\\,000$ Pa $= 100$ kPa.',
    },
  },
  {
    kind: 'tip',
    id: 'tip-08',
    grade: 11,
    title: { mn: 'Хугарсан харандаа', en: 'The broken pencil' },
    text: {
      mn: 'Устай аяганд хийсэн харандаа хугарсан мэт харагддаг нь гэрэл уснаас агаарт гарахдаа чиглэлээ өөрчилдөг буюу хугардагтай холбоотой. Усны хугарлын илтгэгч ойролцоогоор $1{,}33$ байдаг.',
      en: 'A pencil in a glass of water looks broken because light changes direction, or refracts, when it passes from water into air. The refractive index of water is about $1.33$.',
    },
  },
  {
    kind: 'problem',
    id: 'problem-08',
    grade: 8,
    question: {
      mn: 'Хайрцгийг $50$ Н хүчээр хүчний чиглэлд $4$ м түлхэв. Хийсэн ажлыг ол.',
      en: 'A box is pushed $4$ m with a force of $50$ N in the direction of the force. Find the work done.',
    },
    answer: { mn: '$A = 200$ Ж', en: '$W = 200$ J' },
    solution: {
      mn: '$A = Fs = 50 \\cdot 4 = 200$ Ж.',
      en: '$W = Fs = 50 \\cdot 4 = 200$ J.',
    },
  },
  {
    kind: 'tip',
    id: 'tip-09',
    grade: 8,
    title: {
      mn: 'Улаанбаатарт ус $100$ °C-т буцалдаггүй',
      en: 'Water in Ulaanbaatar does not boil at $100$ °C',
    },
    text: {
      mn: 'Далайн түвшинд ус $100$ °C-т буцалдаг. Улаанбаатар далайн түвшнээс $1350$ м орчим өндөрт оршдог тул агаарын даралт бага, ус ойролцоогоор $95$ °C-т буцална. Даралтат тогоо даралтыг ихэсгэж, буцлах температурыг $100$ °C-ээс дээш өсгөдөг.',
      en: 'At sea level water boils at $100$ °C. Ulaanbaatar lies about $1350$ m above sea level, where air pressure is lower, so water boils at roughly $95$ °C. A pressure cooker raises the pressure and pushes the boiling point above $100$ °C.',
    },
  },
  {
    kind: 'problem',
    id: 'problem-09',
    grade: 8,
    question: {
      mn: 'Цахилгаан хөдөлгүүр $60$ с-д $1200$ Ж ажил хийв. Түүний чадлыг ол.',
      en: 'An electric motor does $1200$ J of work in $60$ s. Find its power.',
    },
    answer: { mn: '$N = 20$ Вт', en: '$P = 20$ W' },
    solution: {
      mn: '$N = A/t = 1200/60 = 20$ Вт.',
      en: '$P = W/t = 1200/60 = 20$ W.',
    },
  },
  {
    kind: 'tip',
    id: 'tip-10',
    grade: 10,
    title: { mn: 'Сансрын нисгэгч яагаад хөвдөг вэ?', en: 'Why do astronauts float?' },
    text: {
      mn: 'Олон улсын сансрын станц дээр таталцал байхгүй биш: тэр өндөрт таталцал Дэлхийн гадаргуугийнхаас ердөө 10 орчим хувиар сул. Станц нисгэгчидтэйгээ хамт Дэлхийг тойрон байнга чөлөөт уналтад байдаг учраас жингүйдэл үүсдэг.',
      en: 'There is gravity on the International Space Station: at that height it is only about 10 percent weaker than at the surface of the Earth. Astronauts are weightless because the station and everyone in it are constantly in free fall around the Earth.',
    },
  },
  {
    kind: 'problem',
    id: 'problem-10',
    grade: 9,
    question: {
      mn: 'Эсэргүүцэл нь $4$ Ом дамжуулагчийн үзүүрүүдэд $12$ В хүчдэл өгөв. Гүйдлийн хүчийг ол.',
      en: 'A voltage of $12$ V is applied across a conductor with a resistance of $4$ Ω. Find the current.',
    },
    answer: { mn: '$I = 3$ А', en: '$I = 3$ A' },
    solution: {
      mn: 'Омын хуулиар $I = U/R = 12/4 = 3$ А.',
      en: 'By Ohm’s law, $I = U/R = 12/4 = 3$ A.',
    },
  },
  {
    kind: 'tip',
    id: 'tip-11',
    grade: 7,
    title: { mn: 'Хамгаалах бүс ба инерц', en: 'Seat belts and inertia' },
    text: {
      mn: 'Машин гэнэт тоормослоход та урагшаа шидэгддэг нь инерцийн улмаас: таны бие өмнөх хурдаа хадгалах хандлагатай. Хамгаалах бүс таныг машинтай хамт зогсооход шаардлагатай хүчийг үзүүлдэг.',
      en: 'When a car brakes suddenly, you lurch forward because of inertia: your body tends to keep its previous speed. The seat belt provides the force needed to stop you together with the car.',
    },
  },
  {
    kind: 'problem',
    id: 'problem-11',
    grade: 8,
    question: {
      mn: 'Масс нь $2$ кг усыг $10$ °C-ээр халаахад хэдэн жоуль дулаан шаардлагатай вэ? Усны хувийн дулаан багтаамж $c = 4200$ Ж/(кг·°C).',
      en: 'How many joules of heat are needed to warm $2$ kg of water by $10$ °C? The specific heat capacity of water is $c = 4200$ J/(kg·°C).',
    },
    answer: { mn: '$Q = 84\\,000$ Ж', en: '$Q = 84\\,000$ J' },
    solution: {
      mn: '$Q = cm\\Delta t = 4200 \\cdot 2 \\cdot 10 = 84\\,000$ Ж $= 84$ кЖ.',
      en: '$Q = cm\\Delta t = 4200 \\cdot 2 \\cdot 10 = 84\\,000$ J $= 84$ kJ.',
    },
  },
  {
    kind: 'tip',
    id: 'tip-12',
    title: { mn: 'Эхлээд таамагла', en: 'Estimate first' },
    text: {
      mn: 'Бодохоосоо өмнө хариу ойролцоогоор хэд байх ёстойг таамагла. Жишээ нь, хүний алхах хурд $1$–$2$ м/с байдаг; хэрэв $300$ м/с гэж гарвал бодолтоо дахин шалгах хэрэгтэй.',
      en: 'Before solving, estimate roughly what the answer should be. For example, people walk at $1$–$2$ m/s; if you get $300$ m/s, check your work again.',
    },
  },
  {
    kind: 'problem',
    id: 'problem-12',
    grade: 9,
    question: {
      mn: 'Ширээний чийдэн $220$ В хүчдэлд $0{,}5$ А гүйдэл татна. Чийдэнгийн чадлыг ол.',
      en: 'A desk lamp draws a current of $0.5$ A at a voltage of $220$ V. Find the power of the lamp.',
    },
    answer: { mn: '$P = 110$ Вт', en: '$P = 110$ W' },
    solution: {
      mn: '$P = UI = 220 \\cdot 0{,}5 = 110$ Вт.',
      en: '$P = UI = 220 \\cdot 0.5 = 110$ W.',
    },
  },
  {
    kind: 'tip',
    id: 'tip-13',
    grade: 8,
    title: { mn: 'Төмөр яагаад хүйтэн санагддаг вэ?', en: 'Why does metal feel cold?' },
    text: {
      mn: 'Нэг өрөөнд байгаа төмөр ба мод ижил температуртай ч төмөр илүү хүйтэн санагддаг. Учир нь төмөр дулааныг маш сайн дамжуулж, гарнаас тань дулааныг хурдан авдаг.',
      en: 'A piece of metal and a piece of wood in the same room have the same temperature, yet the metal feels colder. This is because metal conducts heat very well and draws heat away from your hand quickly.',
    },
  },
  {
    kind: 'problem',
    id: 'problem-13',
    grade: 9,
    question: {
      mn: 'Эсэргүүцэл нь $3$ Ом ба $6$ Ом хоёр резисторыг цуваа холбож, $18$ В хүчдэлд залгав. Хэлхээн дэх гүйдлийн хүчийг ол.',
      en: 'Two resistors of $3$ Ω and $6$ Ω are connected in series to an $18$ V supply. Find the current in the circuit.',
    },
    answer: { mn: '$I = 2$ А', en: '$I = 2$ A' },
    solution: {
      mn: '$R = 3 + 6 = 9$ Ом. $I = U/R = 18/9 = 2$ А.',
      en: '$R = 3 + 6 = 9$ Ω. $I = U/R = 18/9 = 2$ A.',
    },
  },
  {
    kind: 'tip',
    id: 'tip-14',
    grade: 11,
    title: { mn: 'Солонго хэрхэн үүсдэг вэ?', en: 'How does a rainbow form?' },
    text: {
      mn: 'Борооны дусал призм шиг ажилладаг: цагаан гэрэл дусалд хугарч, ойж, дахин хугарна. Өнгө бүр өөр өнцгөөр хугардаг тул өнгөнүүд салдаг (дисперс). Солонгыг үргэлж нарыг араасаа харж байж хардаг.',
      en: 'Raindrops act like prisms: white light refracts into a drop, reflects inside it and refracts again on the way out. Each colour bends by a different angle, so the colours separate (dispersion). You always see a rainbow with the Sun behind you.',
    },
  },
  {
    kind: 'problem',
    id: 'problem-14',
    grade: 10,
    question: {
      mn: 'Тайван байдлаас хөдөлсөн машин $2$ м/с² хурдатгалтай $5$ с явав. Эцсийн хурдыг ол.',
      en: 'A car starts from rest and accelerates at $2$ m/s² for $5$ s. Find its final speed.',
    },
    answer: { mn: '$v = 10$ м/с', en: '$v = 10$ m/s' },
    solution: {
      mn: '$v = v_0 + at = 0 + 2 \\cdot 5 = 10$ м/с.',
      en: '$v = v_0 + at = 0 + 2 \\cdot 5 = 10$ m/s.',
    },
  },
  {
    kind: 'tip',
    id: 'tip-15',
    grade: 12,
    title: { mn: 'Бид өнгөрсөн Нарыг хардаг', en: 'We see the Sun of the past' },
    text: {
      mn: 'Нар ба Дэлхийн хоорондох $150$ сая км орчим зайг гэрэл ойролцоогоор $8$ мин $20$ с-д туулдаг. Тэгэхээр бид Нарыг $8$ орчим минутын өмнөх төрхөөр нь хардаг.',
      en: 'Light takes about $8$ min $20$ s to cover the roughly $150$ million km between the Sun and the Earth. So we see the Sun as it was about $8$ minutes ago.',
    },
  },
  {
    kind: 'problem',
    id: 'problem-15',
    grade: 10,
    question: {
      mn: 'Тайван байдлаас $4$ м/с² хурдатгалтай хөдөлсөн бие $3$ с-д хэдэн метр зам туулах вэ?',
      en: 'A body starts from rest with an acceleration of $4$ m/s². How far does it travel in $3$ s?',
    },
    answer: { mn: '$s = 18$ м', en: '$s = 18$ m' },
    solution: {
      mn: '$s = \\frac{at^2}{2} = \\frac{4 \\cdot 3^2}{2} = 18$ м.',
      en: '$s = \\frac{at^2}{2} = \\frac{4 \\cdot 3^2}{2} = 18$ m.',
    },
  },
  {
    kind: 'tip',
    id: 'tip-16',
    grade: 10,
    title: { mn: 'Эхлээд зураг зур', en: 'Draw a diagram first' },
    text: {
      mn: 'Динамикийн бодлогод эхлээд зураг зурж, биед үйлчлэх бүх хүчийг сумаар тэмдэглэ: хүндийн хүч, тулгуурын урвалын хүч, үрэлтийн хүч гэх мэт. Үүний дараа л Ньютоны хоёрдугаар хуулийг бич.',
      en: 'In dynamics problems, first draw a diagram and mark every force acting on the body with an arrow: gravity, the normal force, friction and so on. Only then write down the second law of Newton.',
    },
  },
  {
    kind: 'problem',
    id: 'problem-16',
    grade: 10,
    question: {
      mn: 'Масс нь $1500$ кг машинд $2$ м/с² хурдатгал олгохын тулд ямар тэнцүү үйлчлэгч хүч шаардлагатай вэ?',
      en: 'What net force is needed to give a $1500$ kg car an acceleration of $2$ m/s²?',
    },
    answer: { mn: '$F = 3000$ Н', en: '$F = 3000$ N' },
    solution: {
      mn: 'Ньютоны II хуулиар $F = ma = 1500 \\cdot 2 = 3000$ Н.',
      en: 'By the second law of Newton, $F = ma = 1500 \\cdot 2 = 3000$ N.',
    },
  },
  {
    kind: 'tip',
    id: 'tip-17',
    grade: 9,
    title: { mn: 'Утсан дээрх шувуу', en: 'Birds on a power line' },
    text: {
      mn: 'Өндөр хүчдэлийн нэг утсан дээр суусан шувуугаар гүйдэл бараг гүйдэггүй, учир нь хоёр хөлийнх нь хоорондох хүчдэл бараг тэг. Харин нэг зэрэг хоёр утсанд, эсвэл утас ба шонд хүрвэл маш аюултай.',
      en: 'Almost no current flows through a bird sitting on a single high-voltage wire, because the voltage between its two feet is nearly zero. Touching two wires at once, or a wire and the pole, is extremely dangerous.',
    },
  },
  {
    kind: 'problem',
    id: 'problem-17',
    grade: 10,
    question: {
      mn: '$20$ м өндрөөс чөлөөт унасан чулуу хэдэн секундэд газарт хүрэх вэ? Агаарын эсэргүүцлийг тооцохгүй, $g \\approx 10$ м/с².',
      en: 'A stone falls freely from a height of $20$ m. How many seconds does it take to reach the ground? Ignore air resistance, $g \\approx 10$ m/s².',
    },
    answer: { mn: '$t = 2$ с', en: '$t = 2$ s' },
    solution: {
      mn: '$h = \\frac{gt^2}{2} \\Rightarrow t = \\sqrt{\\frac{2h}{g}} = \\sqrt{\\frac{2 \\cdot 20}{10}} = 2$ с.',
      en: '$h = \\frac{gt^2}{2} \\Rightarrow t = \\sqrt{\\frac{2h}{g}} = \\sqrt{\\frac{2 \\cdot 20}{10}} = 2$ s.',
    },
  },
  {
    kind: 'tip',
    id: 'tip-18',
    grade: 7,
    title: { mn: 'Цана ба хурц хутга', en: 'Skis and sharp knives' },
    text: {
      mn: 'Цанатай хүн цасанд бараг шигдэхгүй, харин гуталтай хүн шигддэг. Жин ижил ч цаны талбай их тул даралт $p = F/S$ бага болдог. Хурц хутга сайн огтолдог нь эсрэгээрээ: ирний талбай бага тул даралт их.',
      en: 'A person on skis barely sinks into snow, but in boots they do. The weight is the same, but the skis have a larger area, so the pressure $p = F/S$ is smaller. A sharp knife cuts well for the opposite reason: the small area of the blade gives a large pressure.',
    },
  },
  {
    kind: 'problem',
    id: 'problem-18',
    grade: 6,
    question: {
      mn: 'Автобус $36$ км/ц хурдтай явж байна. Энэ хурдыг м/с-ээр илэрхийл.',
      en: 'A bus travels at $36$ km/h. Express this speed in m/s.',
    },
    answer: { mn: '$v = 10$ м/с', en: '$v = 10$ m/s' },
    solution: {
      mn: '$36$ км $= 36\\,000$ м, $1$ ц $= 3600$ с. $v = 36\\,000/3600 = 10$ м/с.',
      en: '$36$ km $= 36\\,000$ m, $1$ h $= 3600$ s. $v = 36\\,000/3600 = 10$ m/s.',
    },
  },
  {
    kind: 'tip',
    id: 'tip-19',
    grade: 8,
    title: { mn: 'Термос хэрхэн дулаан хадгалдаг вэ?', en: 'How does a vacuum flask keep heat?' },
    text: {
      mn: 'Термосын хоёр ханын хооронд вакуум байдаг тул дулаан дамжуулалт ба конвекцоор бараг алдагдахгүй. Ханын мөнгөлөг гадаргуу дулааны цацрагийг ойлгон буцаадаг.',
      en: 'There is a vacuum between the two walls of a flask, so almost no heat is lost by conduction or convection. The shiny silvered walls reflect thermal radiation back.',
    },
  },
  {
    kind: 'problem',
    id: 'problem-19',
    grade: 11,
    question: {
      mn: 'Фокусын зай нь $10$ см цуглуулагч линзээс $30$ см зайд биет байрлав. Дүрс линзээс ямар зайд үүсэх вэ?',
      en: 'An object is placed $30$ cm from a converging lens with a focal length of $10$ cm. How far from the lens is the image formed?',
    },
    answer: { mn: '$f = 15$ см', en: '$f = 15$ cm' },
    solution: {
      mn: '$\\frac{1}{F} = \\frac{1}{d} + \\frac{1}{f} \\Rightarrow \\frac{1}{f} = \\frac{1}{10} - \\frac{1}{30} = \\frac{2}{30}$, тэгэхээр $f = 15$ см.',
      en: '$\\frac{1}{F} = \\frac{1}{d} + \\frac{1}{f} \\Rightarrow \\frac{1}{f} = \\frac{1}{10} - \\frac{1}{30} = \\frac{2}{30}$, so $f = 15$ cm.',
    },
  },
  {
    kind: 'tip',
    id: 'tip-20',
    title: { mn: 'Өгсөн, олох, бодолт', en: 'Given, find, solution' },
    text: {
      mn: 'Бодлогыг «Өгсөн», «Олох», «Бодолт» гэсэн гурван хэсэгт хувааж бич. Өгөгдлийг эхлээд СИ нэгжид шилжүүлбэл алдаа ихээхэн багасна.',
      en: 'Write every problem in three parts: “Given”, “Find” and “Solution”. Converting the data to SI units first greatly reduces mistakes.',
    },
  },
  {
    kind: 'problem',
    id: 'problem-20',
    grade: 11,
    question: {
      mn: 'Агаар дахь дууны хурд $340$ м/с. Давтамж нь $170$ Гц дууны долгионы уртыг ол.',
      en: 'The speed of sound in air is $340$ m/s. Find the wavelength of a sound with a frequency of $170$ Hz.',
    },
    answer: { mn: '$\\lambda = 2$ м', en: '$\\lambda = 2$ m' },
    solution: {
      mn: '$\\lambda = v/\\nu = 340/170 = 2$ м.',
      en: '$\\lambda = v/\\nu = 340/170 = 2$ m.',
    },
  },
  {
    kind: 'tip',
    id: 'tip-21',
    grade: 7,
    title: { mn: 'Алх ба өд', en: 'The hammer and the feather' },
    text: {
      mn: 'Агааргүй орчинд хүнд, хөнгөн бүх бие ижил хурдатгалтай унана. 1971 онд «Аполлон-15»-ын нисгэгч Сар дээр алх, өд хоёрыг зэрэг унагахад хоёулаа нэгэн зэрэг гадаргууд хүрсэн.',
      en: 'In a vacuum, heavy and light bodies fall with the same acceleration. In 1971 an Apollo 15 astronaut dropped a hammer and a feather together on the Moon, and both hit the surface at the same moment.',
    },
  },
  {
    kind: 'problem',
    id: 'problem-21',
    grade: 11,
    question: {
      mn: 'Дүүжин $10$ с-д $20$ бүтэн хэлбэлзэл хийв. Хэлбэлзлийн үе ба давтамжийг ол.',
      en: 'A pendulum makes $20$ complete oscillations in $10$ s. Find the period and the frequency.',
    },
    answer: { mn: '$T = 0{,}5$ с, $\\nu = 2$ Гц', en: '$T = 0.5$ s, $\\nu = 2$ Hz' },
    solution: {
      mn: '$T = t/N = 10/20 = 0{,}5$ с. $\\nu = 1/T = 1/0{,}5 = 2$ Гц.',
      en: '$T = t/N = 10/20 = 0.5$ s. $\\nu = 1/T = 1/0.5 = 2$ Hz.',
    },
  },
  {
    kind: 'tip',
    id: 'tip-22',
    grade: 6,
    title: { mn: 'Өвөл яагаад хүйтэн байдаг вэ?', en: 'Why is winter cold?' },
    text: {
      mn: 'Улирал солигдох шалтгаан нь Нар хүртэлх зай биш, Дэлхийн тэнхлэг $23{,}5^\\circ$ хазайсан явдал юм. Дэлхий Нарт хамгийн ойртдог нь 1-р сарын эхээр буюу Хойд хагас бөмбөрцөгт өвөл байх үе.',
      en: 'Seasons are caused not by the distance to the Sun but by the $23.5^\\circ$ tilt of the axis of the Earth. The Earth is actually closest to the Sun in early January, during the northern winter.',
    },
  },
  {
    kind: 'problem',
    id: 'problem-22',
    grade: 11,
    question: {
      mn: 'Тогтмол температурт хийн даралт $100$ кПа, эзэлхүүн $6$ л байв. Хийг $2$ л эзэлхүүнтэй болтол шахвал даралт ямар болох вэ?',
      en: 'At constant temperature a gas has a pressure of $100$ kPa and a volume of $6$ L. What is the pressure after it is compressed to $2$ L?',
    },
    answer: { mn: '$p_2 = 300$ кПа', en: '$p_2 = 300$ kPa' },
    solution: {
      mn: '$p_1V_1 = p_2V_2 \\Rightarrow p_2 = \\frac{100 \\cdot 6}{2} = 300$ кПа.',
      en: '$p_1V_1 = p_2V_2 \\Rightarrow p_2 = \\frac{100 \\cdot 6}{2} = 300$ kPa.',
    },
  },
  {
    kind: 'tip',
    id: 'tip-23',
    grade: 8,
    title: { mn: 'Хоёр шкал давхцах цэг', en: 'Where two scales meet' },
    text: {
      mn: '$-40$ °C ба $-40$ °F нь яг ижил температур юм. Үүнийг $t_F = 1{,}8\\,t_C + 32$ томьёонд $t_C = -40$ гэж орлуулж шалгаарай.',
      en: '$-40$ °C and $-40$ °F are exactly the same temperature. Check it by substituting $t_C = -40$ into $t_F = 1.8\\,t_C + 32$.',
    },
  },
  {
    kind: 'problem',
    id: 'problem-23',
    grade: 12,
    question: {
      mn: 'Шилний хугарлын илтгэгч $n = 1{,}5$. Шилэн дэх гэрлийн хурдыг ол ($c = 3 \\cdot 10^8$ м/с).',
      en: 'The refractive index of glass is $n = 1.5$. Find the speed of light in the glass ($c = 3 \\cdot 10^8$ m/s).',
    },
    answer: { mn: '$v = 2 \\cdot 10^8$ м/с', en: '$v = 2 \\cdot 10^8$ m/s' },
    solution: {
      mn: '$v = c/n = 3 \\cdot 10^8 / 1{,}5 = 2 \\cdot 10^8$ м/с.',
      en: '$v = c/n = 3 \\cdot 10^8 / 1.5 = 2 \\cdot 10^8$ m/s.',
    },
  },
  {
    kind: 'tip',
    id: 'tip-24',
    title: { mn: 'Угтваруудыг цээжил', en: 'Learn the prefixes' },
    text: {
      mn: 'Кило ($10^3$), мега ($10^6$), милли ($10^{-3}$), микро ($10^{-6}$). Томьёонд орлуулахаасаа өмнө бүх утгыг үндсэн СИ нэгжид шилжүүл: $5$ мА $= 0{,}005$ А.',
      en: 'Kilo ($10^3$), mega ($10^6$), milli ($10^{-3}$), micro ($10^{-6}$). Convert every value to base SI units before substituting into a formula: $5$ mA $= 0.005$ A.',
    },
  },
  {
    kind: 'problem',
    id: 'problem-24',
    grade: 12,
    question: {
      mn: 'Давтамж нь $5 \\cdot 10^{14}$ Гц фотоны энергийг ол ($h = 6{,}6 \\cdot 10^{-34}$ Ж·с).',
      en: 'Find the energy of a photon with a frequency of $5 \\cdot 10^{14}$ Hz ($h = 6.6 \\cdot 10^{-34}$ J·s).',
    },
    answer: { mn: '$E = 3{,}3 \\cdot 10^{-19}$ Ж', en: '$E = 3.3 \\cdot 10^{-19}$ J' },
    solution: {
      mn: '$E = h\\nu = 6{,}6 \\cdot 10^{-34} \\cdot 5 \\cdot 10^{14} = 3{,}3 \\cdot 10^{-19}$ Ж.',
      en: '$E = h\\nu = 6.6 \\cdot 10^{-34} \\cdot 5 \\cdot 10^{14} = 3.3 \\cdot 10^{-19}$ J.',
    },
  },
  {
    kind: 'tip',
    id: 'tip-25',
    grade: 7,
    title: { mn: 'Ган хөлөг яагаад живдэггүй вэ?', en: 'Why does a steel ship float?' },
    text: {
      mn: 'Ган хөлөг онгоц дотроо хөндий учраас маш их эзэлхүүнтэй ус шахаж гаргадаг. Шахагдсан усны жин хөлгийн жинтэй тэнцэх үед Архимедийн хүч түүнийг хөвүүлнэ.',
      en: 'A steel ship is hollow, so it pushes aside a very large volume of water. When the weight of the displaced water equals the weight of the ship, the buoyant force keeps it afloat.',
    },
  },
  {
    kind: 'problem',
    id: 'problem-25',
    grade: 7,
    question: {
      mn: 'Хөшүүргийн нэг мөрөнд тулгуураас $0{,}5$ м зайд $40$ Н хүч үйлчилж байна. Нөгөө мөрөнд тулгуураас $0{,}2$ м зайд ямар хүч үйлчилбэл хөшүүрэг тэнцвэрт байх вэ?',
      en: 'A force of $40$ N acts on a lever $0.5$ m from the pivot. What force must act on the other side, $0.2$ m from the pivot, to balance the lever?',
    },
    answer: { mn: '$F_2 = 100$ Н', en: '$F_2 = 100$ N' },
    solution: {
      mn: '$F_1 l_1 = F_2 l_2 \\Rightarrow F_2 = \\frac{40 \\cdot 0{,}5}{0{,}2} = 100$ Н.',
      en: '$F_1 l_1 = F_2 l_2 \\Rightarrow F_2 = \\frac{40 \\cdot 0.5}{0.2} = 100$ N.',
    },
  },
  {
    kind: 'tip',
    id: 'tip-26',
    grade: 8,
    title: { mn: 'Хөлс биеийг хөргөдөг', en: 'Sweat cools the body' },
    text: {
      mn: 'Арьсан дээрх ус уурших үедээ биеэс дулаан авдаг. Тиймээс хөлрөхөд бие хөрч, усанд орж гарсны дараа сэрүүхэн санагддаг.',
      en: 'Water on the skin takes heat from the body as it evaporates. That is why sweating cools you and why you feel cool after getting out of the water.',
    },
  },
  {
    kind: 'problem',
    id: 'problem-26',
    grade: 12,
    question: {
      mn: 'Цацраг идэвхт изотопын хагас задралын хугацаа $5$ хоног. Эхэндээ $80$ г байсан бол $15$ хоногийн дараа задраагүй хэдэн грамм үлдэх вэ?',
      en: 'A radioactive isotope has a half-life of $5$ days. If there are $80$ g at the start, how many grams remain undecayed after $15$ days?',
    },
    answer: { mn: '$m = 10$ г', en: '$m = 10$ g' },
    solution: {
      mn: '$15/5 = 3$ хагас задралын хугацаа өнгөрнө. $m = 80/2^3 = 10$ г.',
      en: '$15/5 = 3$ half-lives pass. $m = 80/2^3 = 10$ g.',
    },
  },
  {
    kind: 'tip',
    id: 'tip-27',
    grade: 6,
    title: { mn: 'Сарны нөгөө тал', en: 'The far side of the Moon' },
    text: {
      mn: 'Сар Дэлхийг нэг тойрох хугацаандаа өөрийн тэнхлэгээ яг нэг удаа эргэдэг. Тиймээс бид Дэлхийгээс Сарны үргэлж нэг л талыг хардаг.',
      en: 'The Moon turns once on its axis in exactly the time it takes to go once around the Earth. That is why we always see the same side of the Moon from the Earth.',
    },
  },
  {
    kind: 'problem',
    id: 'problem-27',
    grade: 11,
    question: {
      mn: 'Багтаамж нь $4 \\cdot 10^{-6}$ Ф конденсаторыг $50$ В хүчдэлд цэнэглэв. Түүний цэнэгийг ол.',
      en: 'A capacitor with a capacitance of $4 \\cdot 10^{-6}$ F is charged to $50$ V. Find its charge.',
    },
    answer: { mn: '$q = 2 \\cdot 10^{-4}$ Кл', en: '$q = 2 \\cdot 10^{-4}$ C' },
    solution: {
      mn: '$q = CU = 4 \\cdot 10^{-6} \\cdot 50 = 2 \\cdot 10^{-4}$ Кл.',
      en: '$q = CU = 4 \\cdot 10^{-6} \\cdot 50 = 2 \\cdot 10^{-4}$ C.',
    },
  },
  {
    kind: 'tip',
    id: 'tip-28',
    grade: 9,
    title: { mn: 'Удаан электрон, хурдан гэрэл', en: 'Slow electrons, instant light' },
    text: {
      mn: 'Унтраалга дармагц чийдэн асдаг ч дамжуулагч доторх электронууд секундэд миллиметрийн хэсэг орчим л шилждэг. Хэлхээгээр маш хурдан тархдаг нь цахилгаан орон юм.',
      en: 'A lamp lights up as soon as you flip the switch, yet the electrons in the wire drift only a fraction of a millimetre per second. What spreads through the circuit almost instantly is the electric field.',
    },
  },
  {
    kind: 'problem',
    id: 'problem-28',
    grade: 12,
    question: {
      mn: 'Масс нь $1$ г бодис бүхэлдээ энерги болж хувирвал хэдэн жоуль энерги ялгарах вэ? $c = 3 \\cdot 10^8$ м/с.',
      en: 'If $1$ g of matter were turned completely into energy, how many joules would be released? $c = 3 \\cdot 10^8$ m/s.',
    },
    answer: { mn: '$E = 9 \\cdot 10^{13}$ Ж', en: '$E = 9 \\cdot 10^{13}$ J' },
    solution: {
      mn: '$m = 10^{-3}$ кг. $E = mc^2 = 10^{-3} \\cdot (3 \\cdot 10^8)^2 = 9 \\cdot 10^{13}$ Ж.',
      en: '$m = 10^{-3}$ kg. $E = mc^2 = 10^{-3} \\cdot (3 \\cdot 10^8)^2 = 9 \\cdot 10^{13}$ J.',
    },
  },
  {
    kind: 'tip',
    id: 'tip-29',
    grade: 10,
    title: { mn: 'Графикийг унших', en: 'Reading motion graphs' },
    text: {
      mn: 'Зам–хугацааны графикийн налуу хурдыг, хурд–хугацааны графикийн налуу хурдатгалыг илэрхийлнэ. Харин хурд–хугацааны графикийн доорх талбай туулсан замтай тэнцүү.',
      en: 'The slope of a distance–time graph gives the speed, and the slope of a speed–time graph gives the acceleration. The area under a speed–time graph equals the distance travelled.',
    },
  },
  {
    kind: 'problem',
    id: 'problem-29',
    grade: 6,
    question: {
      mn: 'Сурагч $1$ минутад $72$ м алхав. Түүний хурдыг м/с-ээр ол.',
      en: 'A student walks $72$ m in $1$ minute. Find the speed in m/s.',
    },
    answer: { mn: '$v = 1{,}2$ м/с', en: '$v = 1.2$ m/s' },
    solution: {
      mn: '$1$ мин $= 60$ с. $v = 72/60 = 1{,}2$ м/с.',
      en: '$1$ min $= 60$ s. $v = 72/60 = 1.2$ m/s.',
    },
  },
  {
    kind: 'tip',
    id: 'tip-30',
    grade: 8,
    title: { mn: 'Өвлийн «цахилгаан цохилт»', en: 'Winter static shocks' },
    text: {
      mn: 'Монголын өвлийн хуурай агаарт ноосон цамц тайлах эсвэл төмөр бариулд хүрэхэд цахилгаан цохих нь элбэг. Чийглэг агаарт цэнэг аажмаар алдагддаг бол хуурай агаарт биед хуримтлагддаг.',
      en: 'In the dry winter air of Mongolia, static shocks are common when you take off a wool sweater or touch a metal handle. Charge slowly leaks away in humid air, but in dry air it builds up on the body.',
    },
  },
  {
    kind: 'problem',
    id: 'problem-30',
    grade: 9,
    question: {
      mn: '$100$ Вт чадалтай чийдэн өдөрт $5$ ц асдаг. Өдөрт хэдэн кВт·ц цахилгаан энерги зарцуулах вэ?',
      en: 'A $100$ W lamp is on for $5$ h a day. How many kW·h of electrical energy does it use per day?',
    },
    answer: { mn: '$E = 0{,}5$ кВт·ц', en: '$E = 0.5$ kW·h' },
    solution: {
      mn: '$P = 100$ Вт $= 0{,}1$ кВт. $E = Pt = 0{,}1 \\cdot 5 = 0{,}5$ кВт·ц.',
      en: '$P = 100$ W $= 0.1$ kW. $E = Pt = 0.1 \\cdot 5 = 0.5$ kW·h.',
    },
  },
]
