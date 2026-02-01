// Конфигурация — замените на свои данные
export const TELEGRAM_USERNAME = 'Valeriy_sev' // ваш бот или канал
export const SITE_URL = 'https://it-work.site' // ваш домен для canonical и sitemap

// Метрики компании (отображаются в блоке «О компании»)
export const COMPANY_METRICS = {
  yearsExperience: 4,
  avgOfferAmount: 225_000,
  studentsCount: 179,
  mentorAvgExperience: 5,
  avgJobSearchDays: 34,
}

// Тематические изображения для главной (добавьте в public/images/ или замените на свои URL)
// Используются бесплатные фото Unsplash как плейсхолдеры — замените на свои
export const HERO_IMAGES = {
  main: '/team/team.jpeg', // команда
//  secondary: '/team/img.png', // офис
//  accent: '/team/worktable.png', // работа за ноутбуком
}

// Фотографии основных лиц компании (добавьте изображения в public/team/)
export const TEAM_MEMBERS = [
  { name: 'Поливода Вадим', role: 'Операционный директор', photo: '/team/dir.png' },
  { name: 'Аистов Валерий', role: 'Руководитель направления', photo: '/team/oper.png' },
]
