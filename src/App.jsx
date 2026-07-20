import React, { useEffect, useCallback } from 'react';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import ProductGrid from './components/ProductGrid';
import CartSidebar from './components/CartSidebar';
import Modal from './components/Modal';
import Toast from './components/Toast';
import { useCart } from './hooks/useCart';
import { useProducts } from './hooks/useProducts';
import { useToast } from './hooks/useToast';

export function App() {
  const {
    cart,
    isCartOpen,
    confirmRemoveItem,
    isCheckoutConfirmOpen,
    isCheckingOut,
    totalCartCount,
    totalPrice,
    toggleCart,
    setIsCartOpen,
    addToCartStore,
    updateQuantity,
    setConfirmRemoveItem,
    confirmRemove,
    setIsCheckoutConfirmOpen,
    proceedCheckout,
  } = useCart();

  const {
    products,
    filteredProducts,
    isLoading,
    searchKeyword,
    setSearchKeyword,
  } = useProducts();

  const { toasts, showToast } = useToast();

  // Outside click to close cart drawer
  useEffect(() => {
    const handleDocumentClick = (e) => {
      if (
        e.target.classList.contains('cart-icon') ||
        e.target.closest('.cart-icon') ||
        e.target.closest('.cart-sidebar') ||
        e.target.closest('.modal-card') ||
        e.target.closest('.modal-overlay')
      ) {
        return;
      }
      setIsCartOpen(false);
    };

    document.addEventListener('click', handleDocumentClick);
    return () => document.removeEventListener('click', handleDocumentClick);
  }, [setIsCartOpen]);

  const handleAddToCart = useCallback(
    (productId) => {
      const product = products.find((p) => p.id === productId);
      if (!product) return;
      addToCartStore(product);
      showToast(`已將「${product.name}」加入購物車！`);
    },
    [products, addToCartStore, showToast]
  );

  const handleCheckoutClick = useCallback(() => {
    if (cart.length === 0) {
      alert('購物車是空的！');
      return;
    }
    setIsCheckoutConfirmOpen(true);
  }, [cart.length, setIsCheckoutConfirmOpen]);

  const handleProceedCheckout = useCallback(() => {
    proceedCheckout(() => {
      alert('結帳成功！感謝您的購買。');
    });
  }, [proceedCheckout]);

  return (
    <>
      {/* Toast Feedback */}
      <Toast toasts={toasts} />

      <div className="container">
        {/* Header Navigation */}
        <Header cartCount={totalCartCount} onToggleCart={toggleCart} />

        {/* Search Input Bar */}
        <SearchBar value={searchKeyword} onChange={setSearchKeyword} />

        {/* Product Grid / Loading / Empty Result */}
        <ProductGrid
          products={filteredProducts}
          isLoading={isLoading}
          searchKeyword={searchKeyword}
          onAddToCart={handleAddToCart}
        />
      </div>

      {/* Cart Sidebar Drawer */}
      <CartSidebar
        isOpen={isCartOpen}
        cart={cart}
        totalPrice={totalPrice}
        onToggleCart={toggleCart}
        onUpdateQuantity={updateQuantity}
        onCheckoutClick={handleCheckoutClick}
      />

      {/* Item Removal Confirmation Modal */}
      <Modal
        isOpen={Boolean(confirmRemoveItem)}
        onClose={() => setConfirmRemoveItem(null)}
        title="確認移除商品"
        actions={
          <>
            <button
              className="modal-btn modal-btn-cancel"
              onClick={() => setConfirmRemoveItem(null)}
            >
              取消
            </button>
            <button
              className="modal-btn modal-btn-danger"
              onClick={confirmRemove}
            >
              確定移除
            </button>
          </>
        }
      >
        確定要從購物車移除「{confirmRemoveItem?.name}」嗎？
      </Modal>

      {/* Checkout Confirmation Modal */}
      <Modal
        isOpen={isCheckoutConfirmOpen}
        onClose={() => !isCheckingOut && setIsCheckoutConfirmOpen(false)}
        title="確認結帳"
        actions={
          <>
            <button
              className="modal-btn modal-btn-cancel"
              onClick={() => setIsCheckoutConfirmOpen(false)}
              disabled={isCheckingOut}
            >
              取消
            </button>
            <button
              className="modal-btn modal-btn-primary"
              onClick={handleProceedCheckout}
              disabled={isCheckingOut}
            >
              {isCheckingOut ? '處理中...' : '確認結帳'}
            </button>
          </>
        }
      >
        確定要進行結帳嗎？請確認您的商品資訊：
        <div className="modal-summary">
          <div className="modal-summary-row">
            <span>商品總數:</span>
            <span>{totalCartCount} 件</span>
          </div>
          <div className="modal-summary-row">
            <span>總計金額:</span>
            <span>NT$ {totalPrice}</span>
          </div>
        </div>
      </Modal>
    </>
  );
}

export default App;
