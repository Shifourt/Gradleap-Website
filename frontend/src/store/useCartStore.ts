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
  isLoading: boolean;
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
      console.group("🛒 [useCartStore] Fetching Cart");
      const res = await api.get('/order/cart/');
      console.log("Raw Response Data:", res.data);
      
      const extractedCart = ensureArray(res.data);
      console.log("Extracted Cart Array:", extractedCart);

      // Check specifically for BATCH / Live Courses
      extractedCart.forEach(item => {
        if (!item.item_details) {
          console.warn(`⚠️ [useCartStore] Missing 'item_details' for item_type: ${item.item_type} (ID: ${item.item_id})`);
        }
      });
      console.groupEnd();

      set({ cart: extractedCart });
    } catch (error) {
      console.error("❌ [useCartStore] Fetch error:", error);
      set({ cart: [] });
    } finally {
      set({ isLoading: false });
    }
  },

  addToCart: async (productId, type, fallbackDetails = {}) => {
    const item_type = type.toUpperCase() === 'RECORDED' ? 'COURSE' : 
                      type.toUpperCase() === 'EBOOK' ? 'BOOK' : 'BATCH';
    const item_id = parseInt(productId, 10);

    console.log(`➕ [useCartStore] Attempting to add ${item_type} (ID: ${item_id}) to cart`);

    const currentCart = get().cart;
    
    if (currentCart.some(i => i.item_id === item_id && i.item_type === item_type)) {
      set({ isOpen: true });
      return;
    }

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

    set({ isLoading: true });
    try {
      await api.post('/order/cart/', { item_type, item_id });
      const res = await api.get('/order/cart/');
      
      const newCart = ensureArray(res.data);
      console.log(`✅ [useCartStore] Successfully added. New Cart:`, newCart);
      
      set({ cart: newCart, isOpen: true });
    } catch (error: any) {
      console.error(`❌ [useCartStore] Add to cart failed:`, error.response?.data || error);
      if (error.response?.status === 400) {
        const syncRes = await api.get('/order/cart/');
        set({ cart: ensureArray(syncRes.data), isOpen: true });
      }
    } finally {
      set({ isLoading: false });
    }
  },

  removeFromCart: async (cartItemId) => {
    const previousCart = get().cart;
    const newCart = previousCart.filter(i => i.id !== cartItemId);
    
    set({ cart: newCart }); 
    
    if (!localStorage.getItem('auth_token')) {
      localStorage.setItem('guest_cart', JSON.stringify(newCart));
      return;
    }

    try {
      await api.delete(`/order/cart/${cartItemId}/`);
      console.log(`🗑️ [useCartStore] Successfully removed item ID: ${cartItemId}`);
    } catch (error) {
      console.error("❌ [useCartStore] Remove failed, reverting...", error);
      set({ cart: previousCart });
    }
  },

  clearCart: async () => {
    set({ cart: [] }); 
    
    if (!localStorage.getItem('auth_token')) {
      localStorage.removeItem('guest_cart');
      return;
    }
    
    try {
      await api.delete('/order/cart/clear/');
    } catch (error) {
      console.error("❌ [useCartStore] Clear cart failed", error);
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
      console.error("❌ [useCartStore] Sync failed", error);
    } finally {
      set({ isLoading: false });
    }
  },

  getTotal: () => {
    const items = get().cart || [];
    return items.reduce((sum, item) => {
      const details = item.item_details || {};
      const activePrice = details.final_price ?? 
                          details.discounted_price ?? 
                          details.price ?? 
                          "0";
      return sum + parseFloat(activePrice.toString());
    }, 0);
  }
}));