import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { getToken, saveToken, removeToken, saveLastUsername } from '../services/auth.service';
import api from '../services/api';

export interface User {
  id: number;
  username: string;
  email: string;
}

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (username: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  updateProfile: (data: { username?: string }) => Promise<void>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const refreshUser = useCallback(async () => {
    try {
      const { data } = await api.get<User>('/auth/me');
      setUser(data);
    } catch {
      setUser(null);
      await removeToken();
    }
  }, []);

  // При старте — проверяем есть ли токен и грузим пользователя
  useEffect(() => {
    (async () => {
      const token = await getToken();
      if (token) {
        await refreshUser();
      }
      setLoading(false);
    })();
  }, [refreshUser]);

  const login = async (email: string, password: string) => {
    const { data } = await api.post<{ access_token: string; user: User }>('/auth/login', {
      email,
      password,
    });
    await saveToken(data.access_token);
    await saveLastUsername(data.user.username);
    setUser(data.user);
  };

  const register = async (username: string, email: string, password: string) => {
    const { data } = await api.post<{ access_token: string; user: User }>('/auth/register', {
      username,
      email,
      password,
    });
    await saveToken(data.access_token);
    await saveLastUsername(data.user.username);
    setUser(data.user);
  };

  const logout = async () => {
    await removeToken();
    setUser(null);
  };

  const updateProfile = async (patch: { username?: string }) => {
    const { data } = await api.patch<User>('/auth/me', patch);
    if (data.username) await saveLastUsername(data.username);
    setUser(data);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: !!user,
        login,
        register,
        logout,
        updateProfile,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
};
