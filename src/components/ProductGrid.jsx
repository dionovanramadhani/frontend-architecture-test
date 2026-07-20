import React from 'react';
import { ProductCard } from './ProductCard';

export function ProductGrid({ products, isLoading, searchKeyword, onAddToCart }) {
  if (isLoading) {
    return <div className="loading" id="loading">載入中...</div>;
  }

  if (products.length === 0) {
    return (
      <p style={{ textAlign: 'center', color: '#999', padding: '40px 0' }}>
        {searchKeyword ? `找不到符合「${searchKeyword}」的商品` : '尚無商品資訊'}
      </p>
    );
  }

  return (
    <div className="products-grid" id="productsGrid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
        />
      ))}
    </div>
  );
}

export default ProductGrid;
