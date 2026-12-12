
export type ProductStatus =
  | "Available"
  | "Sold"
  | "Pending"
  | "Inactive";

export interface Product {
  id: string | number;
  farmerId?: string;
  name: string;
  category: string;
  quantity: number;
  unit: string;
  price: number;
  image: string;
  status: ProductStatus;
  description?: string;
  location?: string;
  createdAt?: string;
  updatedAt?: string;
}
