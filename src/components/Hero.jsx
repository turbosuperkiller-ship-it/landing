import { TELEGRAM_USERNAME, HERO_IMAGES } from '../config'

const TELEGRAM_URL = `https://t.me/${TELEGRAM_USERNAME}?text=Хочу%20консультацию`

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-20 lg:pt-24 bg-gradient-to-br from-slate-50 via-white to-brand-50"
      aria-labelledby="hero-title"
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-brand-200/30 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -left-20 w-60 h-60 bg-brand-100/40 rounded-full blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <h1
              id="hero-title"
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight tracking-tight"
            >
              Трудоустройство в IT{' '}
              <span className="text-brand-600">за 2 месяца</span>
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-gray-600 leading-relaxed">
              90% начинающих айтишников застревают не из‑за недостатка навыков, а потому что их никто не ведёт.{' '}
              Мы берём человека за руку и доводим до оффера — с ментором, роадмапом и гарантией.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <a
                href={TELEGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#0088cc] text-white rounded-xl font-semibold text-lg hover:bg-[#006699] transition-colors shadow-lg shadow-brand-500/20"
              >
                <TelegramIcon className="w-6 h-6" />
                Бесплатная консультация
              </a>
              <a
                href="#conditions"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white border-2 border-gray-200 text-gray-700 rounded-xl font-semibold hover:border-brand-400 hover:text-brand-600 transition-colors"
              >
                Узнать условия
              </a>
            </div>
            <ul className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-3 text-gray-600">
              {[
                'Зарплата от 130 000 ₽',
                'Годовая поддержка ментора',
                'Оплата из суммы оффера',
                'До оффера — 2 месяца',
              ].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <CheckIcon className="w-5 h-5 text-brand-500 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative">
            <div className="lg:hidden">
              <img
                src={HERO_IMAGES.main}
                alt="Команда IT-специалистов"
                className="w-full aspect-[16/10] object-cover rounded-2xl shadow-xl"
                loading="eager"
              />
            </div>
            <div className="relative hidden lg:block">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl shadow-brand-900/10">
                <img
                  src={HERO_IMAGES.main}
                  alt="Команда IT-специалистов"
                  className="absolute inset-0 w-full h-full object-cover"
                  loading="eager"
                />
              </div>
{/*               <div className="absolute -bottom-6 -left-6 w-48 h-32 rounded-xl overflow-hidden shadow-xl border-4 border-white"> */}
{/*                 <img */}
{/*                   src={HERO_IMAGES.secondary} */}
{/*                   alt="Современный офис" */}
{/*                   className="w-full h-full object-cover" */}
{/*                   loading="lazy" */}
{/*                 /> */}
{/*               </div> */}
{/*               <div className="absolute -top-4 -right-4 w-36 h-28 rounded-xl overflow-hidden shadow-xl border-4 border-white"> */}
{/*                 <img */}
{/*                   src={HERO_IMAGES.accent} */}
{/*                   alt="Работа в IT" */}
{/*                   className="w-full h-full object-cover" */}
{/*                   loading="lazy" */}
{/*                 /> */}
{/*               </div> */}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function TelegramIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
    </svg>
  )
}

function CheckIcon({ className }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
  )
}
