import axiosInstance from './axiosConfig';
import { API_ENDPOINTS } from '../config/Constants';

export const userApi = {
  getProfile: async () => {
    const response = await axiosInstance.get(API_ENDPOINTS.USER_PROFILE);
    return response.data;
  },

  updateProfile: async (userData) => {
    const response = await axiosInstance.put(API_ENDPOINTS.USER_PROFILE, userData);
    return response.data;
  }
};
