import api from './api';
import { Order, ShippingAddress } from '../types';

export const orderService = {
  async getOrders(): Promise<Order[]> {
    const response = await api.get('/api/orders');
    return response.data.orders;
  },

  async getOrder(id: string): Promise<Order> {
    const response = await api.get(`/api/orders/${id}`);
    return response.data.order;
  },

  async createOrder(shippingAddress: ShippingAddress, paymentId?: string) {
    const response = await api.post('/api/orders', {
      shippingAddress,
      paymentId,
    });
    return response.data;
  },
};


