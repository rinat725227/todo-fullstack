# 📱 TODO Fullstack — NestJS + React Native

<div align="center">

[![NestJS](https://img.shields.io/badge/Backend-NestJS%2011-e0234e?logo=nestjs&style=flat-square)](https://nestjs.com)
[![React Native](https://img.shields.io/badge/Frontend-React%20Native-61dafb?logo=react&style=flat-square)](https://reactnative.dev)
[![TypeScript](https://img.shields.io/badge/Language-TypeScript-3178c6?logo=typescript&style=flat-square)](https://www.typescriptlang.org)
[![PostgreSQL](https://img.shields.io/badge/Database-PostgreSQL-336791?logo=postgresql&style=flat-square)](https://www.postgresql.org)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](./LICENSE)

**Fullstack pet-project** — мобильное TODO приложение с авторизацией и синхронизацией задач в реальном времени

[🚀 Быстрый старт](#-запуск-локально) • [📚 Документация](#документация) • [🎯 Особенности](#функционал) • [📸 Скриншоты](#-скриншоты-приложения)

</div>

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

## 📸 Скриншоты приложения

<div align="center">
  
**Авторизация** | **Регистрация** | **Задачи** | **Создание** | **Профиль**
:---:|:---:|:---:|:---:|:---:
![Login](./screenshots/images/login.png) | ![Register](./screenshots/images/register.png) | ![Tasks](./screenshots/images/task.png) | ![Create](./screenshots/images/create_task.png) | ![Profile](./screenshots/images/profile.png)
Экран входа | Регистрация | Список задач | Модалка задачи | Профиль пользователя

</div>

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

- **API Docs:** http://localhost:3000/api (Swagger)
- **Health Check:** http://localhost:3000/health

## 📚 Документация

- [📖 DEPLOY.md](./DEPLOY.md) — инструкция деплоя на Railway
- [💼 KWORK.md](./KWORK.md) — описание проекта для клиентов
- [🔧 GITHUB_PUSH.md](./GITHUB_PUSH.md) — как пушить на GitHub

## 📄 Лицензия

MIT — свободен для использования в коммерческих и личных проектах.

---

<div align="center">

**Made with ❤️ by a fullstack developer**

⭐ Если проект полезен, дай звезду!

</div>

