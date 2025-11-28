import api from './api';
import { Product, Category, Brand } from '../types';

export const productService = {
  async getProducts(params?: {
    category?: string;
    brand?: string;
    minPrice?: number;
    maxPrice?: number;
    search?: string;
    page?: number;
    limit?: number;
  }) {
    const response = await api.get('/api/products', { params });
    return response.data;
  },

  async getProduct(id: number) {
    const response = await api.get(`/api/products/${id}`);
    return response.data;
  },

  async getCategories() {
    const response = await api.get('/api/categories');
    return response.data;
  },

  async getBrands() {
    const response = await api.get('/api/brands');
    return response.data;
  },
};

