import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const authStorage = localStorage.getItem('auth-storage');
    if (authStorage) {
      const { state } = JSON.parse(authStorage);
      if (state.token) {
        config.headers.Authorization = `Bearer ${state.token}`;
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Product APIs
export const getProducts = (params) => api.get('/products', { params });
export const getProduct = (id) => api.get(`/product/${id}`);
export const createProduct = (data) => api.post('/admin/product/new', data);
export const updateProduct = (id, data) => api.put(`/admin/product/${id}`, data);
export const deleteProduct = (id) => api.delete(`/admin/product/${id}`);

// User APIs
export const registerUser = (data) => api.post('/users/register', data);
export const loginUser = (data) => api.post('/users/login', data);
export const logoutUser = () => api.get('/users/logout');
export const getUserProfile = () => api.get('/users/me');
export const updateProfile = (data) => api.put('/users/me/update', data);
export const updatePassword = (data) => api.put('/users/password/update', data);

// Order APIs
export const createOrder = (data) => api.post('/orders/new', data);
export const getMyOrders = () => api.get('/orders/me');
export const getOrder = (id) => api.get(`/orders/${id}`);
export const getAllOrders = () => api.get('/orders/admin/orders');

// Payment APIs
export const createRazorpayOrder = (data) => api.post('/payment/razorpay/order', data);
export const verifyRazorpayPayment = (data) => api.post('/payment/razorpay/verify', data);

export default api;
