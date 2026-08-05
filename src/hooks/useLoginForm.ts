// src/screens/LoginScreen/useLoginForm.ts
import { useState } from 'react';
import {useAuth} from "../context/AuthContext.tsx";
import {LoginErrors, validateLoginForm} from "../utils/validation.ts";

export const useLoginForm = () => {
    const { login } = useAuth();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<LoginErrors>({});
    const [lastName, setLastName] = useState<string | null>(null);

    const handleLoginSubmit = async () => {
        // 1. Проверяем валидацию
        const validationErrors = validateLoginForm(email, password);
        setError(validationErrors);

        const isValid = Object.keys(validationErrors).length === 0;
        if (!isValid) return;

        // 2. Если всё ок, включаем загрузку и вызываем метод авторизации
        setLoading(true);
        try {
            // Вызываем метод login из useAuth (теперь ESLint не будет ругаться)
            await login(email, password);
            console.log('Успешный вход!');
        } catch (apiError) {
            // Обработка серверных ошибок (например, "Неверный пароль")
            setError({ email: 'Ошибка сервера или неверные данные' });
        } finally {
            setLoading(false);
        }
    };

    // Возвращаем наружу только то, что нужно компоненту для рендеринга UI
    return {
        email,
        setEmail,
        password,
        setPassword,
        loading,
        error,
        lastName,
        setLastName,
        handleLoginSubmit,
    };
};
