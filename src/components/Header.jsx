import { useState } from 'react'
import { TELEGRAM_USERNAME } from '../config'

const NAV_ITEMS = [
  { label: 'О компании', href: '#about' },
  { label: 'Условия', href: '#conditions' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Контакты', href: '#contacts' },
]

const TELEGRAM_URL = `https://t.me/${TELEGRAM_USERNAME}?text=Хочу%20консультацию`

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm"
      role="banner"
    >
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 h-16 lg:h-20"
        aria-label="Основная навигация"
      >
        <a
          href="#hero"
          className="flex items-center gap-2 text-xl font-bold text-brand-800 hover:text-brand-600 transition-colors"
          onClick={() => setMobileMenuOpen(false)}
        >
          <span className="w-8 h-8 rounded bg-brand-600 flex items-center justify-center text-white text-sm font-bold">
            IT
          </span>
          <span>IT-Work</span>
        </a>

        <div className="hidden lg:flex items-center gap-8">
          {NAV_ITEMS.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              className="text-gray-600 hover:text-brand-600 font-medium transition-colors"
            >
              {label}
            </a>
          ))}
          <a
            href={TELEGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#0088cc] text-white rounded-lg font-medium hover:bg-[#006699] transition-colors"
          >
            <TelegramIcon className="w-5 h-5" />
            Связаться в Telegram
          </a>
        </div>

        <button
          type="button"
          className="lg:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {mobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      <div
        id="mobile-menu"
        className={`lg:hidden overflow-hidden transition-all duration-200 ${mobileMenuOpen ? 'max-h-80' : 'max-h-0'}`}
      >
        <div className="px-4 py-4 border-t border-gray-100 bg-white space-y-2">
          {NAV_ITEMS.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              className="block py-2 text-gray-600 hover:text-brand-600 font-medium"
              onClick={() => setMobileMenuOpen(false)}
            >
              {label}
            </a>
          ))}
          <a
            href={TELEGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full py-3 mt-4 bg-[#0088cc] text-white rounded-lg font-medium"
          >
            <TelegramIcon className="w-5 h-5" />
            Связаться в Telegram
          </a>
        </div>
      </div>
    </header>
  )
}

function TelegramIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
    </svg>
  )
}
