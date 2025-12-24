import type { LoginCredentials, LoginResponse } from '../types/auth';

const API_BASE_URL = ''; // Leave empty for relative paths if on same domain or configure proxy

export const authService = {
  async login(credentials: LoginCredentials): Promise<LoginResponse> {
    const response = await fetch(`${API_BASE_URL}/api/v1/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(credentials),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.detail?.message || 'Login failed');
    }

    return response.json();
  },
};
