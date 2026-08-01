// TypeScript interfaces for the Stickit e-commerce store

export interface Profile {
  id: string;
  full_name: string | null;
  email: string | null;
  phone: string | null;
  role: 'user' | 'admin';
  created_at: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  category: 'laptop' | 'gaming' | 'anime' | 'cars' | 'cute' | 'packs' | 'limited-edition' | 'streetwear';
  price: number;
  sale_price: number | null;
  stock: number;
  featured: boolean;
  best_seller: boolean;
  new_arrival: boolean;
  created_at: string;
  product_images?: ProductImage[];
  product_variants?: ProductVariant[];
  reviews?: Review[];
}

export interface ProductImage {
  id: string;
  product_id: string;
  image_url: string;
  display_order: number;
}

export interface ProductVariant {
  id: string;
  product_id: string;
  variant: 'single' | 'pack-5' | 'pack-10' | 'pack-25';
  stock: number;
}

export interface Order {
  id: string;
  user_id: string | null;
  customer_name: string;
  phone: string;
  address: string;
  city: string;
  notes: string | null;
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  coupon_code: string | null;
  discount_amount: number | null;
  created_at: string;
  order_items?: OrderItem[];
}

export interface OrderItem {
  id: string;
  order_id: string;
  product_id: string;
  quantity: number;
  price: number;
  variant: string | null;
  product?: Product;
}

export interface Review {
  id: string;
  product_id: string;
  user_id: string;
  rating: number;
  comment: string | null;
  approved: boolean;
  created_at: string;
  profile?: Profile;
}

export interface Coupon {
  id: string;
  code: string;
  discount_percentage: number;
  active: boolean;
  min_order_amount: number | null;
  usage_limit: number | null;
  usage_count: number;
  expires_at: string | null;
  created_at: string;
}

// Cart types (client-side only, not in DB)
export interface CartItem {
  id: string; // product id
  name: string;
  price: number;
  sale_price: number | null;
  image: string;
  quantity: number;
  variant: string;
  stock: number;
}

export interface WishlistItem {
  id: string;
  name: string;
  price: number;
  sale_price: number | null;
  image: string;
  slug: string;
  category: string;
}

export type SortOption = 'newest' | 'price-asc' | 'price-desc' | 'name-asc' | 'best-seller';

export interface FilterState {
  category: string;
  minPrice: number;
  maxPrice: number;
  inStock: boolean;
}

export interface DashboardStats {
  totalRevenue: number;
  totalOrders: number;
  totalCustomers: number;
  totalProducts: number;
  revenueChange: number;
  ordersChange: number;
}
