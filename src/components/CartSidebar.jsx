import React from 'react';
import { CartItem } from './CartItem';

export function CartSidebar({
  isOpen,
  cart,
  totalPrice,
  onToggleCart,
  onUpdateQuantity,
  onCheckoutClick,
}) {
  return (
    <div className={`cart-sidebar ${isOpen ? 'open' : ''}`} id="cartSidebar">
      <div className="cart-header">
        <h2>購物車</h2>
        <button className="close-cart" onClick={onToggleCart}>
          ×
        </button>
      </div>
      <div id="cartItems">
        {cart.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#999', marginTop: '50px' }}>
            購物車是空的
          </p>
        ) : (
          cart.map((item) => (
            <CartItem
              key={item.product.id}
              item={item}
              onUpdateQuantity={onUpdateQuantity}
            />
          ))
        )}
      </div>
      <div className="cart-total">
        <div className="total-price">
          總計: NT$ <span id="totalPrice">{totalPrice}</span>
        </div>
        <button className="checkout-btn" onClick={onCheckoutClick}>
          結帳
        </button>
      </div>
    </div>
  );
}

export default CartSidebar;
