import { create } from 'zustand';
import api from '@/src/api/axios';

interface CartItem {
  id: number;
  item_type: string;
  item_id: number;
  item_details: {
    title: string;
    price: string;
    discounted_price: string;
    thumbnail: string;
  };
}

interface CartStore {
  cart: CartItem[];
  isOpen: boolean;                                     // <-- Added state type
  setIsOpen: (open: boolean) => void;                  // <-- Added setter type
  fetchCart: () => Promise<void>;
  addToCart: (productId: any, type: string) => Promise<void>;
  removeFromCart: (cartItemId: number) => Promise<void>;
  clearCart: () => Promise<void>;
  getTotal: () => number;
}

const ensureArray = (data: any) => {
  if (Array.isArray(data)) return data;
  if (data && Array.isArray(data.results)) return data.results;
  return [];
};

export const useCartStore = create<CartStore>((set, get) => ({
  cart: [],
  isOpen: false,                                       // <-- Added initial state
  setIsOpen: (open: boolean) => set({ isOpen: open }), // <-- Added actual function

  fetchCart: async () => {
    try {
      const res = await api.get('/order/cart/');
      set({ cart: ensureArray(res.data) });
    } catch (error) {
      set({ cart: [] });
    }
  },

  addToCart: async (productId, type) => {
    const item_type = type.toUpperCase() === 'RECORDED' ? 'COURSE' : 
                      type.toUpperCase() === 'EBOOK' ? 'BOOK' : 'BATCH';
    
    const item_id = parseInt(productId, 10);

    // Prevent duplicates if frontend already knows about it
    const currentCart = get().cart;
    const exists = currentCart.some(i => i.item_id === item_id && i.item_type === item_type);
    if (exists) {
      console.warn("Item already in cart (Frontend check)");
      return;
    }

    try {
      const payload = { item_type, item_id };
      await api.post('/order/cart/', payload);
      
      // Success! Fetch the new cart.
      const res = await api.get('/order/cart/');
      set({ cart: ensureArray(res.data) });
      
    } catch (error: any) {
      // THE FIX: If the backend says "Already in cart", force a sync anyway!
      if (error.response?.status === 400) {
        console.warn("Backend says item is already in cart. Syncing state...");
        try {
          const syncRes = await api.get('/order/cart/');
          set({ cart: ensureArray(syncRes.data) });
        } catch (syncError) {
          console.error("Failed to sync cart", syncError);
        }
      } else {
        console.error("Backend Error Detail:", error.response?.data);
        throw error;
      }
    }
  },

  removeFromCart: async (cartItemId) => {
    try {
      await api.delete(`/order/cart/${cartItemId}/`);
      const res = await api.get('/order/cart/');
      set({ cart: ensureArray(res.data) });
    } catch (error) {
      console.error("Remove failed", error);
    }
  },

  clearCart: async () => {
    try {
      await api.delete('/order/cart/clear/');
      set({ cart: [] });
    } catch (error) {
      console.error("Clear cart failed", error);
    }
  },

  getTotal: () => {
    const items = get().cart || [];
    return items.reduce((sum, item) => {
      const discounted = item.item_details?.discounted_price;
      const regular = item.item_details?.price;
      const activePrice = (discounted !== null && discounted !== undefined && discounted !== "") 
        ? discounted 
        : regular;
      return sum + parseFloat(activePrice || "0");
    }, 0);
  }
}));