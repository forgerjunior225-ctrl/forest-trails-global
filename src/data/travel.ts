import lake from "@/assets/dest-lake.jpg";
import camp from "@/assets/dest-camp.jpg";
import mountain from "@/assets/dest-mountain.jpg";
import waterfall from "@/assets/dest-waterfall.jpg";
import river from "@/assets/dest-river.jpg";
import cabin from "@/assets/dest-cabin.jpg";
import type { Lang } from "@/lib/i18n";

export type L10n = Record<Lang, string>;

export type Destination = {
  id: string;
  image: string;
  name: L10n;
  country: L10n;
  summary: L10n;
  category: CategoryId;
  rating: number;
  price: number;
  days: number;
};

export type CategoryId =
  | "mountains"
  | "lakes"
  | "forests"
  | "camping"
  | "beach"
  | "historical"
  | "family"
  | "adventure"
  | "luxury";

export const CATEGORIES: CategoryId[] = [
  "mountains",
  "lakes",
  "forests",
  "camping",
  "adventure",
  "family",
  "historical",
  "luxury",
];

export const IMAGES = { lake, camp, mountain, waterfall, river, cabin };

export const DESTINATIONS: Destination[] = [
  {
    id: "emerald-lake",
    image: lake,
    name: { ru: "Изумрудное озеро", uz: "Zumrad ko'l", en: "Emerald Lake" },
    country: { ru: "Швейцария", uz: "Shveytsariya", en: "Switzerland" },
    summary: {
      ru: "Бирюзовая вода в окружении хвойного леса и отражений вершин.",
      uz: "Ninabargli o'rmon va cho'qqilar aksi bilan o'ralgan feruza suv.",
      en: "Turquoise water framed by pine forest and mirrored peaks.",
    },
    category: "lakes",
    rating: 4.9,
    price: 340,
    days: 3,
  },
  {
    id: "silver-ridge",
    image: mountain,
    name: { ru: "Серебряный хребет", uz: "Kumush tizma", en: "Silver Ridge" },
    country: { ru: "Грузия", uz: "Gruziya", en: "Georgia" },
    summary: {
      ru: "Рассветный траверс по гребню с видом на снежные пики.",
      uz: "Qorli cho'qqilar manzarasi bilan tong traversi.",
      en: "A sunrise ridge traverse above snow-capped summits.",
    },
    category: "mountains",
    rating: 4.8,
    price: 520,
    days: 5,
  },
  {
    id: "moss-canyon",
    image: waterfall,
    name: { ru: "Моховой каньон", uz: "Yosunli kanyon", en: "Moss Canyon" },
    country: { ru: "Исландия", uz: "Islandiya", en: "Iceland" },
    summary: {
      ru: "Водопад в зелёном каньоне с лучами света сквозь туман.",
      uz: "Tuman orasidan nur tushadigan yashil kanyondagi sharshara.",
      en: "A waterfall in a green canyon lit by beams through the mist.",
    },
    category: "forests",
    rating: 4.7,
    price: 410,
    days: 4,
  },
  {
    id: "starlight-camp",
    image: camp,
    name: { ru: "Звёздный кемпинг", uz: "Yulduzli kemping", en: "Starlight Camp" },
    country: { ru: "Кыргызстан", uz: "Qirg'iziston", en: "Kyrgyzstan" },
    summary: {
      ru: "Ночёвка на альпийском лугу под чистым звёздным небом.",
      uz: "Musaffo yulduzli osmon ostida alp o'tloqida tunash.",
      en: "A night on an alpine meadow beneath a clear starry sky.",
    },
    category: "camping",
    rating: 4.9,
    price: 180,
    days: 2,
  },
  {
    id: "amber-river",
    image: river,
    name: { ru: "Янтарная река", uz: "Qahrabo daryo", en: "Amber River" },
    country: { ru: "Словения", uz: "Sloveniya", en: "Slovenia" },
    summary: {
      ru: "Сплав на каяке среди осеннего леса и тихих поворотов.",
      uz: "Kuzgi o'rmon orasida kayakda sokin oqim bo'ylab sayohat.",
      en: "Kayaking through autumn forest and quiet river bends.",
    },
    category: "adventure",
    rating: 4.6,
    price: 260,
    days: 3,
  },
  {
    id: "pine-cabin",
    image: cabin,
    name: { ru: "Сосновая резиденция", uz: "Qarag'ay qarorgohi", en: "Pine Retreat" },
    country: { ru: "Финляндия", uz: "Finlyandiya", en: "Finland" },
    summary: {
      ru: "Стеклянный дом в сосновом бору с сауной и тишиной.",
      uz: "Sauna va sukunatli qarag'ayzordagi shishali uy.",
      en: "A glass cabin in a pine grove with sauna and silence.",
    },
    category: "luxury",
    rating: 5,
    price: 690,
    days: 4,
  },
];

export type Tour = {
  id: string;
  destinationId: string;
  title: L10n;
  guide: string;
  level: L10n;
  days: number;
  price: number;
  rating: number;
};

export const TOURS: Tour[] = [
  {
    id: "t1",
    destinationId: "silver-ridge",
    title: {
      ru: "Восхождение на Серебряный хребет",
      uz: "Kumush tizmaga chiqish",
      en: "Silver Ridge Ascent",
    },
    guide: "Alina Karimova",
    level: { ru: "Сложный", uz: "Qiyin", en: "Hard" },
    days: 5,
    price: 620,
    rating: 4.9,
  },
  {
    id: "t2",
    destinationId: "emerald-lake",
    title: {
      ru: "Озёрное кольцо за 3 дня",
      uz: "3 kunda ko'l halqasi",
      en: "Lake Loop in 3 days",
    },
    guide: "Marco Bianchi",
    level: { ru: "Средний", uz: "O'rtacha", en: "Moderate" },
    days: 3,
    price: 380,
    rating: 4.8,
  },
  {
    id: "t3",
    destinationId: "starlight-camp",
    title: {
      ru: "Кемпинг под звёздами",
      uz: "Yulduzlar ostida kemping",
      en: "Camping under the stars",
    },
    guide: "Nodira Yusupova",
    level: { ru: "Лёгкий", uz: "Oson", en: "Easy" },
    days: 2,
    price: 190,
    rating: 4.9,
  },
  {
    id: "t4",
    destinationId: "amber-river",
    title: {
      ru: "Каякинг по Янтарной реке",
      uz: "Qahrabo daryoda kayaking",
      en: "Amber River kayaking",
    },
    guide: "Tom Fischer",
    level: { ru: "Средний", uz: "O'rtacha", en: "Moderate" },
    days: 3,
    price: 275,
    rating: 4.7,
  },
  {
    id: "t5",
    destinationId: "moss-canyon",
    title: {
      ru: "Фототур: водопады и туман",
      uz: "Fototur: sharsharalar va tuman",
      en: "Photo tour: waterfalls & mist",
    },
    guide: "Sara Lind",
    level: { ru: "Лёгкий", uz: "Oson", en: "Easy" },
    days: 4,
    price: 430,
    rating: 4.8,
  },
  {
    id: "t6",
    destinationId: "pine-cabin",
    title: {
      ru: "Тихий ретрит в сосновом лесу",
      uz: "Qarag'ayzorda sokin retrit",
      en: "Quiet retreat in the pines",
    },
    guide: "Elias Virtanen",
    level: { ru: "Лёгкий", uz: "Oson", en: "Easy" },
    days: 4,
    price: 720,
    rating: 5,
  },
];

export const GUIDES = [
  {
    name: "Alina Karimova",
    initials: "AK",
    trips: 184,
    rating: 4.9,
    spec: { ru: "Горные восхождения", uz: "Tog'ga chiqish", en: "Mountaineering" } as L10n,
  },
  {
    name: "Marco Bianchi",
    initials: "MB",
    trips: 132,
    rating: 4.8,
    spec: { ru: "Озёра и треккинг", uz: "Ko'llar va trekking", en: "Lakes & trekking" } as L10n,
  },
  {
    name: "Nodira Yusupova",
    initials: "NY",
    trips: 97,
    rating: 5,
    spec: { ru: "Кемпинг и семьи", uz: "Kemping va oilalar", en: "Camping & families" } as L10n,
  },
  {
    name: "Sara Lind",
    initials: "SL",
    trips: 76,
    rating: 4.9,
    spec: { ru: "Фототуры", uz: "Fototurlar", en: "Photo tours" } as L10n,
  },
];

export const REVIEWS = [
  {
    name: "Дмитрий В.",
    rating: 5,
    text: {
      ru: "Маршрут по озёрам был идеально спланирован — от трансфера до последнего привала.",
      uz: "Ko'llar bo'ylab marshrut mukammal rejalashtirilgan edi.",
      en: "The lake route was perfectly planned, from transfer to the last camp.",
    } as L10n,
  },
  {
    name: "Gulnora S.",
    rating: 5,
    text: {
      ru: "Впервые ночевала в горах и совсем не переживала: гид продумал всё.",
      uz: "Birinchi marta tog'da tunadim va umuman xavotir olmadim.",
      en: "My first night in the mountains and I never worried once.",
    } as L10n,
  },
  {
    name: "James R.",
    rating: 4,
    text: {
      ru: "Планировщик бюджета сэкономил нам почти 300 евро на поездке.",
      uz: "Byudjet rejalashtiruvchi bizga 300 yevroga yaqin tejadi.",
      en: "The budget planner saved us nearly 300 euros on the trip.",
    } as L10n,
  },
];

export const POSTS = [
  {
    id: "packing",
    image: camp,
    title: {
      ru: "Идеальный рюкзак на 3 дня в лесу",
      uz: "O'rmonda 3 kunga ideal ryukzak",
      en: "The perfect 3-day forest backpack",
    } as L10n,
    excerpt: {
      ru: "Что взять, что оставить дома и как уложиться в 9 кг.",
      uz: "Nima olish, nimani uyda qoldirish va 9 kg ichida qolish.",
      en: "What to take, what to leave and how to stay under 9 kg.",
    } as L10n,
    tag: { ru: "Кемпинг", uz: "Kemping", en: "Camping" } as L10n,
  },
  {
    id: "photo",
    image: waterfall,
    title: {
      ru: "Съёмка водопадов: свет и выдержка",
      uz: "Sharshara suratga olish: yorug'lik va ekspozitsiya",
      en: "Shooting waterfalls: light and shutter",
    } as L10n,
    excerpt: {
      ru: "Практическое руководство по съёмке воды в лесу.",
      uz: "O'rmonda suvni suratga olish bo'yicha amaliy qo'llanma.",
      en: "A practical guide to photographing water in forests.",
    } as L10n,
    tag: { ru: "Фото", uz: "Foto", en: "Photography" } as L10n,
  },
  {
    id: "trails",
    image: mountain,
    title: {
      ru: "7 недооценённых горных троп",
      uz: "7 ta e'tibordan chetda qolgan tog' so'qmoqlari",
      en: "7 underrated mountain trails",
    } as L10n,
    excerpt: {
      ru: "Тропы без очередей, но с лучшими панорамами сезона.",
      uz: "Navbatsiz, ammo mavsumning eng zo'r manzarali so'qmoqlari.",
      en: "Trails without crowds but with the best panoramas of the season.",
    } as L10n,
    tag: { ru: "Маршруты", uz: "Marshrutlar", en: "Routes" } as L10n,
  },
];

export const FAQ = [
  {
    q: {
      ru: "Нужен ли опыт для многодневных маршрутов?",
      uz: "Ko'p kunlik marshrutlar uchun tajriba kerakmi?",
      en: "Do I need experience for multi-day routes?",
    } as L10n,
    a: {
      ru: "Нет. У каждого маршрута указан уровень сложности, и всегда есть лёгкие варианты с гидом.",
      uz: "Yo'q. Har bir marshrutda qiyinlik darajasi ko'rsatilgan va gid bilan oson variantlar bor.",
      en: "No. Every route shows a difficulty level and there are always easy guided options.",
    } as L10n,
  },
  {
    q: {
      ru: "Работает ли платформа офлайн?",
      uz: "Platforma oflayn ishlaydimi?",
      en: "Does the platform work offline?",
    } as L10n,
    a: {
      ru: "Карты маршрутов и чек-листы сохраняются локально, чтобы оставаться доступными без связи.",
      uz: "Marshrut xaritalari va ro'yxatlar aloqasiz ham ochilishi uchun lokal saqlanadi.",
      en: "Route maps and checklists are stored locally so they stay available without a signal.",
    } as L10n,
  },
  {
    q: {
      ru: "Можно ли поехать с детьми?",
      uz: "Bolalar bilan borish mumkinmi?",
      en: "Can I travel with children?",
    } as L10n,
    a: {
      ru: "Да, у нас есть отдельная категория семейных маршрутов с короткими переходами.",
      uz: "Ha, qisqa o'tishli oilaviy marshrutlar alohida toifada.",
      en: "Yes, there is a dedicated family category with short daily stages.",
    } as L10n,
  },
];

export const MAP_POINTS = [
  { id: "p1", x: 22, y: 34, type: "peak", label: { ru: "Пик Ая", uz: "Aya cho'qqisi", en: "Aya Peak" } as L10n },
  { id: "p2", x: 46, y: 58, type: "lake", label: { ru: "Озеро Тишины", uz: "Sukunat ko'li", en: "Silence Lake" } as L10n },
  { id: "p3", x: 68, y: 30, type: "camp", label: { ru: "Кемпинг Кедр", uz: "Kedr kemping", en: "Cedar Camp" } as L10n },
  { id: "p4", x: 78, y: 66, type: "waterfall", label: { ru: "Водопад Шёпот", uz: "Shivir sharshara", en: "Whisper Falls" } as L10n },
  { id: "p5", x: 34, y: 76, type: "park", label: { ru: "Нац. парк Бор", uz: "Bor milliy bog'i", en: "Bor National Park" } as L10n },
];