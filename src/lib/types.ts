export interface ProductImage {
  id: string;
  url: string;
  hint: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  details: string;
  material: string;
  images: ProductImage[];
  category: 'Handbags' | 'Purses' | 'Accessories';
}
