# 📱 Скриншоты приложения

Здесь хранятся скриншоты приложения для демонстрации функционала.

## 📸 Требуемые скриншоты

1. **login.jpg** — экран входа (Login Screen)
   - Email/пароль форма
   - Кнопка "Войти"
   - Ссылка на регистрацию

2. **register.jpg** — экран регистрации (Register Screen)
   - Форма с email, пароль, confirm password
   - Кнопка "Зарегистрироваться"

3. **tasks.jpg** — список задач (Tasks Screen)
   - Список всех задач
   - Приоритеты (High/Medium/Low)
   - Статусы (todo/in-progress/done)
   - Progress bar

4. **create-task.jpg** — модальное окно создания задачи
   - Форма с названием, описанием, приоритетом
   - Кнопки "Сохранить" / "Отмена"

5. **profile.jpg** — профиль пользователя (Profile Screen)
   - Информация о пользователе
   - Email пользователя
   - Кнопка "Выход"

## 🎬 Как снять скриншоты

### iOS (Simulator)
```bash
# 1. Запусти симулятор
npm run ios

# 2. В симуляторе: Device → Screenshot
# Или используй: xcrun simctl io booted screenshot filename.png
```

### Android (Emulator)
```bash
# 1. Запусти эмулятор
npm run android

# 2. В эмуляторе нажми кнопку скриншота (Power + Volume Down)
# Или используй: adb shell screencap -p | perl -pe 's/\x0D\x0D/\x0A/g' > screenshot.png
```

## ✅ Чек-лист

- [ ] login.jpg
- [ ] register.jpg
- [ ] tasks.jpg
- [ ] create-task.jpg
- [ ] profile.jpg

После добавления скриншотов:
```bash
git add screenshots/*.jpg
git commit -m "docs: add app screenshots"
git push
```

