export interface User {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  phone?: string;
  createdAt?: string;
}

export interface Product {
  id: number | string;
  name: string;
  description?: string;
  price: number | string;
  categoryId?: number;
  brandId?: number | null;
  category?: {
    id: number;
    name: string;
    slug: string;
  };
  brand?: {
    id: number;
    name: string;
    logoUrl?: string;
  };
  variants?: ProductVariant[];
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface ProductVariant {
  id?: number;
  size: string;
  color: string;
  sku: string;
  stockQuantity: number;
  priceModifier: number;
  images: string[];
  productId?: number;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  parentId?: number | null;
}

export interface Brand {
  id: number;
  name: string;
  logoUrl?: string;
}

export interface CartItem {
  id?: string;
  productId: number | string;
  variantId?: number | string;
  quantity: number;
  product?: Product;
}

export interface Cart {
  items: CartItem[];
}

export interface Order {
  id: number | string;
  userId: number | string;
  items: OrderItem[];
  totalAmount: number | string;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  shippingAddress?: ShippingAddress;
  paymentId?: number | string | null;
  createdAt: string;
  updatedAt?: string;
}

export interface OrderItem {
  id?: number;
  productId: number | string;
  variantId?: number | string | null;
  quantity: number;
  price: number | string;
  productName: string;
}

export interface ShippingAddress {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}


