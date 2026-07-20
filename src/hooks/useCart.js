import { useMemo } from 'react';
import { useCartStore } from '../store/useCartStore';

export function useCart() {
  const cart = useCartStore((state) => state.cart);
  const isCartOpen = useCartStore((state) => state.isCartOpen);
  const confirmRemoveItem = useCartStore((state) => state.confirmRemoveItem);
  const isCheckoutConfirmOpen = useCartStore(
    (state) => state.isCheckoutConfirmOpen
  );
  const isCheckingOut = useCartStore((state) => state.isCheckingOut);

  const toggleCart = useCartStore((state) => state.toggleCart);
  const setIsCartOpen = useCartStore((state) => state.setIsCartOpen);
  const addToCartStore = useCartStore((state) => state.addToCart);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const setConfirmRemoveItem = useCartStore(
    (state) => state.setConfirmRemoveItem
  );
  const confirmRemove = useCartStore((state) => state.confirmRemove);
  const setIsCheckoutConfirmOpen = useCartStore(
    (state) => state.setIsCheckoutConfirmOpen
  );
  const proceedCheckout = useCartStore((state) => state.proceedCheckout);

  const totalCartCount = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
  }, [cart]);

  const totalPrice = useMemo(() => {
    return cart.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0
    );
  }, [cart]);

  return {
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
  };
}

export default useCart;
