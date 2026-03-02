import { useState, useEffect } from 'react';
import { Product, allProducts as defaultProducts } from '@/app/data/products';

export function useProducts() {
  const [products, setProducts] = useState<Product[]>(defaultProducts);

  useEffect(() => {
    const savedProducts = localStorage.getItem('products');
    if (savedProducts) {
      try {
        const parsedProducts = JSON.parse(savedProducts);
        setProducts(parsedProducts);
      } catch (error) {
        console.error('Error parsing products from localStorage:', error);
        setProducts(defaultProducts);
      }
    }
  }, []);

  const gemsProducts = products.filter((p) => p.type === 'gem');
  const jewelryProducts = products.filter((p) => p.type === 'jewelry');

  return {
    allProducts: products,
    gemsProducts,
    jewelryProducts,
  };
}
