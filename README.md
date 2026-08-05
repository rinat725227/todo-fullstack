# TODO Fullstack — NestJS + React Native

Полноценное TODO-приложение с авторизацией пользователей и синхронизацией задач с сервером. Fullstack pet-project с бэкендом на NestJS и мобильным клиентом на React Native.

## Стек технологий

### Backend
- **NestJS 11** — фреймворк
- **TypeScript** — типизация
- **PostgreSQL** — база данных
- **TypeORM** — ORM
- **JWT + Passport** — авторизация
- **bcryptjs** — хеширование паролей
- **@nestjs/terminus** — health-check endpoints

### Mobile
- **React Native** — фреймворк
- **TypeScript** — типизация
- **React Navigation** — навигация
- **AsyncStorage** — локальное хранилище токенов
- **Axios** — HTTP клиент для API

## Функционал

- 🔐 Регистрация и авторизация пользователей (JWT)
- 📝 CRUD задач (создание / просмотр / редактирование / удаление)
- ✅ Статусы задач (todo/in-progress/done)
- 🏷️ Приоритеты и категории
- 📊 Прогресс и прогресс-бар
- 👤 Профиль пользователя
- ⚙️ Экран настроек
- 🔄 Синхронизация с бэкендом в реальном времени
- 💾 Сохранение сессии между запусками
- 📚 Swagger API документация

## Структура проекта

```
todoList/
├── backend/                    # NestJS сервер
│   └── src/
│       ├── auth/               # JWT авторизация, Passport стратегии
│       ├── users/              # Пользователи
│       ├── tasks/              # CRUD задач
│       ├── health/             # Health-check endpoints
│       └── main.ts             # Точка входа
│
├── src/                        # React Native приложение
│   ├── navigation/             # RootNavigator (React Navigation)
│   ├── screens/                # Экраны (Login/Register/Tasks/Profile/Settings)
│   ├── components/             # Переиспользуемые компоненты
│   └── services/               # API-клиент, auth-сервис
│
├── android/                    # Нативный Android код
├── ios/                        # Нативный iOS код
├── App.tsx                     # Корневой компонент
└── package.json
```

## 📸 Скриншоты

| Экран | Описание |
|--------|-----------|
| **Login** | Авторизация с email/паролем |
| **Register** | Регистрация нового пользователя |
| **Tasks** | Список всех задач со статусами и приоритетами |
| **Create Task Modal** | Модальное окно создания новой задачи |
| **Profile** | Профиль пользователя и выход |

Скриншоты сохранены в папке [`screenshots/`](./screenshots/)

## Запуск локально

### 1. Backend (NestJS + PostgreSQL)

```bash
cd backend
yarn install

# .env файл уже настроен, при необходимости отредактируй:
# DATABASE_HOST=localhost
# DATABASE_PORT=5432
# DATABASE_USER=postgres
# DATABASE_PASSWORD=postgres
# DATABASE_NAME=todolist
# JWT_SECRET=super-secret-change-me-in-production
# PORT=3000

npm run start:dev
```

Backend поднимется на `http://localhost:3000`.

**API документация (Swagger):**
- 📚 http://localhost:3000/api — автогенерированная документация Swagger

**Требования:**
- Node.js 22+
- PostgreSQL 15+ (локально или в Docker)
  - Default: `postgres:postgres@localhost:5432/todolist`

### 2. Mobile (React Native)

```bash
# В корне проекта
yarn install

# iOS (только macOS)
bundle install
bundle exec pod install
npm run ios

# Android
npm run android
```

## API Endpoints

### Auth
- `POST /auth/register` — регистрация
- `POST /auth/login` — логин (возвращает JWT)

### Tasks (требуют JWT)
- `GET /tasks` — список задач пользователя
- `POST /tasks` — создать задачу
- `PATCH /tasks/:id` — обновить задачу
- `DELETE /tasks/:id` — удалить задачу

### Users
- `GET /users/me` — профиль текущего пользователя

### Health
- `GET /health` — статус приложения и БД

## Переменные окружения (backend/.env)

```env
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_USER=postgres
DATABASE_PASSWORD=postgres
DATABASE_NAME=todolist

JWT_SECRET=your-secret-key-here
JWT_EXPIRES_IN=7d

PORT=3000
```

## Планы развития

- [x] Swagger автодокументация API
- [x] Приоритеты и категории для задач
- [x] Статусы задач (todo/in-progress/done)
- [x] Профиль пользователя и логаут
- [ ] Оффлайн-режим с синхронизацией
- [ ] Push-уведомления для задач
- [ ] Деплой бэкенда на Railway / Render
- [ ] Деплой фронтенда на Expo / EAS Build
- [ ] Unit & E2E тесты (Jest + Supertest)
- [ ] Темная тема (Dark Mode)

## Автор

Fullstack разработчик — NestJS + React Native + TypeScript.

## 🚀 Live Demo

- **Backend API:** [Railway Deployment](#) — скоро будет
- **Swagger Docs:** http://localhost:3000/api (в разработке)

## 📄 Лицензия

MIT

