export default function Conditions() {
  const conditions = [
    {
      title: 'Договор на 12 месяцев',
      description: 'Сопровождение в течение года: от подготовки до уверенной работы на проекте.',
    },
    {
      title: 'Зарплата 130 000 ₽',
      description: 'Фиксированный оклад для вас. Мы ищем позиции от 200 000 ₽ — разница идёт на оплату нашей работы.',
    },
    {
      title: 'Оплата из суммы оффера',
      description: 'Не нужно платить заранее. Услуги компенсируются из зарплаты, которую платит работодатель.',
    },
    {
      title: '20 часов поддержки ментора в месяц',
      description: 'Ментор даёт направление, подсказывает архитектуру, ревьюит код',
    },
  ]

  const process = [
    'Первичное интервью и скрининг',
    'Техническое собеседование',
    'Подписание договора',
    'Дорожная карта: теория и практика до базового уровня',
    'Цикл mock-собеседований',
    'Составление резюме и выход на рынок',
  ]

  const roles =
  [
      {
        title: 'Backend',
        description: 'Java,Python,Go',
      },
      {
        title: 'QA automation',
        description: 'Java,Python',
      },
      {
        title: 'DevOps',
        description: '',
      },
      {
        title: 'Frontend',
        description: 'React',
      },
    ]

  return (
    <section
      id="conditions"
      className="py-20 lg:py-28 bg-slate-50"
      aria-labelledby="conditions-title"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2
          id="conditions-title"
          className="text-3xl sm:text-4xl font-bold text-gray-900 text-center"
        >
          Условия сотрудничества
        </h2>
        <p className="mt-4 text-center text-gray-600 max-w-2xl mx-auto">
          Прозрачные условия без скрытых платежей. Ты получаешь фиксированную сумму — мы находим позицию выше.
        </p>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {conditions.map((item) => (
            <div
              key={item.title}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
            >
              <h3 className="text-lg font-semibold text-gray-900">{item.title}</h3>
              <p className="mt-2 text-gray-600 text-sm leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-20">
          <h3 className="text-2xl font-bold text-gray-900 text-center">Как выглядит процесс</h3>
          <ol className="mt-10 max-w-2xl mx-auto space-y-4" role="list">
            {process.map((step, i) => (
              <li key={i} className="flex gap-4">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-brand-600 text-white flex items-center justify-center font-semibold text-sm">
                  {i + 1}
                </span>
                <span className="text-gray-700 pt-0.5">{step}</span>
              </li>
            ))}
          </ol>

          <div className="mt-16 rounded-2xl bg-brand-600 p-8 lg:p-10 text-white">
            <h4 className="text-xl font-bold mb-6">Академия менторов</h4>
            <p className="text-brand-100 mb-6">
              Доступна после 6 месяцев договора. Вы можете пройти подготовку и начать менторить 
              новичков — с опытным наставником рядом, который руководит процессом.
            </p>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <span className="text-brand-200 mt-1">•</span>
                <span>Опыт управления — развиваете навыки руководителя</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-brand-200 mt-1">•</span>
                <span>Улучшение soft skills — объяснение, коммуникация, обратная связь</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-brand-200 mt-1">•</span>
                <span>Дополнительный заработок — время менторства оплачивается</span>
              </li>
            </ul>
          </div>
          <h3 className="mt-16 text-2xl font-bold text-gray-900 text-center">С кем мы работаем?</h3>

                  <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {roles.map((item) => (
                      <div
                        key={item.title}
                        className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
                      >
                        <h3 className="text-lg font-semibold text-gray-900">{item.title}</h3>
                        <p className="mt-2 text-gray-600 text-sm leading-relaxed">{item.description}</p>
                      </div>
                    ))}
                  </div>
        </div>
      </div>
    </section>
  )
}
