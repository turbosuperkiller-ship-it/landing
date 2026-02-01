# Деплой на VPS-сервер

Инструкция по развёртыванию лендинга IT-Work на VPS (Ubuntu/Debian) с Nginx.

## 1. Подключение к серверу

```bash
ssh root@your-server-ip
```

## 2. Установка Node.js

```bash
# Установка Node.js 20.x (LTS)
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs

# Проверка
node -v   # v20.x.x
npm -v    # 10.x.x
```

## 3. Подготовка проекта

```bash
# Создание директории (или используйте /var/www)
sudo mkdir -p /var/www/it-work
cd /var/www/it-work

# Клонирование репозитория (или загрузка файлов через scp/sftp)
git clone https://github.com/your-username/landing.git .
# Либо: scp -r ./landing/* user@server:/var/www/it-work/
```

## 4. Сборка проекта

```bash
cd /var/www/it-work

# Установка зависимостей
npm ci

# Сборка для продакшена
npm run build
```

Собранный сайт окажется в папке `dist/`.

## 5. Установка Nginx

```bash
sudo apt update
sudo apt install -y nginx
```

## 6. Конфигурация Nginx

Создайте конфиг сайта:

```bash
sudo nano /etc/nginx/sites-available/it-work
```

Содержимое (подставьте свой домен):

```nginx
server {
    listen 80;
    listen [::]:80;
    server_name it-work.site www.it-work.site;

    root /var/www/it-work/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|webp|woff2)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml;
}
```

Включите сайт и **отключите стандартную страницу Nginx** (иначе по IP будет открываться она, а не лендинг):

```bash
sudo ln -s /etc/nginx/sites-available/it-work /etc/nginx/sites-enabled/
sudo rm -f /etc/nginx/sites-enabled/default
sudo nginx -t
sudo systemctl reload nginx
```

Либо добавьте `default_server` в конфиг, чтобы ваш сайт отвечал по IP:
```nginx
listen 80 default_server;
listen [::]:80 default_server;
```

## 7. HTTPS (Let's Encrypt)

```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d it-work.site -d www.it-work.site
```

Certbot обновит конфиг и настроит SSL.

## 8. Обновление сайта

При изменении кода:

```bash
cd /var/www/it-work
git pull
npm ci
npm run build
```

Nginx будет отдавать обновлённые файлы из `dist/`. Перезапуск не нужен.

## 9. Автоматическое обновление (опционально)

Скрипт `deploy.sh` в корне проекта:

```bash
#!/bin/bash
cd /var/www/it-work
git pull
npm ci
npm run build
echo "Deployment completed at $(date)"
```

Сделать исполняемым и запускать при обновлении:

```bash
chmod +x deploy.sh
./deploy.sh
```

## Краткий чеклист

| Шаг | Команда / действие |
|-----|--------------------|
| 1 | Подключиться по SSH |
| 2 | Установить Node.js 20 |
| 3 | Склонировать проект в `/var/www/it-work` |
| 4 | `npm ci && npm run build` |
| 5 | Установить Nginx |
| 6 | Создать конфиг в `/etc/nginx/sites-available/it-work` |
| 7 | `ln -s ... sites-enabled && nginx -t && systemctl reload nginx` |
| 8 | Запустить Certbot для HTTPS |

## Как работают домен и порт

Когда вы вводите в браузере `http://it-work.site`:
- Браузер по умолчанию подключается к **порту 80** (стандартный порт HTTP)
- `https://` использует порт **443**
- Порт в URL можно не указывать — это соглашение интернета

В конфиге Nginx указано `listen 80` — сервер слушает порт 80. DNS направляет домен на IP вашего VPS, браузер подключается к `IP:80`, Nginx отдаёт сайт по `server_name`.

## Проверка запуска сайта

### 1. Статус Nginx

```bash
sudo systemctl status nginx
```

Должно быть: `active (running)`.

### 2. Слушает ли Nginx порт 80

```bash
sudo ss -tlnp | grep :80
```

Должна быть строка с `:80` и `nginx`.

### 3. Проверка с самого сервера

```bash
curl -I http://localhost
curl -I http://ваш-домен.site
```

Ожидаем ответ `HTTP/1.1 200 OK`.

### 4. Проверка UI в браузере

Откройте в браузере:
- `http://ваш-домен.site`
- или `http://IP-адрес-VPS` (если домен ещё не привязан)

Если сайт настроен, откроется интерфейс лендинга.

### 5. Проверка файлов

```bash
ls -la /var/www/it-work/dist/
```

Должны быть `index.html`, папка `assets/` с JS и CSS.

---

## Возможные проблемы

**Вместо лендинга открывается страница "Welcome to nginx!"** — отключите дефолтный сайт Nginx:
```bash
sudo rm -f /etc/nginx/sites-enabled/default
sudo systemctl reload nginx
```
Он обрабатывает запросы по IP и перехватывает их раньше вашего конфига.

**Сайт не открывается** — убедитесь, что:
1. В VPS-панели открыт входящий порт 80 (и 443 для HTTPS)
2. В DNS создана A-запись: `@` и `www` → IP сервера
3. Nginx запущен: `systemctl status nginx`

**502 Bad Gateway** — проверьте путь `root` в конфиге и наличие папки `dist/`.

**404 на страницах** — убедитесь, что в `location /` есть `try_files $uri $uri/ /index.html;` (для SPA).

**Сайт не обновляется** — выполните `npm run build` заново и при необходимости очистите кэш браузера.
