import axios from 'axios';
import { toast } from 'react-hot-toast';
import { getAuthToken, logoutUser, decodeToken, refreshAccessToken } from '../utils/auth';

const API_BASE_URL = 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use(
  (config) => {
    const token = getAuthToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      
      try {
        const newToken = await refreshAccessToken();
        originalRequest.headers.Authorization = `Bearer ${newToken}`;
        return apiClient(originalRequest);
      } catch (refreshError) {
        await logoutUser();
        toast.error('Session expired. Please login again.');
        window.location.href = '/login';
      }
    }

    if (error.response) {
      const message = error.response.data?.message || `Error ${error.response.status}`;
      toast.error(message);
    } else {
      toast.error('Network error. Please check your connection.');
    }

    return Promise.reject(error);
  }
);

export const fetchUserProfile = async () => {
  const response = await apiClient.get('/auth/profile');
  return response.data;
};

export default apiClient;
