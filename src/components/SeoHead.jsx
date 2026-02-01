import { Helmet } from 'react-helmet-async'
import { SITE_URL, TELEGRAM_USERNAME } from '../config'

const FAQ_ITEMS = [
  {
    question: 'Почему это не дорого?',
    answer: 'Без нас поиск работы может занять 6–12 месяцев, а потенциальная потеря дохода — минимум 780 000 ₽. Мы сокращаем путь до 1–2 месяцев.',
  },
  {
    question: 'Мало часов помощи ментора — хватит ли?',
    answer: 'Ментор даёт направление, подсказывает архитектурные решения, ревьюит код. Часы копятся, если не используете.',
  },
  {
    question: 'Как быстро я смогу выйти на работу?',
    answer: 'В среднем 1–2 месяца от старта до оффера. Подготовка — 4 интенсивные недели.',
  },
  {
    question: 'Когда нужно платить за услуги?',
    answer: 'Оплата из разницы между суммой оффера и окладом 130 000 ₽. Без предоплат.',
  },
  {
    question: 'Что даёт академия менторов?',
    answer: 'После 6 месяцев можно пройти подготовку и менторить новичков. Время менторства оплачивается.',
  },
]

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ_ITEMS.map(({ question, answer }) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: answer,
    },
  })),
}

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'IT-Work',
  description: 'Кадровое агентство для IT-специалистов. Трудоустройство за 1–2 месяца с гарантией.',
  url: SITE_URL,
  sameAs: [`https://t.me/${TELEGRAM_USERNAME}`],
}

export default function SeoHead() {
  return (
    <Helmet>
      <link rel="canonical" href={`${SITE_URL}/`} />
      <script type="application/ld+json">
        {JSON.stringify(faqSchema)}
      </script>
      <script type="application/ld+json">
        {JSON.stringify(organizationSchema)}
      </script>
    </Helmet>
  )
}
