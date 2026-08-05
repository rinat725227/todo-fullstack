import { useState, useCallback, useMemo } from 'react';

/**
 * Универсальный хук для работы с формами.
 *
 * Пример:
 *   const form = useForm({
 *     initial: { email: '', password: '' },
 *     validate: (values) => validateLoginForm(values.email, values.password),
 *     onSubmit: async (values) => { await login(values.email, values.password); },
 *   });
 *
 *   <Input value={form.values.email} onChangeText={form.setField('email')} error={form.errors.email} />
 *   <Button onPress={form.submit} loading={form.submitting} />
 */

type Errors<T> = { [K in keyof T]?: string };

interface UseFormParams<T extends Record<string, any>> {
  initial: T;
  validate?: (values: T) => Errors<T>;
  onSubmit: (values: T) => Promise<void> | void;
}

export interface FormApi<T extends Record<string, any>> {
  values: T;
  errors: Errors<T>;
  submitting: boolean;
  isValid: boolean;
  setField: <K extends keyof T>(field: K) => (value: T[K]) => void;
  setValues: (patch: Partial<T>) => void;
  reset: (next?: Partial<T>) => void;
  submit: () => Promise<void>;
  setServerError: (field: keyof T, message: string) => void;
}

export function useForm<T extends Record<string, any>>({
  initial,
  validate,
  onSubmit,
}: UseFormParams<T>): FormApi<T> {
  const [values, setValuesState] = useState<T>(initial);
  const [errors, setErrors] = useState<Errors<T>>({});
  const [submitting, setSubmitting] = useState(false);

  const setField = useCallback(
    <K extends keyof T>(field: K) =>
      (value: T[K]) => {
        setValuesState(prev => ({ ...prev, [field]: value }));
        // Живая очистка ошибки при вводе
        setErrors(prev => (prev[field] ? { ...prev, [field]: undefined } : prev));
      },
    [],
  );

  const setValues = useCallback((patch: Partial<T>) => {
    setValuesState(prev => ({ ...prev, ...patch }));
  }, []);

  const reset = useCallback(
    (next?: Partial<T>) => {
      setValuesState({ ...initial, ...(next || {}) });
      setErrors({});
      setSubmitting(false);
    },
    [initial],
  );

  const setServerError = useCallback((field: keyof T, message: string) => {
    setErrors(prev => ({ ...prev, [field]: message }));
  }, []);

  const submit = useCallback(async () => {
    // Валидация локальная
    const validationErrors = validate ? validate(values) : {};
    setErrors(validationErrors);
    const hasErrors = Object.values(validationErrors).some(v => !!v);
    if (hasErrors) return;

    setSubmitting(true);
    try {
      await onSubmit(values);
    } finally {
      setSubmitting(false);
    }
  }, [values, validate, onSubmit]);

  const isValid = useMemo(() => {
    if (!validate) return true;
    return Object.values(validate(values)).every(v => !v);
  }, [validate, values]);

  return { values, errors, submitting, isValid, setField, setValues, reset, submit, setServerError };
}
