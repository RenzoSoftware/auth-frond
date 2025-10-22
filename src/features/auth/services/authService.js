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

// Interceptor para manejar errores de respuesta
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token inválido o expirado
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authService = {
  // Registrar nuevo usuario
  register: async (userData) => {
    try {
      const response = await api.post('/register', userData);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Error al registrar usuario');
    }
  },

  // Iniciar sesión
  login: async (email, password) => {
    try {
      console.log('Enviando petición de login a:', `${BASE_URL}/login`);
      console.log('Datos enviados:', { email, password });
      
      const response = await api.post('/login', {
        email,
        password
      });
      
      console.log('Respuesta completa del servidor:', response);
      return response.data;
    } catch (error) {
      console.error('Error en authService.login:', error);
      console.error('Error response:', error.response);
      throw new Error(error.response?.data?.message || 'Error al iniciar sesión');
    }
  },

  // Obtener perfil del usuario
  getProfile: async () => {
    try {
      const response = await api.get('/profile');
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Error al obtener perfil');
    }
  },

  // Cerrar sesión
  logout: async () => {
    try {
      const response = await api.delete('/logout');
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Error al cerrar sesión');
    }
  }
};

