export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  image: string;
  category?: string;
  stock?: number;
}

export interface CartItem {
  product: Product;
  qty: number;
}

export interface User {
  id: number;
  email: string;
  name: string;
  role: 'user' | 'admin';
}

export interface Order {
  id: number;
  userId: number;
  items: { productId: number; qty: number; price: number; }[];
  total: number;
  createdAt: string;
  shippingAddress: {
    fullName: string;
    address1: string;
    city: string;
    country: string;
    zip: string;
  }
}
