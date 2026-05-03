export interface Product {
  id: string;
  _id?: string;
  name: string;
  price: number;
  description: string;
  features: string[];
  colors: string[];
  images: string[];
  category: string;
  rating: number;
  reviews: number;
  stock: number;
  isBestseller?: boolean;
  badge?: string;
}

export interface Category {
  id: string;
  name: string;
  image: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'user';
  address?: string;
}

export interface Order {
  id: string;
  userId: string;
  items: { productId: string; quantity: number; price: number }[];
  total: number;
  status: 'pending' | 'delivered' | 'cancelled';
  date: string;
  address: string;
}

export interface ApiLog {
  id: string;
  timestamp: string;
  method: string;
  endpoint: string;
  status: number;
  userId?: string;
}

export interface SecurityIncident {
  id: string;
  timestamp: string;
  type: 'Brute Force' | 'SQL Injection' | 'Unauthorized Access' | 'Suspicious Activity';
  severity: 'low' | 'medium' | 'high';
  details: string;
  status: 'resolved' | 'investigating' | 'open';
}
