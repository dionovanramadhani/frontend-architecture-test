import React from 'react';

export function Header({ cartCount, onToggleCart }) {
  return (
    <div className="header">
      <h1>精品商店</h1>
      <div className="cart-icon" onClick={onToggleCart}>
        🛒 購物車
        <div className="cart-count" id="cartCount">
          {cartCount}
        </div>
      </div>
    </div>
  );
}

export default Header;
