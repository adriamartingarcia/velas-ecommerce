export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  image?: string;
  createdAt: Date;
  updatedAt: Date;
};

export type CartItem = {
  id: string;
  productId: string;
  quantity: number;
  product?: Product;
};

export type Order = {
  id: string;
  userId: string;
  totalAmount: number;
  status: "PENDING" | "PAID" | "PROCESSING" | "SHIPPED" | "DELIVERED" | "CANCELLED";
  mercadopagoId?: string;
  customerEmail: string;
  customerPhone?: string;
  deliveryAddress: string;
  createdAt: Date;
  updatedAt: Date;
  items?: OrderItem[];
};

export type OrderItem = {
  id: string;
  orderId: string;
  productId: string;
  quantity: number;
  price: number;
  product?: Product;
};

export type User = {
  id: string;
  email?: string;
  name?: string;
  image?: string;
  isAdmin: boolean;
};
