export interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
  role: 'customer' | 'admin' | string;
  avatarUrl?: string;
  address?: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string; // emoji or SVG path
}

export interface FoodItem {
  id: string;
  name: string;
  description: string;
  price: number; // default base price
  image: string;
  categoryId: string;
  restaurantId: string;
  rating: number;
  sizes?: { name: string; price: number }[];
  extras?: { name: string; price: number }[];
  isHotDeal?: boolean;
  discountPercentage?: number;
  status?: string; // from backend FoodStatus
  isAvailable?: boolean;
}

export interface Restaurant {
  id: string;
  name: string;
  image: string;
  rating: number;
  deliveryTime: string;
  deliveryFee: number;
  cuisine: string;
  isPopular?: boolean;
}

export interface OrderItem {
  foodItemId: string;
  name: string;
  price: number;
  quantity: number;
  size?: string;
  extras?: string[];
  image: string;
}

export interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  subtotal: number;
  deliveryFee: number;
  discount: number;
  total: number;
  status: string; // we changed to uppercase string 'PLACED' etc
  orderStatus?: string; // from backend
  createdAt: string;
  orderDate?: string; // from backend
  address: string;
  driver?: {
    name: string;
    phone: string;
    rating: number;
    avatarUrl: string;
  };
}

export interface PromoCode {
  code: string;
  discountPercentage: number;
  minOrderAmount: number;
  description: string;
}
