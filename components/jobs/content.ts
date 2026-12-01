export type Lang = "ru" | "en"

// ── Easy-to-edit holders ──────────────────────────────────────────
// Pay (Vlad, 2026-11-30): $1,000 a week after training; training paid
// $740 a week for 2 weeks. Extras: gas between clients, tips, review bonuses
// (no amounts set yet). They sit in headlines, facts and benefits[1], [2]
// in both languages. If this page is reused
// for another city, swap "Лос-Анджелес" / "Los Angeles" in the headline,
// the areas label and the placeholders below.
// ───────────────────────────────────────────────────────────────────

export const COPY = {
  ru: {
    eyebrow: "Вакансия · Playa Cleaning",
    // A/B/C tests (Vlad, 2026-11-25): each visitor gets one headline and one
    // quote, picked on the server and kept in a cookie. The application
    // email and analytics say which ones (A, B or C).
    headlines: [
      "Ищем напарницу в клининг в Лос-Анджелесе: $1,000 в неделю",
      "Работа в клининге в Лос-Анджелесе: $1,000 в неделю, W-2",
      "Постоянная работа в клининге в Лос-Анджелесе: $1,000 в неделю",
    ],
    sub: "Долгосрочная работа, постоянные клиенты и график на неделю вперёд.",
    cta: "Откликнуться",
    facts: ["$1,000 в неделю после обучения", "Бензин, чаевые и бонусы", "Оформление W-2"],
    quotes: [
      "Я сама убираю каждый день и знаю, как важно заранее знать график и вовремя получать деньги. Поэтому у нас всё так и устроено.",
      "Ко мне постоянно возвращаются одни и те же клиенты. Мне нужна напарница, которой я смогу их доверить.",
      "Я ищу напарницу надолго — человека, с которым приятно работать рядом каждый день.",
    ],
    quoteAuthor: "Алиса, владелица Playa Cleaning",
    benefitsTitle: "Почему у нас хорошо работать",
    benefits: [
      {
        title: "Официально, по W-2",
        text: "Страховка от травм, оплачиваемые сверхурочные и больничные. Всё по закону.",
      },
      {
        title: "$1,000 в неделю после обучения",
        text: "Полная неделя, 40 часов. Выплата каждую неделю. Обучение оплачивается: $740 в неделю, 2 недели.",
      },
      {
        title: "Бензин, чаевые и бонусы",
        text: "Компенсируем бензин на поездки между клиентами. Чаевые от клиентов и бонусы за хорошие отзывы идут сверху.",
      },
      {
        title: "Обучение с первого дня",
        text: "Покажем, как мы убираем: быстро, понятно и по делу.",
      },
    ],
    photosTitle: "Так выглядит наша работа",
    requirementsTitle: "Что нужно",
    requirements: ["Своя машина", "Полная занятость", "Опыт в клининге будет плюсом"],
    stepsTitle: "Как это работает",
    steps: [
      "Заполни форму — это займёт минуту",
      "Алиса свяжется и расскажет детали",
      "Договоримся о собеседовании и старте",
    ],
    formTitle: "Оставь отклик",
    formSub:
      "Алиса читает каждый отклик. Если ты нам подходишь — она свяжется с тобой.",
    labels: {
      fullName: "Полное имя",
      phone: "Телефон",
      experience: "Опыт в клининге",
      areas: "В каких районах ЛА можешь работать?",
      car: "Есть своя машина?",
      carYes: "Да",
      carNo: "Нет",
      start: "Когда можешь начать?",
      message: "Что ещё хочешь рассказать",
      optional: "необязательно",
    },
    placeholders: {
      experience: "Например, 3 года",
      areas: "Например, Санта-Моника, Калвер-Сити",
      start: "Например, со следующей недели",
    },
    submit: "Отправить отклик",
    sending: "Отправляем...",
    successTitle: "Отклик отправлен!",
    successBody: "Спасибо! Если ты нам подходишь, Алиса свяжется с тобой.",
    sendAnother: "Отправить ещё один отклик",
    errorGeneric: "Не получилось отправить. Позвони или напиши нам:",
    carRequired: "Пожалуйста, укажи, есть ли у тебя машина.",
    preferCall: "Удобнее позвонить или написать?",
  },
  en: {
    eyebrow: "Hiring · Playa Cleaning",
    headlines: [
      "We're hiring a house cleaner in Los Angeles: $1,000 a week",
      "Cleaning job in Los Angeles: $1,000 a week, W-2",
      "Steady house cleaning work in Los Angeles: $1,000 a week",
    ],
    sub: "Long-term work with regular clients and your schedule set a week ahead.",
    cta: "Apply now",
    facts: ["$1,000 a week after training", "Gas, tips and bonuses", "W-2 employment"],
    quotes: [
      "I clean homes myself every day, and I know how much it matters to know your schedule ahead and get paid on time. That's how we run things here.",
      "The same clients keep coming back to me. I need a partner I can trust them with.",
      "I'm looking for a long-term partner — someone who's great to work alongside every day.",
    ],
    quoteAuthor: "Alicia, owner of Playa Cleaning",
    benefitsTitle: "Why work with us",
    benefits: [
      {
        title: "Official W-2 job",
        text: "Injury insurance, paid overtime and sick days. All by the book.",
      },
      {
        title: "$1,000 a week after training",
        text: "Full week, 40 hours. Paid every week. Training is paid: $740 a week for 2 weeks.",
      },
      {
        title: "Gas, tips and bonuses",
        text: "We pay for your gas between clients. Tips from clients and bonuses for good reviews come on top.",
      },
      {
        title: "Training from day one",
        text: "We'll show you how we clean: fast, clear and practical.",
      },
    ],
    photosTitle: "What our work looks like",
    requirementsTitle: "What we're looking for",
    requirements: [
      "Your own car",
      "Full-time availability",
      "Cleaning experience is a plus",
    ],
    stepsTitle: "How it works",
    steps: [
      "Fill out the form — it takes a minute",
      "Alicia gets in touch with the details",
      "We set up an interview and a start date",
    ],
    formTitle: "Apply",
    formSub:
      "Alicia reads every application. If you're a good fit, she'll get in touch.",
    labels: {
      fullName: "Full name",
      phone: "Phone number",
      experience: "Cleaning experience",
      areas: "Which LA areas can you work in?",
      car: "Do you have your own car?",
      carYes: "Yes",
      carNo: "No",
      start: "When can you start?",
      message: "Anything else you'd like us to know",
      optional: "optional",
    },
    placeholders: {
      experience: "For example, 3 years",
      areas: "For example, Santa Monica, Culver City",
      start: "For example, next week",
    },
    submit: "Send application",
    sending: "Sending...",
    successTitle: "Application sent!",
    successBody: "Thank you! If you're a good fit, Alicia will get in touch.",
    sendAnother: "Send another application",
    errorGeneric: "Couldn't send that. Call or text us:",
    carRequired: "Please tell us if you have a car.",
    preferCall: "Prefer to call or message?",
  },
} as const
