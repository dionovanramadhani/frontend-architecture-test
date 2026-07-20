import { useState, useEffect, useMemo } from 'react';
import { INITIAL_PRODUCTS } from '../data/products';

export function useProducts() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchKeyword, setSearchKeyword] = useState('');

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setProducts(INITIAL_PRODUCTS);
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter((product) =>
      product.name.toLowerCase().includes(searchKeyword.toLowerCase().trim())
    );
  }, [products, searchKeyword]);

  return {
    products,
    filteredProducts,
    isLoading,
    searchKeyword,
    setSearchKeyword,
  };
}

export default useProducts;
