# 💼 TODO Fullstack — Pet Project для Kwork

## 📝 Краткое описание

**Полнофункциональное TODO приложение** для управления задачами с авторизацией, приоритизацией и отслеживанием прогресса. Fullstack решение, готовое к деплою.

### Стек:
- **Backend:** NestJS 11 + PostgreSQL + JWT + Swagger
- **Frontend:** React Native + React Navigation + TypeScript
- **Инструменты:** Docker, Railway, GitHub

## 🎯 Ключевые особенности

✅ **Полный цикл разработки:**
- Архитектура по best practices
- Type-safe код (TypeScript везде)
- Clean Code с комментариями
- Готовые к production структуры

✅ **Функционал:**
- User authentication (Register/Login с JWT)
- CRUD операции для задач
- Приоритеты и статусы
- Progress tracking
- Профиль пользователя

✅ **DevOps & Testing:**
- PostgreSQL БД
- Docker Compose конфиг
- Health check endpoints
- E2E API тесты
- Swagger документация

✅ **Code Quality:**
- ESLint конфигурация
- Prettier форматирование
- TypeScript strict mode
- Input validation (class-validator)

## 📂 Структура

```
todoList/
├── backend/           # NestJS сервер
│   ├── src/
│   │   ├── auth/      # Авторизация
│   │   ├── users/     # Пользователи
│   │   ├── tasks/     # Задачи (основной функционал)
│   │   └── health/    # Мониторинг
│   ├── docker-compose.yml
│   ├── .env           # Переменные окружения
│   └── package.json
│
├── src/               # React Native фронтенд
│   ├── screens/       # 5 экранов приложения
│   ├── components/    # UI компоненты
│   ├── services/      # API клиент
│   ├── context/       # AuthContext
│   └── navigation/    # React Navigation
│
├── screenshots/       # Демо скриншоты
├── DEPLOY.md         # Инструкция по деплою на Railway
└── README.md         # Полная документация
```

## 🚀 Быстрый старт

### Локальный запуск

```bash
# 1. Backend
cd backend
npm install
npm run start:dev
# API на http://localhost:3000
# Swagger на http://localhost:3000/api

# 2. Mobile (в новом терминале)
npm install
npm run ios    # или npm run android
```

### Деплой на Railway

1. Push в GitHub
2. Подключи Railway (см. DEPLOY.md)
3. Автоматический деплой при push
4. API готов на production URL

## 📊 API Endpoints

| Метод | Endpoint | Описание |
|-------|----------|---------|
| POST | `/auth/register` | Регистрация |
| POST | `/auth/login` | Вход (возвращает JWT) |
| GET | `/tasks` | Список задач (JWT) |
| POST | `/tasks` | Создать задачу (JWT) |
| PATCH | `/tasks/:id` | Обновить задачу (JWT) |
| DELETE | `/tasks/:id` | Удалить задачу (JWT) |
| GET | `/users/me` | Профиль текущего (JWT) |
| GET | `/health` | Статус приложения |

## 📚 Документация

- **README.md** — полное описание, установка, использование
- **DEPLOY.md** — пошаговый гайд деплоя на Railway
- **screenshots/README.md** — как снять скриншоты
- **Swagger API docs** — интерактивная документация на `/api`

## 🔐 Security Features

- JWT авторизация с refresh tokens
- bcryptjs хеширование паролей
- CORS конфигурация
- Input validation (class-validator)
- Environment variables для secrets
- SQL injection protection (TypeORM)

## 🧪 Testing

```bash
# Unit тесты
npm test

# E2E тесты
npm run test:e2e

# Coverage
npm run test:cov
```

## 📱 Screenshots

| Экран | Файл |
|--------|------|
| Login | `screenshots/login.jpg` |
| Register | `screenshots/register.jpg` |
| Tasks | `screenshots/tasks.jpg` |
| Create Task Modal | `screenshots/create-task.jpg` |
| Profile | `screenshots/profile.jpg` |

## 💾 Environment Variables

```env
# Database
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_USER=postgres
DATABASE_PASSWORD=postgres
DATABASE_NAME=todolist

# JWT
JWT_SECRET=super-secret-change-in-production
JWT_EXPIRES_IN=7d

# Server
PORT=3000
NODE_ENV=development
```

## 🌐 Live Demo

**Railway Deployment:** https://todo-fullstack-prod.up.railway.app

- API: https://todo-fullstack-prod.up.railway.app
- Swagger: https://todo-fullstack-prod.up.railway.app/api
- Health: https://todo-fullstack-prod.up.railway.app/health

## 📄 License

MIT — свободен для использования в коммерческих и личных проектах.

## 🤝 Support

При возникновении вопросов:
1. Проверь README.md
2. Посмотри DEPLOY.md для проблем с деплоем
3. Проверь Swagger документацию на `/api`

---

**Готово к использованию! 🎉**

Этот проект демонстрирует:
- Modern fullstack архитектуру
- Production-ready код
- Best practices для NestJS и React Native
- Полный цикл разработки от идеи до деплоя

