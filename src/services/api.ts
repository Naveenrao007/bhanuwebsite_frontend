import axios, { AxiosError } from 'axios';

// Use environment variable or default to localhost:5000 (API Gateway)
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

console.log('[API Config] API Base URL:', API_BASE_URL);
console.log('[API Config] Environment:', import.meta.env.MODE);
console.log('[API Config] All env vars:', import.meta.env);

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000, // 30 seconds timeout
  withCredentials: false, // Don't send cookies
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    // Log request for debugging
    const fullUrl = `${config.baseURL}${config.url}`;
    console.log(`[API] ${config.method?.toUpperCase()} ${config.url}`, {
      baseURL: config.baseURL,
      fullURL: fullUrl,
      data: config.data,
    });
    console.log(`[API] Full Request URL: ${fullUrl}`);
    return config;
  },
  (error) => {
    console.error('[API] Request error:', error);
    return Promise.reject(error);
  }
);

// Handle response errors
api.interceptors.response.use(
  (response) => {
    console.log(`[API] Response ${response.status} from ${response.config.url}`, response.data);
    return response;
  },
  (error: AxiosError) => {
    console.error('[API] Response error:', {
      url: error.config?.url,
      method: error.config?.method,
      status: error.response?.status,
      data: error.response?.data,
      message: error.message,
      code: error.code,
    });
    // Handle network errors
    if (error.code === 'ECONNREFUSED' || error.code === 'ERR_NETWORK') {
      const apiUrl = error.config?.baseURL || 'http://localhost:5000';
      console.error(`[API] Network Error: Cannot connect to ${apiUrl}`);
      console.error('[API] Make sure backend is running. Start with: cd backend && npm run dev');
      return Promise.reject({
        ...error,
        message: `Cannot connect to backend server at ${apiUrl}. Please ensure backend is running.`,
        isNetworkError: true,
      });
    }

    // Handle timeout errors
    if (error.code === 'ECONNABORTED') {
      console.error('Request Timeout: The request took too long to complete.');
      return Promise.reject({
        ...error,
        message: 'Request timeout. Please try again.',
        isTimeoutError: true,
      });
    }

    // Handle authentication errors
    if (error.response?.status === 401) {
      // Clear token if unauthorized
      localStorage.removeItem('token');
      // Redirect to login if not already there
      if (window.location.pathname !== '/login' && window.location.pathname !== '/register') {
        window.location.href = '/login';
      }
    }

    // Handle 403 Forbidden
    if (error.response?.status === 403) {
      return Promise.reject({
        ...error,
        message: error.response.data?.error || 'Access forbidden',
      });
    }

    // Handle 500 Internal Server Error
    if (error.response?.status === 500) {
      return Promise.reject({
        ...error,
        message: error.response.data?.error || 'Internal server error. Please try again later.',
      });
    }

    // Return the error as-is for other cases
    return Promise.reject(error);
  }
);

export default api;

