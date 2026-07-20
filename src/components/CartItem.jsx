import React from 'react';

export function CartItem({ item, onUpdateQuantity }) {
  return (
    <div className="cart-item">
      <div className="cart-item-image">圖片</div>
      <div className="cart-item-details">
        <div className="cart-item-title">{item.product.name}</div>
        <div className="cart-item-price">NT$ {item.product.price}</div>
        <div className="quantity-controls">
          <button
            className="quantity-btn"
            onClick={() => onUpdateQuantity(item.product.id, -1)}
          >
            -
          </button>
          <span className="quantity-display">{item.quantity}</span>
          <button
            className="quantity-btn"
            onClick={() => onUpdateQuantity(item.product.id, 1)}
          >
            +
          </button>
        </div>
      </div>
    </div>
  );
}

export default CartItem;
