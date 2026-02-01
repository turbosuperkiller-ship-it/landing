import { TEAM_MEMBERS, COMPANY_METRICS } from '../config'

const METRICS = [
  { value: COMPANY_METRICS.yearsExperience, label: 'года опыта работы', suffix: '' },
  { value: COMPANY_METRICS.avgOfferAmount.toLocaleString('ru-RU'), label: 'средняя сумма оффера клиента', suffix: ' ₽' },
  { value: COMPANY_METRICS.studentsCount, label: 'учеников', suffix: '' },
  { value: COMPANY_METRICS.mentorAvgExperience, label: 'среднее количество лет опыта у менторов', suffix: '' },
  { value: COMPANY_METRICS.avgJobSearchDays, label: 'рабочих дня — средний срок поиска позиции', suffix: '' },
]

export default function About() {
  return (
    <section
      id="about"
      className="py-20 lg:py-28 bg-white"
      aria-labelledby="about-title"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2
          id="about-title"
          className="text-3xl sm:text-4xl font-bold text-gray-900"
        >
          О компании IT-Work
        </h2>
        <p className="mt-6 text-gray-600 leading-relaxed max-w-3xl">
          Мы — кадровое агентство для IT-специалистов. Мы не просто находим вам работу: даём нужный опыт
          и знания, чтобы стать востребованным специалистом на рынке.
        </p>

        <div className="mt-10 space-y-3 max-w-3xl">
          {[
            'Ты никогда не один — рядом всегда ментор',
            'Персональный роадмап и чёткие сроки',
            'Мы берём за руку и доводим до оффера',
            'Год сопровождения уже на реальной работе',
          ].map((item) => (
            <div key={item} className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-brand-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="w-2 h-2 rounded-full bg-brand-600" />
              </span>
              <span className="text-gray-700">{item}</span>
            </div>
          ))}
        </div>

        <h3 className="mt-16 text-2xl font-bold text-gray-900">Наши ключевые ценности</h3>
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          <div className="bg-brand-50 rounded-2xl p-8 border border-brand-100">
            <h3 className="text-xl font-semibold text-brand-800">Скорость поиска работы</h3>
            <ul className="mt-4 space-y-2 text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-brand-500 mt-1">•</span>
                <span>Партнёры-работодатели, которым мы предлагаем своих клиентов</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-brand-500 mt-1">•</span>
                <span>Резюме проходят все фильтры HR</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-brand-500 mt-1">•</span>
                <span>Система прохождения собеседований с высокой конверсией</span>
              </li>
            </ul>
          </div>
          <div className="bg-brand-50 rounded-2xl p-8 border border-brand-100">
            <h3 className="text-xl font-semibold text-brand-800">Качество сопровождения</h3>
            <ul className="mt-4 space-y-2 text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-brand-500 mt-1">•</span>
                <span>Система обучения на весь срок договора</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-brand-500 mt-1">•</span>
                <span>KPI ответа ментора — 1 час</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-brand-500 mt-1">•</span>
                <span>Персональный роадмап и поддержка на проекте</span>
              </li>
            </ul>
          </div>
        </div>

        <h3 className="mt-16 text-2xl font-bold text-gray-900">Мы в цифрах</h3>
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {METRICS.map(({ value, label, suffix }) => (
            <div key={label} className="bg-slate-50 rounded-xl p-4 border border-slate-100">
              <p className="text-2xl font-bold text-brand-600">
                {value}{suffix}
              </p>
              <p className="mt-1 text-sm text-gray-600">{label}</p>
            </div>
          ))}
        </div>

        {TEAM_MEMBERS.length > 0 && (
          <div className="mt-16">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Наша команда</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {TEAM_MEMBERS.map(({ name, role, photo }) => (
                <div key={name} className="text-center">
                  <img
                    src={photo}
                    alt={name}
                    className="w-28 h-28 sm:w-32 sm:h-32 mx-auto rounded-full object-cover aspect-square"
                    loading="lazy"
                  />
                  <p className="mt-3 font-medium text-gray-900">{name}</p>
                  <p className="text-sm text-gray-600">{role}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
