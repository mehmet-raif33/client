import axios from 'axios';
import { toast } from 'react-hot-toast';

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor - Add token to all requests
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

// Response interceptor - Token kontrolü ve hata yönetimi
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Server çalışmıyor
    if (!error.response) {
      console.error('Server bağlantısı kurulamadı');
      toast.error('Server çalışmıyor. Lütfen server\'ı başlatın.');
      return Promise.reject(error);
    }

    // Token geçersiz veya süresi dolmuş
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      
      // Auth sayfalarında değilsek login'e at
      if (typeof window !== 'undefined' && 
          !window.location.pathname.includes('/login') && 
          !window.location.pathname.includes('/register')) {
        toast.error('Oturum süresi doldu. Tekrar giriş yapın.');
        window.location.href = '/login';
      }
    }

    return Promise.reject(error);
  }
);

export default api;
