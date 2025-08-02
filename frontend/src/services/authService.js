import { authApi } from '../api/authApi';
import { storage } from '../utils/storage';

export const authService = {
  async login(credentials) {
    try {
      const response = await authApi.login(credentials);
      const { user, access_token, refresh_token } = response;
      
      storage.setTokens(access_token, refresh_token);
      storage.setUserData(user);
      
      return { success: true, user };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Login failed'
      };
    }
  },

  async register(userData) {
    try {
      const response = await authApi.register(userData);
      const { user, access_token, refresh_token } = response;
      
      storage.setTokens(access_token, refresh_token);
      storage.setUserData(user);
      
      return { success: true, user };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Registration failed'
      };
    }
  },

  async logout() {
    try {
      await authApi.logout();
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      storage.clearAuthData();
    }
  },

  getCurrentUser() {
    return storage.getUserData();
  },

  isAuthenticated() {
    return storage.isAuthenticated();
  }
};
