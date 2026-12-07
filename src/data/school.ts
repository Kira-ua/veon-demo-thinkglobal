// All values come from veon/client.json (company.products_services, contacts, socials, facts B-F…)
// and audit/screens/home-desktop-s02…s04.png. Nothing here is invented.

export const TELEGRAM = "https://t.me/thg24_bot";
export const VIBER = "viber://pa?chatURI=thg24";
export const EMAIL_MAIN = "th24@thinkglobal.xyz";
export const EMAIL_DOCS = "documents@pzo-thinkglobal.com.ua";
export const SOON = "Розділ у розробці";

export interface Segment { s: number; e: number; label: string; }
export interface Format {
  id: string;
  name: string;
  ideal: string;
  time: string;
  segments: Segment[];
  flexible?: boolean;
  grades: string;
  price: string;
  priceNote: string;
  lessons: string;
}

export const formats: Format[] = [
  {
    id: "full",
    name: "Повний день",
    ideal: "Повноцінна альтернатива офлайн-школі — сильні знання.",
    time: "09:00–15:00",
    segments: [{ s: 9, e: 15, label: "09:00–15:00" }],
    grades: "1–11 класи",
    price: "6 800 / 7 960 ₴",
    priceNote: "1–5 кл. / 6–11 кл. · за 4 тижні",
    lessons: "64–100 уроків",
  },
  {
    id: "second",
    name: "Друга зміна",
    ideal: "Коли ранок зайнятий, або як додаткова українська освіта до школи за кордоном.",
    time: "15:00–17:00 або 17:00–20:00",
    segments: [
      { s: 15, e: 17, label: "15:00–17:00" },
      { s: 17, e: 20, label: "17:00–20:00" },
    ],
    grades: "1–11 класи",
    price: "4 500 ₴",
    priceNote: "за 40 уроків",
    lessons: "",
  },
  {
    id: "free",
    name: "Вільне відвідування",
    ideal: "Помірне освітнє навантаження та гнучкий графік — зокрема для навчання з-за кордону.",
    time: "14:00–16:00",
    segments: [{ s: 14, e: 16, label: "14:00–16:00" }],
    grades: "1–10 класи",
    price: "2 200 ₴",
    priceNote: "за 4 тижні",
    lessons: "16–32 уроки",
  },
  {
    id: "self",
    name: "Без вчителя",
    ideal: "Самопідготовка на екстернаті: платформа, тести, персональний куратор.",
    time: "у зручний час",
    segments: [{ s: 8, e: 21, label: "у зручний час" }],
    flexible: true,
    grades: "1–11 класи",
    price: "Вартість — у Telegram",
    priceNote: "уточніть у менеджера",
    lessons: "самостійно на платформі",
  },
];

/** Hours on the axis, 08:00–21:00. */
export const hours = Array.from({ length: 14 }, (_, i) => 8 + i);
export const hh = (h: number) => `${String(h).padStart(2, "0")}:00`;

/** Real schedule: 1 клас, «Повний день», 2026-27 н. р. (home-desktop-s04.png). */
export const lessonsByDay: Record<string, { t: string; subject: string }[]> = {
  mon: [{ t: "10:00", subject: "Математика" }, { t: "12:00", subject: "Навчання грамоти" }, { t: "13:00", subject: "Англійська мова" }],
  tue: [{ t: "10:00", subject: "Математика" }, { t: "12:00", subject: "Навчання грамоти" }, { t: "13:00", subject: "Англійська мова" }],
  wed: [{ t: "10:00", subject: "Математика" }, { t: "12:00", subject: "Навчання грамоти" }, { t: "13:00", subject: "Англійська мова" }],
  thu: [{ t: "10:00", subject: "Математика" }, { t: "12:00", subject: "Навчання грамоти" }, { t: "13:00", subject: "Англійська мова" }],
  fri: [{ t: "10:00", subject: "Математика" }, { t: "11:00", subject: "Я досліджую світ" }, { t: "12:00", subject: "Навчання грамоти" }, { t: "13:00", subject: "Англійська мова" }],
};
export const days = [
  { id: "mon", short: "Пн", full: "Понеділок" },
  { id: "tue", short: "Вт", full: "Вівторок" },
  { id: "wed", short: "Ср", full: "Середа" },
  { id: "thu", short: "Чт", full: "Четвер" },
  { id: "fri", short: "Пт", full: "П’ятниця" },
];

export const socials = [
  { name: "Instagram", url: "https://www.instagram.com/thinkglobal.xyz/" },
  { name: "Facebook", url: "https://www.facebook.com/ThinkGlobal.xyz" },
  { name: "TikTok", url: "https://www.tiktok.com/@thinkglobal.ua" },
  { name: "YouTube", url: "https://www.youtube.com/@thinkglobal_xyz" },
];

export const faq = [
  {
    q: "За що саме я плачу?",
    a: "Ціни вказані за 4 тижні. Кількість уроків розрахована на 4 повні тижні занять (28 днів): ви платите за проведені уроки, а не за канікули, вихідні та свята. Оплата — з балансу, від 1 ₴, списання за проведені уроки.",
  },
  {
    q: "Що означає «перший тиждень без оплати»?",
    a: "Перший тиждень навчання — без оплати. Щоб почати, напишіть у Telegram-бот ThinkGlobal або у Viber.",
  },
  {
    q: "Чи отримає дитина документ державного зразка?",
    a: "Так. Документ про освіту видає ліцензований Приватний заклад освіти «СІНКГЛОБАЛ» (ЄДРПОУ 41402059), форма — екстернат, 4 900 ₴ за клас. Документ додається до будь-якого формату.",
  },
  {
    q: "Чи можна вчитися з-за кордону?",
    a: "Так, навчання повністю онлайн — з будь-якого міста України та з-за кордону. Якщо ви за кордоном, допоможемо з документами.",
  },
  {
    q: "Де проходять уроки?",
    a: "Живі уроки проходять у Microsoft Teams. Є доступ до записів уроків.",
  },
  {
    q: "Як батьки бачать навчання?",
    a: "У застосунку ThinkGlobal для батьків (App Store, Google Play): баланс, оцінки та відвідуваність.",
  },
];
