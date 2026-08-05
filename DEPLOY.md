# 🚀 Деплой на Railway

Этот гайд поможет развернуть NestJS бэкенд на [Railway.app](https://railway.app).

## 📋 Требования

1. Аккаунт на [railway.app](https://railway.app)
2. GitHub репозиторий с кодом
3. Environment переменные

## 🔧 Шаги деплоя

### 1. Создай проект на Railway

- Перейди на https://railway.app/new
- Выбери "Deploy from GitHub repo"
- Авторизуйся на GitHub
- Выбери репозиторий `todo-fullstack`

### 2. Настрой переменные окружения

В Railway Dashboard → Project Settings → Variables добавь:

```env
DATABASE_HOST=<railway-postgres-host>
DATABASE_PORT=5432
DATABASE_USER=postgres
DATABASE_PASSWORD=<railway-postgres-password>
DATABASE_NAME=todolist

JWT_SECRET=your-super-secret-jwt-key-min-32-chars
JWT_EXPIRES_IN=7d

PORT=3000
NODE_ENV=production
```

### 3. Подключи PostgreSQL

В Railway Dashboard → Add Service → Add from Marketplace → PostgreSQL

Это автоматически добавит CONNECTION_STRING или отдельные переменные БД.

### 4. Настрой Build & Deploy

**Build Command:**
```bash
cd backend && npm install && npm run build
```

**Start Command:**
```bash
cd backend && npm run start:prod
```

### 5. Сделай Deploy

Просто push в main:
```bash
git push origin main
```

Railway автоматически ловит изменения и делает redeploy.

## 📝 Проверка

После деплоя:

1. Перейди на `https://<your-railway-app>.up.railway.app/health`
   - Должен вернуться статус: `{"status":"ok","info":{"database":{"status":"up"}}}`

2. Swagger документация: `https://<your-railway-app>.up.railway.app/api`

3. Обнови фронтенд `src/services/api.ts` с новым URL:
   ```typescript
   const BASE_URL = 'https://<your-railway-app>.up.railway.app';
   ```

## 🐛 Troubleshooting

**Ошибка подключения к БД?**
- Проверь переменные окружения в Railway Dashboard
- Убедись что PostgreSQL сервис добавлен
- Проверь logs в Railway → Deployments

**502 Bad Gateway?**
- Проверь Build logs
- Убедись что `npm run build` работает локально

**CORS ошибки?**
- Проверь что в backend `app.enableCors()` включён
- Убедись что frontend URL добавлен в CORS whitelist

## 📊 Мониторинг

Railway предоставляет:
- Logs → Real-time логи
- Metrics → CPU, Memory, Bandwidth
- Deployments → История деплоев

## 🔐 Безопасность

⚠️ Не коммитай реальные .env значения!

Используй `.env.example`:
```bash
cp backend/.env.example backend/.env
# Отредактируй backend/.env локально
# Добавь backend/.env в .gitignore
```

## 💾 Резервная копия БД

Railway предоставляет автоматические бэкапы PostgreSQL.

Для ручной выгрузки:
```bash
pg_dump -h <host> -U <user> -d <database> > backup.sql
```

---

**Готово! 🎉**

Теперь твой TODO API доступен всем!

