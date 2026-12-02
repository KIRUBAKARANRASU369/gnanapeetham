import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import type { AuthUser, LoginCredentials } from '@/types';
import {
  clearStoredAuth,
  getStoredToken,
  getStoredUser,
  SESSION_EXPIRED_EVENT,
} from '@/services/apiClient';
import { authService } from '@/services/authService';

interface AuthContextValue {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isInitializing: boolean;
  sessionExpiredMessage: string | null;
  clearSessionExpiredMessage: () => void;
  login: (credentials: LoginCredentials) => Promise<AuthUser>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const queryClient = useQueryClient();
  const [user, setUser] = useState<AuthUser | null>(() => {
    const token = getStoredToken();
    return token ? getStoredUser<AuthUser>() : null;
  });
  const [isInitializing, setIsInitializing] = useState(false);
  const [sessionExpiredMessage, setSessionExpiredMessage] = useState<string | null>(null);

  useEffect(() => {
    const handleExpired = () => {
      clearStoredAuth();
      setUser(null);
      queryClient.clear();
      setSessionExpiredMessage('Your session has expired. Please sign in again to continue.');
    };
    window.addEventListener(SESSION_EXPIRED_EVENT, handleExpired);
    return () => window.removeEventListener(SESSION_EXPIRED_EVENT, handleExpired);
  }, [queryClient]);

  const login = useCallback(async (credentials: LoginCredentials): Promise<AuthUser> => {
    setIsInitializing(true);
    try {
      const response = await authService.login(credentials);
      setUser(response.user);
      setSessionExpiredMessage(null);
      return response.user;
    } finally {
      setIsInitializing(false);
    }
  }, []);

  const logout = useCallback(async () => {
    await authService.logout();
    setUser(null);
    queryClient.clear();
  }, [queryClient]);

  const clearSessionExpiredMessage = useCallback(() => {
    setSessionExpiredMessage(null);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isInitializing,
      sessionExpiredMessage,
      clearSessionExpiredMessage,
      login,
      logout,
    }),
    [user, isInitializing, sessionExpiredMessage, clearSessionExpiredMessage, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
