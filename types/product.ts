export type ProductCategory = 'camisa' | 'bermuda' | 'calca' | 'kit' | 'acessorio';

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: ProductCategory;
  image: string;
  description: string;
  sizes: string[];
  featured?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  size: string;
}
