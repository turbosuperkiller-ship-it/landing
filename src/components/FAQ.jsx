import { useState } from 'react'

const FAQ_ITEMS = [
  {
    question: 'Почему это не дорого?',
    answer: 'Без нас поиск работы может занять 6–12 месяцев, а потенциальная потеря дохода — минимум 130 000 × 6 = 780 000 ₽. Мы сокращаем путь до 1–2 месяцев. Ты начинаешь зарабатывать сразу.',
  },
  {
    question: 'Мало часов помощи ментора — хватит ли?',
    answer: 'Это практика. Ментор не делает задачу за вас — даёт направление, подсказывает архитектурные решения, ревьюит код. Этого достаточно, чтобы не зависнуть и расти. Плюс часы копятся, если не используете.',
  },
  {
    question: 'Как быстро я смогу выйти на работу?',
    answer: 'В среднем — 1–2 месяца от старта до оффера. Подготовка занимает 4 интенсивные недели. Мы ищем позиции middle/middle+, а разницу с уровнем джуна ты не почувствуешь — рядом всегда ментор.',
  },
  {
    question: 'Когда нужно платить за услуги?',
    answer: 'Оплата происходит из разницы между суммой оффера и вашим окладом 130 000 ₽. Никаких предоплат — сначала трудоустройство.',
  },
  {
    question: 'Что даёт академия менторов?',
    answer: 'После 6 месяцев договора вы можете пройти подготовку и начать менторить новичков. Рядом будет опытный наставник. Время менторства оплачивается — это дополнительный доход.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <section
      id="faq"
      className="py-20 lg:py-28 bg-white"
      aria-labelledby="faq-title"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h2
          id="faq-title"
          className="text-3xl sm:text-4xl font-bold text-gray-900 text-center"
        >
          Частые вопросы
        </h2>
        <p className="mt-4 text-center text-gray-600">
          Ответы на популярные вопросы о сотрудничестве
        </p>

        <dl className="mt-12 space-y-4">
          {FAQ_ITEMS.map((item, index) => (
            <div
              key={index}
              className="rounded-xl border border-gray-200 overflow-hidden"
            >
              <dt>
                <button
                  type="button"
                  className="flex w-full items-center justify-between px-6 py-4 text-left text-gray-900 font-medium hover:bg-gray-50 transition-colors"
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  aria-expanded={openIndex === index}
                  aria-controls={`faq-answer-${index}`}
                  id={`faq-question-${index}`}
                >
                  {item.question}
                  <ChevronIcon
                    className={`w-5 h-5 text-gray-500 transition-transform ${openIndex === index ? 'rotate-180' : ''}`}
                  />
                </button>
              </dt>
              <dd
                id={`faq-answer-${index}`}
                role="region"
                aria-labelledby={`faq-question-${index}`}
                className={`overflow-hidden transition-all duration-200 ${openIndex === index ? 'max-h-96' : 'max-h-0'}`}
              >
                <div className="px-6 pb-4 text-gray-600 leading-relaxed">
                  {item.answer}
                </div>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

function ChevronIcon({ className }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
    </svg>
  )
}
