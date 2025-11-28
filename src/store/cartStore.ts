import { create } from 'zustand';
import { Cart } from '../types';
import { cartService } from '../services/cartService';

interface CartState {
  cart: Cart | null;
  loading: boolean;
  loadCart: () => Promise<void>;
  addToCart: (productId: string, variantId: string | undefined, quantity: number) => Promise<void>;
  updateCartItem: (itemId: string, quantity: number) => Promise<void>;
  removeFromCart: (itemId: string) => Promise<void>;
}

export const useCartStore = create<CartState>((set) => ({
  cart: null,
  loading: false,

  loadCart: async () => {
    set({ loading: true });
    try {
      const cart = await cartService.getCart();
      set({ cart, loading: false });
    } catch (error) {
      set({ loading: false });
      console.error('Failed to load cart:', error);
    }
  },

  addToCart: async (productId: string, variantId: string | undefined, quantity: number) => {
    try {
      await cartService.addToCart(productId, variantId, quantity);
      const cart = await cartService.getCart();
      set({ cart });
    } catch (error) {
      console.error('Failed to add to cart:', error);
      throw error;
    }
  },

  updateCartItem: async (itemId: string, quantity: number) => {
    try {
      await cartService.updateCartItem(itemId, quantity);
      const cart = await cartService.getCart();
      set({ cart });
    } catch (error) {
      console.error('Failed to update cart:', error);
      throw error;
    }
  },

  removeFromCart: async (itemId: string) => {
    try {
      await cartService.removeFromCart(itemId);
      const cart = await cartService.getCart();
      set({ cart });
    } catch (error) {
      console.error('Failed to remove from cart:', error);
      throw error;
    }
  },
}));


