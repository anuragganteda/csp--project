export type Category = {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  image_url: string | null;
  display_order: number;
};

export type Artisan = {
  id: string;
  auth_user_id: string | null;
  shop_name: string;
  bio: string | null;
  craft_specialty: string | null;
  address: string | null;
  district: string;
  state: string;
  profile_photo_url: string | null;
  cover_image_url: string | null;
  rating: number;
  total_sales: number;
  created_at: string;
};

export type Product = {
  id: string;
  artisan_id: string;
  category_id: string | null;
  name: string;
  description: string;
  price: number;
  discount_price: number | null;
  stock: number;
  images: string[];
  rating: number;
  review_count: number;
  is_active: boolean;
  created_at: string;
  // joined
  artisans?: Pick<Artisan, "id" | "shop_name" | "district" | "profile_photo_url"> | null;
  categories?: Pick<Category, "id" | "name" | "slug"> | null;
};

export type CartItem = {
  id: string;
  user_id: string;
  product_id: string;
  quantity: number;
  products?: Product | null;
};

export type Order = {
  id: string;
  user_id: string;
  full_name: string;
  mobile: string;
  shipping_address: string;
  city: string;
  state: string;
  pincode: string;
  subtotal: number;
  delivery_fee: number;
  tax: number;
  total: number;
  status: "pending" | "confirmed" | "shipped" | "delivered" | "cancelled";
  payment_method: string;
  created_at: string;
};
