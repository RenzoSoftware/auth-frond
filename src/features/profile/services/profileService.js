import axios from 'axios';

// Base URL del backend
const BASE_URL = 'https://reflexoperu-v3.marketingmedico.vip/backend/public/api';

// Crear instancia de axios con configuración base
const api = axios.create({
  baseURL: BASE_URL,
  withCredentials: false, // Temporalmente deshabilitado por CORS
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

// Interceptor para agregar el token a las peticiones
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export const profileService = {
  // Obtener perfil del usuario
  getProfile: async () => {
    try {
      const response = await api.get('/profile');
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Error al obtener perfil');
    }
  },

  // Actualizar perfil del usuario (si el backend lo soporta)
  updateProfile: async (userData) => {
    try {
      const response = await api.put('/profile', userData);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Error al actualizar perfil');
    }
  }
};

