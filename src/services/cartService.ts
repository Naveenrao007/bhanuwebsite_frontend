import api from './api';
import { Cart } from '../types';

export const cartService = {
  async getCart(): Promise<Cart> {
    const response = await api.get('/api/cart');
    return response.data.cart;
  },

  async addToCart(productId: string, variantId: string | undefined, quantity: number) {
    // Convert productId to number if it's a numeric string (for Prisma compatibility)
    const productIdNum = isNaN(Number(productId)) ? productId : Number(productId);
    const variantIdNum = variantId && !isNaN(Number(variantId)) ? Number(variantId) : variantId;
    
    const response = await api.post('/api/cart', {
      productId: productIdNum,
      variantId: variantIdNum,
      quantity,
    });
    return response.data;
  },

  async updateCartItem(itemId: string, quantity: number) {
    const response = await api.put(`/api/cart/${itemId}`, { quantity });
    return response.data;
  },

  async removeFromCart(itemId: string) {
    const response = await api.delete(`/api/cart/${itemId}`);
    return response.data;
  },
};


