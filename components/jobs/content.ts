export type Lang = "ru" | "en"

// ── Easy-to-edit holders ──────────────────────────────────────────
// No pay figure is published yet (Vlad, 2026-11-26). Swap payChip for
// a real number in both languages below when ready. If this page ever
// gets reused for another city, swap "Лос-Анджелес" / "Los Angeles"
// in labels.areas and the headline/sub copy below.
// ───────────────────────────────────────────────────────────────────

export const COPY = {
  ru: {
    eyebrow: "Playa Cleaning · Вакансия",
    headline: "Ищем напарницу в клининг в Лос-Анджелесе",
    sub: "Долгосрочная работа, настоящие клиенты, стабильный график — не разовая подработка.",
    quote:
      "Я сама читаю каждый отклик и перезваниваю. Расскажи немного о себе — и до связи.",
    quoteAuthor: "— Алиса",
    steps: [
      "Заполни форму (займёт минуту)",
      "Алиса перезвонит и расскажет детали",
      "Договоримся о собеседовании и старте",
    ],
    benefitsTitle: "Почему у нас хорошо работать",
    benefits: [
      "Официальное оформление (W-2) — всё по закону: страховка от травм, оплачиваемые сверхурочные, больничные.",
      "Гарантированная оплата каждую неделю.",
      "График на неделю вперёд — всегда знаешь, что тебя ждёт.",
      "Научим всему, что нужно, быстро и по делу, с первого дня.",
    ],
    payChip: "Точную цифру скажем на собеседовании",
    requirementsTitle: "Что нужно",
    requirements: ["Опыт работы в клининге", "Своя машина", "Полная занятость"],
    labels: {
      fullName: "Полное имя",
      phone: "Телефон",
      experience: "Сколько лет опыта",
      areas: "В каких районах Лос-Анджелеса можешь работать?",
      car: "Есть своя машина?",
      carYes: "Да",
      carNo: "Нет",
      start: "Когда можешь начать?",
      message: "Что ещё хочешь рассказать (необязательно)",
    },
    submit: "Отправить отклик",
    sending: "Отправляем...",
    successTitle: "Отклик отправлен!",
    successBody:
      "Алиса свяжется с тобой по телефону, который ты указала, в ближайшее время.",
    sendAnother: "Отправить ещё один отклик",
    errorGeneric: "Не получилось отправить. Позвони или напиши нам:",
    carRequired: "Пожалуйста, укажи, есть ли у тебя машина.",
    preferCall: "Хочешь просто позвонить?",
  },
  en: {
    eyebrow: "Playa Cleaning · Hiring",
    headline: "We're hiring a house cleaner in Los Angeles",
    sub: "Steady, long-term work with real clients and a set schedule — not a one-day gig.",
    quote:
      "I read every application myself and call you back. Tell me a bit about yourself — talk soon.",
    quoteAuthor: "— Alicia",
    steps: [
      "Fill out the form (takes a minute)",
      "Alicia calls you back with the details",
      "We set up an interview and a start date",
    ],
    benefitsTitle: "Why work with us",
    benefits: [
      "Official W-2 employment — injury insurance, paid overtime, sick days, all by the book.",
      "Guaranteed weekly pay.",
      "Your schedule set a week ahead — you always know what's coming.",
      "Full training, fast and clear, from day one.",
    ],
    payChip: "We'll share the exact number when we talk",
    requirementsTitle: "What we're looking for",
    requirements: ["House cleaning experience", "Your own car", "Full-time availability"],
    labels: {
      fullName: "Full name",
      phone: "Phone number",
      experience: "Years of experience",
      areas: "Which LA areas can you work in?",
      car: "Do you have your own car?",
      carYes: "Yes",
      carNo: "No",
      start: "When can you start?",
      message: "Anything else you'd like us to know (optional)",
    },
    submit: "Send application",
    sending: "Sending...",
    successTitle: "Application sent!",
    successBody: "Alicia will call you back at the number you gave soon.",
    sendAnother: "Send another application",
    errorGeneric: "Couldn't send that. Call or text us:",
    carRequired: "Please tell us if you have a car.",
    preferCall: "Prefer to just call?",
  },
} as const
