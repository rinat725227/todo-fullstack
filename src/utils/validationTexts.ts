// src/utils/validationTexts.ts

export const VALIDATION_ERRORS = {
  EMAIL_EMPTY: 'Введите email',
  EMAIL_INVALID: 'Некорректный email',
  PASSWORD_EMPTY: 'Введите пароль',
  PASSWORD_SHORT: 'Минимум 6 символов',
  USERNAME_EMPTY: 'Введите имя',
  USERNAME_SHORT: 'Минимум 2 символа',
} as const;

export const UI_TEXTS = {
  // Login
  GREETING_DEFAULT: 'С возвращением!',
  SUBTITLE_DEFAULT: 'Войдите в свой аккаунт',
  GREETING_USER: (name: string) => `С возвращением, ${name}!`,
  SUBTITLE_USER: 'Рады снова видеть вас',

  // Register
  REGISTER_TITLE: 'Создать аккаунт',
  REGISTER_SUBTITLE: 'Начнём с малого',

  // Общие поля
  LABEL_EMAIL: 'Email',
  PLACEHOLDER_EMAIL: 'example@mail.com',
  LABEL_PASSWORD: 'Пароль',
  PLACEHOLDER_PASSWORD: 'Ваш пароль',
  PLACEHOLDER_PASSWORD_NEW: 'Минимум 6 символов',
  LABEL_USERNAME: 'Имя',
  PLACEHOLDER_USERNAME: 'Как вас звать?',

  // Кнопки
  BUTTON_LOGIN: 'Войти',
  BUTTON_REGISTER: 'Зарегистрироваться',
  BUTTON_SAVE: 'Сохранить',
  BUTTON_LOGOUT: 'Выйти из аккаунта',

  // Ссылки
  NO_ACCOUNT_PRE: 'Нет аккаунта? ',
  REGISTER_LINK: 'Зарегистрироваться',
  HAS_ACCOUNT_PRE: 'Уже есть аккаунт? ',
  LOGIN_LINK: 'Войти',
  NOT_YOU: 'Это не вы? Войти как другой пользователь',
} as const;
