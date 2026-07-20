import React from 'react';
import { ShoppingBag, ShoppingCart, Sparkles } from 'lucide-react';

export function Navbar({ cartCount, onOpenCart }) {
  return (
    <header className="navbar">
      <div className="navbar-container">
        <div className="brand-logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="brand-icon">
            <ShoppingBag size={22} />
          </div>
          <div>
            <span className="brand-title-gradient">精品商店</span>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', fontWeight: 500, marginTop: '-4px' }}>
              Premium Tech Store
            </span>
          </div>
        </div>

        <button className="cart-trigger-btn" onClick={onOpenCart} aria-label="查看購物車">
          <ShoppingCart size={19} />
          <span>購物車</span>
          {cartCount > 0 && (
            <span className="cart-badge">{cartCount}</span>
          )}
        </button>
      </div>
    </header>
  );
}
