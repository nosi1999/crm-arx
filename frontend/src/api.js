import axios from 'axios';

// URL da API - detecta automaticamente se é local ou produção
let API_URL;

if (import.meta.env.VITE_API_URL) {
  // Produção Railway
  API_URL = import.meta.env.VITE_API_URL;
} else if (import.meta.env.MODE === 'development') {
  // Desenvolvimento local
  API_URL = 'http://localhost:5000/api';
} else {
  // Fallback
  API_URL = '/api';
}

console.log('🔌 API Backend:', API_URL);

const api = axios.create({
  baseURL: API_URL,
  timeout: 10000,
});

// Adicionar token aos headers
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Tratamento de erro de autenticação
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('usuario');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;
