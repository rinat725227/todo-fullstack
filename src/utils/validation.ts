// src/utils/validation.ts
import { VALIDATION_ERRORS } from './validationTexts';

// ═══════════════════════════════════════════════
// Атомарные валидаторы (переиспользуемые)
// ═══════════════════════════════════════════════

export const isEmailValid = (email: string): boolean =>
  /^\S+@\S+\.\S+$/.test(email.trim());

export const validateEmail = (email: string): string | undefined => {
  if (!email.trim()) return VALIDATION_ERRORS.EMAIL_EMPTY;
  if (!isEmailValid(email)) return VALIDATION_ERRORS.EMAIL_INVALID;
  return undefined;
};

export const validatePassword = (password: string, min = 6): string | undefined => {
  if (!password) return VALIDATION_ERRORS.PASSWORD_EMPTY;
  if (password.length < min) return VALIDATION_ERRORS.PASSWORD_SHORT;
  return undefined;
};

export const validateUsername = (username: string, min = 2): string | undefined => {
  if (!username.trim()) return VALIDATION_ERRORS.USERNAME_EMPTY;
  if (username.trim().length < min) return VALIDATION_ERRORS.USERNAME_SHORT;
  return undefined;
};

// ═══════════════════════════════════════════════
// Валидаторы форм (композиция атомарных)
// ═══════════════════════════════════════════════

export interface LoginErrors {
  email?: string;
  password?: string;
}

export const validateLoginForm = (email: string, password: string): LoginErrors => {
  const errors: LoginErrors = {};
  const e = validateEmail(email);
  const p = validatePassword(password);
  if (e) errors.email = e;
  if (p) errors.password = p;
  return errors;
};

export interface RegisterErrors {
  username?: string;
  email?: string;
  password?: string;
}

export const validateRegisterForm = (
  username: string,
  email: string,
  password: string,
): RegisterErrors => {
  const errors: RegisterErrors = {};
  const u = validateUsername(username);
  const e = validateEmail(email);
  const p = validatePassword(password);
  if (u) errors.username = u;
  if (e) errors.email = e;
  if (p) errors.password = p;
  return errors;
};

export interface ProfileErrors {
  username?: string;
}

export const validateProfileForm = (username: string): ProfileErrors => {
  const errors: ProfileErrors = {};
  const u = validateUsername(username);
  if (u) errors.username = u;
  return errors;
};
