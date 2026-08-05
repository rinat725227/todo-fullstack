# TODO Fullstack — NestJS + React Native

Fullstack pet-project: backend на NestJS и мобильный клиент на React Native.

## 🛠️ Стек технологий

<table>
  <tr>
    <td><strong>🔧 Backend</strong></td>
    <td><strong>📱 Frontend</strong></td>
    <td><strong>🗄️ Database</strong></td>
    <td><strong>🔐 Auth</strong></td>
  </tr>
  <tr>
    <td>
      • NestJS 11<br>
      • TypeScript<br>
      • Express<br>
      • TypeORM
    </td>
    <td>
      • React Native<br>
      • React 19<br>
      • TypeScript<br>
      • React Navigation
    </td>
    <td>
      • PostgreSQL<br>
      • TypeORM<br>
      • Migrations<br>
      • Indexing
    </td>
    <td>
      • JWT<br>
      • Passport<br>
      • bcryptjs<br>
      • AsyncStorage
    </td>
  </tr>
</table>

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

## 📸 Скриншоты

<p align="center">
  <img src="screenshots/images/task.png" width="280" alt="Список задач" />
</p>
<p align="center"><b>Главный экран</b> — задачи, фильтры по статусу, прогресс-бар</p>

<br>

<table align="center">
  <tr>
    <td align="center">
      <img src="screenshots/images/login.png" width="220" alt="Авторизация" /><br>
      <b>Авторизация</b>
    </td>
    <td align="center">
      <img src="screenshots/images/register.png" width="220" alt="Регистрация" /><br>
      <b>Регистрация</b>
    </td>
  </tr>
  <tr>
    <td align="center">
      <img src="screenshots/images/create_task.png" width="220" alt="Создание задачи" /><br>
      <b>Создание задачи</b>
    </td>
    <td align="center">
      <img src="screenshots/images/profile.png" width="220" alt="Профиль пользователя" /><br>
      <b>Профиль пользователя</b>
    </td>
  </tr>
</table>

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

## 📡 API Endpoints

### 🔐 Авторизация
```
POST   /auth/register     Регистрация нового пользователя
POST   /auth/login        Вход (возвращает JWT токен)
```

### 📝 Задачи (требуют JWT)
```
GET    /tasks             Получить все задачи пользователя
POST   /tasks             Создать новую задачу
PATCH  /tasks/:id         Обновить задачу
DELETE /tasks/:id         Удалить задачу
```

### 👤 Пользователь
```
GET    /users/me          Получить профиль текущего пользователя
```

### 🏥 Мониторинг
```
GET    /health            Health check статус приложения и БД
```

**Полная документация:** http://localhost:3000/api (Swagger UI)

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

## ⭐ Что реализовано

- ✅ **Backend:** NestJS с полным CRUD API
- ✅ **Frontend:** React Native с React Navigation
- ✅ **Авторизация:** JWT + Passport + bcryptjs
- ✅ **Синхронизация:** Axios interceptors для JWT
- ✅ **Документация:** Swagger на `/api`
- ✅ **Database:** PostgreSQL с TypeORM
- ✅ **Мониторинг:** Health check endpoint
- ✅ **DevOps:** Docker Compose конфиг
- ✅ **Production:** Ready для Railway деплоя

## Автор

Fullstack разработчик — NestJS + React Native + TypeScript.

## 🚀 Live Demo

- **API Docs:** https://todo-fullstack-production-3138.up.railway.app/api (Swagger)
- **Health Check:** https://todo-fullstack-production-3138.up.railway.app/health


## 📄 Лицензия

MIT — свободен для использования в коммерческих и личных проектах.

---

<div align="center">

**Made with ❤️ by a fullstack developer**

⭐ Если проект полезен, дай звезду!

</div>

