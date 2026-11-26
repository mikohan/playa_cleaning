export type Lang = "ru" | "en"

// ── Easy-to-edit holders ──────────────────────────────────────────
// No pay figure is published yet (Vlad, 2026-11-26). When there is one,
// put it in benefits[1].text in both languages. If this page is reused
// for another city, swap "Лос-Анджелес" / "Los Angeles" in the headline,
// the areas label and the placeholders below.
// ───────────────────────────────────────────────────────────────────

export const COPY = {
  ru: {
    eyebrow: "Вакансия · Playa Cleaning",
    headline: "Ищем напарницу в клининг в Лос-Анджелесе",
    sub: "Долгосрочная работа, постоянные клиенты и график на неделю вперёд.",
    cta: "Откликнуться",
    facts: ["Оформление W-2", "Оплата каждую неделю", "Обучение с первого дня"],
    quote:
      "Я сама читаю каждый отклик и перезваниваю. Расскажи немного о себе — и до связи.",
    quoteAuthor: "Алиса, владелица Playa Cleaning",
    benefitsTitle: "Почему у нас хорошо работать",
    benefits: [
      {
        title: "Официально, по W-2",
        text: "Страховка от травм, оплачиваемые сверхурочные и больничные. Всё по закону.",
      },
      {
        title: "Оплата каждую неделю",
        text: "Гарантированная выплата раз в неделю. Точную сумму скажем на собеседовании.",
      },
      {
        title: "График на неделю вперёд",
        text: "Ты всегда знаешь, где и когда работаешь.",
      },
      {
        title: "Обучение с первого дня",
        text: "Покажем, как мы убираем: быстро, понятно и по делу.",
      },
    ],
    photosTitle: "Так выглядит наша работа",
    requirementsTitle: "Что нужно",
    requirements: ["Опыт работы в клининге", "Своя машина", "Полная занятость"],
    stepsTitle: "Как это работает",
    steps: [
      "Заполни форму — это займёт минуту",
      "Алиса перезвонит и расскажет детали",
      "Договоримся о собеседовании и старте",
    ],
    formTitle: "Оставь отклик",
    formSub: "Алиса читает каждый отклик и перезванивает сама.",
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
    successBody:
      "Алиса свяжется с тобой по телефону, который ты указала, в ближайшее время.",
    sendAnother: "Отправить ещё один отклик",
    errorGeneric: "Не получилось отправить. Позвони или напиши нам:",
    carRequired: "Пожалуйста, укажи, есть ли у тебя машина.",
    preferCall: "Удобнее позвонить или написать?",
  },
  en: {
    eyebrow: "Hiring · Playa Cleaning",
    headline: "We're hiring a house cleaner in Los Angeles",
    sub: "Long-term work with regular clients and your schedule set a week ahead.",
    cta: "Apply now",
    facts: ["W-2 employment", "Paid every week", "Training from day one"],
    quote:
      "I read every application myself and call you back. Tell me a bit about yourself — talk soon.",
    quoteAuthor: "Alicia, owner of Playa Cleaning",
    benefitsTitle: "Why work with us",
    benefits: [
      {
        title: "Official W-2 job",
        text: "Injury insurance, paid overtime and sick days. All by the book.",
      },
      {
        title: "Paid every week",
        text: "Guaranteed weekly pay. We'll share the exact number at the interview.",
      },
      {
        title: "Schedule a week ahead",
        text: "You always know where and when you work.",
      },
      {
        title: "Training from day one",
        text: "We'll show you how we clean: fast, clear and practical.",
      },
    ],
    photosTitle: "What our work looks like",
    requirementsTitle: "What we're looking for",
    requirements: ["House cleaning experience", "Your own car", "Full-time availability"],
    stepsTitle: "How it works",
    steps: [
      "Fill out the form — it takes a minute",
      "Alicia calls you back with the details",
      "We set up an interview and a start date",
    ],
    formTitle: "Apply",
    formSub: "Alicia reads every application and calls you back herself.",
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
    successBody: "Alicia will call you back at the number you gave soon.",
    sendAnother: "Send another application",
    errorGeneric: "Couldn't send that. Call or text us:",
    carRequired: "Please tell us if you have a car.",
    preferCall: "Prefer to call or message?",
  },
} as const
