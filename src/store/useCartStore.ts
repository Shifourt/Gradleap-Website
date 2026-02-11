import { create } from 'zustand';
import api from '@/src/api/axios';

interface CartItem {
  id: number | string; // Guest cart uses string IDs
  item_type: string;
  item_id: number;
  item_details: any;
}

interface CartStore {
  cart: CartItem[];
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  fetchCart: () => Promise<void>;
  addToCart: (productId: any, type: string, fallbackDetails?: any) => Promise<void>;
  removeFromCart: (cartItemId: number | string) => Promise<void>;
  clearCart: () => Promise<void>;
  syncCart: () => Promise<void>; // ✅ NEW: Syncs guest cart to server
  getTotal: () => number;
}

const ensureArray = (data: any) => {
  if (Array.isArray(data)) return data;
  if (data && Array.isArray(data.results)) return data.results;
  return [];
};

// Helper to manage guest cart
const getGuestCart = (): CartItem[] => {
  try { return JSON.parse(localStorage.getItem('guest_cart') || '[]'); } 
  catch { return []; }
};

export const useCartStore = create<CartStore>((set, get) => ({
  cart: getGuestCart(), // Initialize with guest cart immediately
  isOpen: false,
  setIsOpen: (open: boolean) => set({ isOpen: open }),

  fetchCart: async () => {
    // If logged out, just use the local guest cart
    if (!localStorage.getItem('auth_token')) {
      set({ cart: getGuestCart() });
      return;
    }
    try {
      const res = await api.get('/order/cart/');
      set({ cart: ensureArray(res.data) });
    } catch (error) {
      set({ cart: [] });
    }
  },

  // ✅ UPDATED: Takes fallback details so guest carts have images/titles
  addToCart: async (productId, type, fallbackDetails = {}) => {
    const item_type = type.toUpperCase() === 'RECORDED' ? 'COURSE' : 
                      type.toUpperCase() === 'EBOOK' ? 'BOOK' : 'BATCH';
    const item_id = parseInt(productId, 10);

    const currentCart = get().cart;
    if (currentCart.some(i => i.item_id === item_id && i.item_type === item_type)) {
      console.warn("Item already in cart");
      return;
    }

    // 🔴 GUEST MODE
    if (!localStorage.getItem('auth_token')) {
      const newGuestItem = {
        id: `guest_${Date.now()}`,
        item_type,
        item_id,
        item_details: fallbackDetails
      };
      const updatedCart = [...currentCart, newGuestItem];
      localStorage.setItem('guest_cart', JSON.stringify(updatedCart));
      set({ cart: updatedCart });
      return;
    }

    // 🟢 AUTHENTICATED MODE
    try {
      await api.post('/order/cart/', { item_type, item_id });
      const res = await api.get('/order/cart/');
      set({ cart: ensureArray(res.data) });
    } catch (error: any) {
      if (error.response?.status === 400) {
        const syncRes = await api.get('/order/cart/');
        set({ cart: ensureArray(syncRes.data) });
      } else {
        throw error;
      }
    }
  },

  removeFromCart: async (cartItemId) => {
    // 🔴 GUEST MODE
    if (!localStorage.getItem('auth_token')) {
      const updatedCart = get().cart.filter(i => i.id !== cartItemId);
      localStorage.setItem('guest_cart', JSON.stringify(updatedCart));
      set({ cart: updatedCart });
      return;
    }

    // 🟢 AUTHENTICATED MODE
    try {
      await api.delete(`/order/cart/${cartItemId}/`);
      const res = await api.get('/order/cart/');
      set({ cart: ensureArray(res.data) });
    } catch (error) {
      console.error("Remove failed", error);
    }
  },

  clearCart: async () => {
    if (!localStorage.getItem('auth_token')) {
      localStorage.removeItem('guest_cart');
      set({ cart: [] });
      return;
    }
    try {
      await api.delete('/order/cart/clear/');
      set({ cart: [] });
    } catch (error) {
      console.error("Clear cart failed", error);
    }
  },

  // ✅ NEW: Pushes guest items to the backend upon login
  syncCart: async () => {
    const guestCart = getGuestCart();
    if (guestCart.length === 0) {
      get().fetchCart(); // Just fetch if empty
      return;
    }

    // Loop through guest items and push to backend
    for (const item of guestCart) {
      try {
        await api.post('/order/cart/', { item_type: item.item_type, item_id: item.item_id });
      } catch (e) {
        // Ignore 400s (already exists on server cart)
      }
    }
    
    // Wipe local cart and fetch the newly merged server cart
    localStorage.removeItem('guest_cart');
    try {
      const res = await api.get('/order/cart/');
      set({ cart: ensureArray(res.data) });
    } catch (error) {}
  },

  getTotal: () => {
    const items = get().cart || [];
    return items.reduce((sum, item) => {
      const details = item.item_details || {};
      const activePrice = details.final_price || details.discounted_price || details.price || "0";
      return sum + parseFloat(activePrice || "0");
    }, 0);
  }
}));