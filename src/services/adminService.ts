import api from './api';
import { Product } from '../types';

export interface ProductVariant {
  id?: number;
  size: string;
  color: string;
  sku?: string;
  stockQuantity: number;
  priceModifier: number;
  images: string[];
}

export interface CreateProductData {
  name: string;
  description?: string;
  price: number;
  categoryId: number;
  brandId?: number;
  isActive?: boolean;
  variants?: ProductVariant[];
}

export interface UpdateProductData {
  name?: string;
  description?: string;
  price?: number;
  categoryId?: number;
  brandId?: number | null;
  isActive?: boolean;
}

export const adminService = {
  // Get all products (admin view)
  async getAllProducts(page: number = 1, limit: number = 50, search?: string) {
    const params = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString(),
    });
    if (search) params.append('search', search);
    
    const response = await api.get(`/api/admin/products?${params}`);
    return response.data;
  },

  // Create product
  async createProduct(data: CreateProductData) {
    const response = await api.post('/api/admin/products', data);
    return response.data;
  },

  // Update product
  async updateProduct(id: number, data: UpdateProductData) {
    const response = await api.put(`/api/admin/products/${id}`, data);
    return response.data;
  },

  // Delete product
  async deleteProduct(id: number) {
    const response = await api.delete(`/api/admin/products/${id}`);
    return response.data;
  },

  // Create variant
  async createVariant(productId: number, variant: ProductVariant) {
    const response = await api.post(`/api/admin/products/${productId}/variants`, variant);
    return response.data;
  },

  // Update variant
  async updateVariant(productId: number, variantId: number, variant: Partial<ProductVariant>) {
    const response = await api.put(`/api/admin/products/${productId}/variants/${variantId}`, variant);
    return response.data;
  },

  // Delete variant
  async deleteVariant(productId: number, variantId: number) {
    const response = await api.delete(`/api/admin/products/${productId}/variants/${variantId}`);
    return response.data;
  },
};

