const NAV_LINKS = [
  { label: 'О компании', href: '#about' },
  { label: 'Условия', href: '#conditions' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Контакты', href: '#contacts' },
]

import { TELEGRAM_USERNAME } from '../config'

const TELEGRAM_URL = `https://t.me/${TELEGRAM_USERNAME}`

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-gray-300 py-12 lg:py-16" role="contentinfo">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded bg-brand-500 flex items-center justify-center text-white text-sm font-bold">
              IT
            </span>
            <span className="font-semibold text-white">IT-Work</span>
          </div>
          <nav aria-label="Подвал навигация">
            <ul className="flex flex-wrap justify-center gap-6">
              {NAV_LINKS.map(({ label, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    className="hover:text-white transition-colors"
                  >
                    {label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={TELEGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Telegram
                </a>
              </li>
            </ul>
          </nav>
        </div>
        <div className="mt-8 pt-8 border-t border-gray-800">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-500">
              © {currentYear} IT-Work. Все права защищены.
            </p>
            <a
              href="#privacy"
              className="text-sm text-gray-500 hover:text-gray-300 transition-colors"
            >
              Политика конфиденциальности
            </a>
          </div>
          <div id="privacy" className="mt-8 pt-8 border-t border-gray-800">
            <h3 className="text-sm font-semibold text-white mb-2">Политика конфиденциальности</h3>
            <p className="text-sm text-gray-500 leading-relaxed">
              Сайт не собирает персональные данные. Связь через Telegram регулируется политикой мессенджера.
              Мы не передаём информацию третьим лицам.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
