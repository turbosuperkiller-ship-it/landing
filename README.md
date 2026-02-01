# IT-Work Landing

Одностраничный лендинг кадрового агентства IT-Work для привлечения IT-специалистов.

## Технологии

- **React 18** + **Vite** — сборка и HMR
- **Tailwind CSS** — стилизация
- **react-helmet-async** — SEO meta-теги

## Установка и запуск

```bash
npm install
npm run dev
```

Сайт доступен по адресу: http://localhost:5173

## Сборка для продакшена

```bash
npm run build
```

Собранные файлы — в папке `dist/`.

## Деплой

### VPS (Nginx)

Подробная инструкция: [DEPLOYMENT-VPS.md](./DEPLOYMENT-VPS.md)

Кратко: установите Node.js и Nginx, соберите проект (`npm run build`), настройте Nginx на папку `dist/`. Для обновления: `./deploy.sh` или `git pull && npm run build`.

### Vercel

```bash
npm i -g vercel
vercel
```

### Netlify

Перетащите папку `dist/` в Netlify Drop или подключите репозиторий и укажите:
- Build command: `npm run build`
- Publish directory: `dist`

## Обновление контента

| Что изменить | Файл |
|--------------|------|
| Telegram-ссылка | `src/components/Header.jsx`, `Hero.jsx`, `Contacts.jsx`, `Footer.jsx` |
| Тексты Hero | `src/components/Hero.jsx` |
| О компании | `src/components/About.jsx` |
| Условия | `src/components/Conditions.jsx` |
| FAQ | `src/components/FAQ.jsx` и `SeoHead.jsx` |
| SEO meta | `index.html`, `src/components/SeoHead.jsx` |
| Canonical URL | `src/components/SeoHead.jsx` |
| sitemap, robots | `public/sitemap.xml`, `public/robots.txt` |
| Домен, Telegram | `src/config.js` |
| Метрики компании | `src/config.js` (COMPANY_METRICS) |
| Фото Hero | `src/config.js` (HERO_IMAGES) — main, secondary, accent |
| Фото команды | `src/config.js` (TEAM_MEMBERS), изображения в `public/team/` |

## SEO

- Семантическая разметка (H1–H6, section, nav)
- JSON-LD: FAQPage, Organization
- Meta-теги, Open Graph
- sitemap.xml, robots.txt
- Canonical URL

## Google Analytics / Яндекс.Метрика

Добавьте счётчики в `index.html` перед `</head>`:

```html
<!-- Google Analytics 4 -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXX');
</script>

<!-- Яндекс.Метрика -->
<script type="text/javascript">
  (function(m,e,t,r,i,k,a){...})(window, document, "script", "https://mc.yandex.ru/metrika/tag.js", "ym");
  ym(XXXXXX, "init", { clickmap:true, trackLinks:true, webvisor:true });
</script>
```
