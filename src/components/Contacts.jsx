import { TELEGRAM_USERNAME } from '../config'

const TELEGRAM_URL = `https://t.me/${TELEGRAM_USERNAME}?text=Хочу%20консультацию`

export default function Contacts() {
  return (
    <section
      id="contacts"
      className="py-20 lg:py-28 bg-slate-50"
      aria-labelledby="contacts-title"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <h2
            id="contacts-title"
            className="text-3xl sm:text-4xl font-bold text-gray-900"
          >
            Свяжитесь с нами
          </h2>
          <p className="mt-4 text-gray-600">
            Оставьте заявку в Telegram — мы свяжемся с вами и расскажем подробнее о предложении.
          </p>
          <a
            href={TELEGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex items-center gap-3 px-10 py-4 bg-[#0088cc] text-white rounded-xl font-semibold text-lg hover:bg-[#006699] transition-colors shadow-lg"
          >
            <TelegramIcon className="w-8 h-8" />
            Написать в Telegram
          </a>
          <p className="mt-6 text-sm text-gray-500">
            Ответим в течение рабочего дня
          </p>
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
