import axiosInstance from './axiosConfig';
import { API_ENDPOINTS } from '../config/Constants';

export const authApi = {
  login: async (credentials) => {
    const response = await axiosInstance.post(API_ENDPOINTS.LOGIN, credentials);
    return response.data;
  },

  register: async (userData) => {
    const response = await axiosInstance.post(API_ENDPOINTS.REGISTER, userData);
    return response.data;
  },

  logout: async () => {
    const response = await axiosInstance.post(API_ENDPOINTS.LOGOUT);
    return response.data;
  },

  refreshToken: async (refreshToken) => {
    const response = await axiosInstance.post(API_ENDPOINTS.REFRESH_TOKEN, {
      refresh_token: refreshToken
    });
    return response.data;
  }
};