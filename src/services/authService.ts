import type { AuthUser, LoginCredentials, LoginResponse } from '@/types';
import {
  apiClient,
  clearStoredAuth,
  IS_MOCK_API_ENABLED,
  setStoredAuth,
} from './apiClient';
import { getMockDb } from './mockStore';

const simulateDelay = (ms = 200) => new Promise((res) => setTimeout(res, ms));

export const authService = {
  async login(credentials: LoginCredentials): Promise<LoginResponse> {
    if (IS_MOCK_API_ENABLED) {
      await simulateDelay();
      const db = getMockDb();
      const matched = db.users.find(
        (u) =>
          u.email.toLowerCase() === credentials.email.trim().toLowerCase() &&
          u.password === credentials.password
      );
      if (!matched) {
        throw new Error('Invalid email or password. Please verify your portal credentials.');
      }
      const { password: _pwd, ...safeUser } = matched;
      const response: LoginResponse = {
        user: safeUser,
        tokens: {
          accessToken: `mock-jwt-${safeUser.role.toLowerCase()}-${Date.now()}`,
          expiresAt: Date.now() + 8 * 60 * 60 * 1000,
        },
      };
      setStoredAuth(response.user, response.tokens);
      return response;
    }

    const { data } = await apiClient.post<LoginResponse>('/auth/login', credentials);
    setStoredAuth(data.user, data.tokens);
    return data;
  },

  async logout(): Promise<void> {
    try {
      if (!IS_MOCK_API_ENABLED) {
        await apiClient.post('/auth/logout');
      }
    } finally {
      clearStoredAuth();
    }
  },

  async getCurrentUser(): Promise<AuthUser> {
    const { data } = await apiClient.get<AuthUser>('/auth/me');
    return data;
  },

  async requestPasswordReset(email: string): Promise<{ message: string }> {
    if (IS_MOCK_API_ENABLED) {
      await simulateDelay();
      return {
        message: `If an institutional account exists for ${email}, a password reset link has been dispatched.`,
      };
    }
    const { data } = await apiClient.post<{ message: string }>('/auth/forgot-password', { email });
    return data;
  },

  async resetPassword(token: string, newPassword: string): Promise<{ message: string }> {
    if (IS_MOCK_API_ENABLED) {
      await simulateDelay();
      return {
        message: 'Your password has been reset successfully. You may now sign in.',
      };
    }
    const { data } = await apiClient.post<{ message: string }>('/auth/reset-password', {
      token,
      newPassword,
    });
    return data;
  },
};
