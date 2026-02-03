import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type ProductType = 'ebook' | 'recorded' | 'live';

interface CartItem {
  id: number;
  title: string;
  price: string;
  discounted_price: string;
  thumbnail: string;
  product_type: ProductType;
  quantity: number;
  slug: string;
}

interface CartStore {
  isOpen: boolean;
  cart: CartItem[];
  setIsOpen: (open: boolean) => void;
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: number, type: ProductType) => void;
  clearCart: () => void;
  getTotal: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      isOpen: false,
      cart: [],
      setIsOpen: (open) => set({ isOpen: open }),
      
      addToCart: (item) => {
        const currentCart = get().cart;
        const exists = currentCart.find(i => i.id === item.id && i.product_type === item.product_type);
        
        if (!exists) {
          set({ cart: [...currentCart, item], isOpen: true });
        } else {
          // Items like E-books/Courses usually don't need quantity > 1
          set({ isOpen: true }); 
        }
      },

      removeFromCart: (id, type) => set((state) => ({
        cart: state.cart.filter(i => !(i.id === id && i.product_type === type))
      })),

      clearCart: () => set({ cart: [] }),

      getTotal: () => {
        return get().cart.reduce((sum, item) => sum + parseFloat(item.discounted_price), 0);
      }
    }),
    { name: 'user-cart-storage' } // Persists cart in LocalStorage
  )
);