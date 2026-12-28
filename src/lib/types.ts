export type Subcategory = { id: string; title: string };

export type Category = {
  id: string;
  title: string;
  slug: string;
  image?: string;
  subcategories: Subcategory[];
};

export type Product = {
  id: string;
  title: string;
  price: number;
  categoryId: string;
  subcategoryId: string;
  description: string;
  image?: string;
  boothSlug: string;
  createdAt: string;
};

export type Booth = {
  slug: string;
  name: string;
  province: string;
  city: string;
  postalAddress: string;
  postalCode: string;
  phone: string;
  instagram?: string;
  whatsapp?: string;
};

export type CartItem = { productId: string; qty: number };

export type OrderAddress = {
  receiver: string;
  phone: string;
  province: string;
  city: string;
  address: string;
  postalCode: string;
};

export type OrderStatus = "pending" | "confirmed";

export type Order = {
  code: string;
  items: CartItem[];
  total: number;
  address: OrderAddress;
  status: OrderStatus;
  createdAt: string;
};

export type Session = { phone: string };
