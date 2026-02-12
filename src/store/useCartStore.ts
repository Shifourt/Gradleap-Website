import { create } from 'zustand';
import api from '@/src/api/axios';

interface CartItem {
  id: number | string;
  item_type: string;
  item_id: number;
  item_details: any;
}

interface CartStore {
  cart: CartItem[];
  isOpen: boolean;
  isLoading: boolean; // ✅ NEW: To show spinners during sync
  setIsOpen: (open: boolean) => void;
  fetchCart: () => Promise<void>;
  addToCart: (productId: any, type: string, fallbackDetails?: any) => Promise<void>;
  removeFromCart: (cartItemId: number | string) => Promise<void>;
  clearCart: () => Promise<void>;
  syncCart: () => Promise<void>;
  getTotal: () => number;
}

const ensureArray = (data: any) => {
  if (Array.isArray(data)) return data;
  if (data && Array.isArray(data.results)) return data.results;
  return [];
};

const getGuestCart = (): CartItem[] => {
  try { return JSON.parse(localStorage.getItem('guest_cart') || '[]'); } 
  catch { return []; }
};

export const useCartStore = create<CartStore>((set, get) => ({
  cart: getGuestCart(),
  isOpen: false,
  isLoading: false,
  setIsOpen: (open: boolean) => set({ isOpen: open }),

  fetchCart: async () => {
    if (!localStorage.getItem('auth_token')) {
      set({ cart: getGuestCart() });
      return;
    }
    set({ isLoading: true });
    try {
      const res = await api.get('/order/cart/');
      set({ cart: ensureArray(res.data) });
    } catch (error) {
      set({ cart: [] });
    } finally {
      set({ isLoading: false });
    }
  },

  addToCart: async (productId, type, fallbackDetails = {}) => {
    // Normalize types to match backend expectations
    const item_type = type.toUpperCase() === 'RECORDED' ? 'COURSE' : 
                      type.toUpperCase() === 'EBOOK' ? 'BOOK' : 'BATCH';
    const item_id = parseInt(productId, 10);

    const currentCart = get().cart;
    
    // Prevent duplicates locally first
    if (currentCart.some(i => i.item_id === item_id && i.item_type === item_type)) {
      set({ isOpen: true }); // Open cart if they try to add duplicate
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
      set({ cart: updatedCart, isOpen: true });
      return;
    }

    // 🟢 AUTHENTICATED MODE
    // Optimistically add to UI (optional) or just wait for server
    set({ isLoading: true });
    try {
      await api.post('/order/cart/', { item_type, item_id });
      const res = await api.get('/order/cart/');
      set({ cart: ensureArray(res.data), isOpen: true });
    } catch (error: any) {
      if (error.response?.status === 400) {
        // Even if duplicate on server, refresh to be sure
        const syncRes = await api.get('/order/cart/');
        set({ cart: ensureArray(syncRes.data), isOpen: true });
      }
    } finally {
      set({ isLoading: false });
    }
  },

  removeFromCart: async (cartItemId) => {
    // ⚡ OPTIMISTIC UPDATE: Remove instantly from UI
    const previousCart = get().cart;
    const newCart = previousCart.filter(i => i.id !== cartItemId);
    
    set({ cart: newCart }); // Update UI immediately
    
    // Update Local Storage if Guest
    if (!localStorage.getItem('auth_token')) {
      localStorage.setItem('guest_cart', JSON.stringify(newCart));
      return;
    }

    // If Authenticated, send request in background
    try {
      await api.delete(`/order/cart/${cartItemId}/`);
      // No need to fetch again if delete succeeded, we already updated the UI!
    } catch (error) {
      // Revert if failed
      console.error("Remove failed, reverting...", error);
      set({ cart: previousCart });
    }
  },

  clearCart: async () => {
    set({ cart: [] }); // Clear UI immediately
    
    if (!localStorage.getItem('auth_token')) {
      localStorage.removeItem('guest_cart');
      return;
    }
    
    try {
      await api.delete('/order/cart/clear/');
    } catch (error) {
      console.error("Clear cart failed", error);
    }
  },

  syncCart: async () => {
    const guestCart = getGuestCart();
    const token = localStorage.getItem('auth_token');

    if (!token || guestCart.length === 0) {
      if (token) get().fetchCart();
      return;
    }

    set({ isLoading: true });

    // ⚡ FAST SYNC: Send all items in parallel
    try {
      await Promise.allSettled(
        guestCart.map(item => 
          api.post('/order/cart/', { 
            item_type: item.item_type, 
            item_id: item.item_id 
          })
        )
      );
      
      localStorage.removeItem('guest_cart');
      const res = await api.get('/order/cart/');
      set({ cart: ensureArray(res.data) });
    } catch (error) {
      console.error("Sync failed", error);
    } finally {
      set({ isLoading: false });
    }
  },

  getTotal: () => {
    const items = get().cart || [];
    return items.reduce((sum, item) => {
      const details = item.item_details || {};
      
      // ✅ LOGIC FIX: Use '??' so that a price of 0 (Free) is respected!
      const activePrice = details.final_price ?? 
                          details.discounted_price ?? 
                          details.price ?? 
                          "0";
                          
      return sum + parseFloat(activePrice.toString());
    }, 0);
  }
}));