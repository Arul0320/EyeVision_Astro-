
export type Category = 'Telescopes' | 'Binoculars' | 'Mounts' | 'Accessories' | 'Astrophotography';
export type skill_level = 'Beginner' | 'Intermediate' | 'Professional';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  oldPrice?: number;
  category: Category;
  skillLevel: skill_level;
  brand: string;
  stock: number;
  rating: number;
  reviewsCount: number;
  images: string[];
  specifications: Record<string, string>;
  isBestSeller?: boolean;
  isFeatured?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Order {
  id: string;
  order_id?: string;
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  totalPrice: number;
  items: {
    name: string;
    price: number;
    quantity: number;
  }[];
  createdAt?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'customer' | 'admin';
}

export interface SalesData {
  name: string;
  sales: number;
  revenue: number;
}
