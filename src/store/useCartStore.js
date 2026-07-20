import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useCartStore = create(
  persist(
    (set, get) => ({
      cart: [],
      isCartOpen: false,

      // Modal Dialog States
      confirmRemoveItem: null,
      isCheckoutConfirmOpen: false,
      isCheckingOut: false,

      // Actions
      toggleCart: () => set((state) => ({ isCartOpen: !state.isCartOpen })),
      setIsCartOpen: (isOpen) => set({ isCartOpen: isOpen }),

      addToCart: (product) => {
        if (!product) return;
        set((state) => {
          const existingItem = state.cart.find(
            (item) => item.product.id === product.id
          );
          if (existingItem) {
            return {
              cart: state.cart.map((item) =>
                item.product.id === product.id
                  ? { ...item, quantity: item.quantity + 1 }
                  : item
              ),
            };
          }
          return { cart: [...state.cart, { product, quantity: 1 }] };
        });
      },

      updateQuantity: (productId, change) => {
        const { cart } = get();
        const item = cart.find((i) => i.product.id === productId);
        if (!item) return;

        // If decreasing quantity from 1, show removal confirmation modal
        if (change === -1 && item.quantity === 1) {
          set({ confirmRemoveItem: item.product });
          return;
        }

        set({
          cart: cart
            .map((i) => {
              if (i.product.id === productId) {
                const newQty = i.quantity + change;
                return newQty > 0 ? { ...i, quantity: newQty } : null;
              }
              return i;
            })
            .filter(Boolean),
        });
      },

      setConfirmRemoveItem: (item) => set({ confirmRemoveItem: item }),

      confirmRemove: () => {
        const { confirmRemoveItem, cart } = get();
        if (!confirmRemoveItem) return;
        set({
          cart: cart.filter((item) => item.product.id !== confirmRemoveItem.id),
          confirmRemoveItem: null,
        });
      },

      setIsCheckoutConfirmOpen: (isOpen) =>
        set({ isCheckoutConfirmOpen: isOpen }),

      proceedCheckout: (onSuccessCallback) => {
        set({ isCheckingOut: true });
        setTimeout(() => {
          set({
            cart: [],
            isCheckingOut: false,
            isCheckoutConfirmOpen: false,
            isCartOpen: false,
          });
          if (onSuccessCallback) onSuccessCallback();
        }, 2000);
      },

      clearCart: () => set({ cart: [] }),
    }),
    {
      name: 'shopping_cart_store', // localStorage key
      partialize: (state) => ({ cart: state.cart }), // persist only cart items
    }
  )
);
