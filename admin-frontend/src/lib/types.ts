export type AuthResponse = {
  token: string;
  userId: number;
  email: string;
  fullName: string;
  role: string;
};

export type Category = {
  id: number;
  name: string;
  slug: string;
  description: string;
};

export type Variant = {
  id?: number;
  size: string;
  color: string;
  stock: number;
};

export type Product = {
  id: number;
  name: string;
  slug: string;
  description: string;
  price: number;
  imageUrl: string;
  gender: string;
  categoryId: number;
  categoryName: string;
  categorySlug: string;
  featured: boolean;
  active: boolean;
  variants: Variant[];
};

export type Order = {
  id: number;
  status: string;
  totalAmount: number;
  shippingName: string;
  shippingAddress: string;
  shippingCity: string;
  shippingPostalCode: string;
  shippingCountry: string;
  createdAt: string;
  customerEmail: string;
  items: {
    id: number;
    productName: string;
    size: string;
    color: string;
    quantity: number;
    unitPrice: number;
  }[];
};
