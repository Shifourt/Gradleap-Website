import { create } from 'zustand';
import api from '@/src/api/axios';
import { storage, STORAGE_KEYS } from '../utils/storage';

interface CartItem {
  id: number | string;
  item_type: string;
  item_id: number;
  item_details: any;
  requires_shipping: boolean;
}

interface CartStore {
  cart: CartItem[];
  isOpen: boolean;
  isLoading: boolean;
  requiresShipping: boolean;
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
  if (data && typeof data === 'object') {
    if (Array.isArray(data.results)) return data.results;
    if (Array.isArray(data.data)) return data.data;
  }
  return [];
};

const getGuestCart = (): CartItem[] => {
  return storage.getJSON<CartItem[]>(STORAGE_KEYS.GUEST_CART, []);
};

export const useCartStore = create<CartStore>((set, get) => ({
  cart: getGuestCart(),
  isOpen: false,
  isLoading: false,
  requiresShipping: getGuestCart().some(i => i.requires_shipping),
  setIsOpen: (open: boolean) => set({ isOpen: open }),

  fetchCart: async () => {
    if (!storage.getToken()) {
      const guestCart = getGuestCart();
      set({ cart: guestCart, requiresShipping: guestCart.some(i => i.requires_shipping) });
      return;
    }
    set({ isLoading: true });
    try {
      console.group("🛒 [useCartStore] Fetching Cart");
      const res = await api.get('/order/cart/', { params: { _t: Date.now() } }) as any;
      console.log("Unpacked Cart Data:", res);

      const items = res.items || [];
      const requiresShipping = !!res.requires_shipping;
      
      console.log("Final Cart Array:", items);
      console.groupEnd();

      set({ cart: items, requiresShipping });
    } catch (error) {
      console.error("❌ [useCartStore] Fetch error:", error);
      set({ cart: [], requiresShipping: false });
    } finally {
      set({ isLoading: false });
    }
  },

  addToCart: async (productId, type, fallbackDetails = {}) => {
    const item_type = type.toUpperCase() === 'RECORDED' ? 'COURSE' :
      type.toUpperCase() === 'EBOOK' ? 'BOOK' : 
      type.toUpperCase() === 'BOOK' ? 'BOOK' : 'BATCH';
    const item_id = parseInt(productId, 10);
    
    // Explicitly check if it's a physical book from fallbackDetails if provided
    const isPhysical = fallbackDetails?.product_type === 'PHYSICAL';

    console.log(`➕ [useCartStore] Attempting to add ${item_type} (ID: ${item_id}) to cart`);

    const currentCart = get().cart;

    if (currentCart.some(i => i.item_id === item_id && i.item_type === item_type)) {
      set({ isOpen: true });
      return;
    }

    if (!storage.getToken()) {
      const newGuestItem: CartItem = {
        id: `guest_${Date.now()}`,
        item_type,
        item_id,
        item_details: fallbackDetails,
        requires_shipping: isPhysical
      };
      const updatedCart = [...currentCart, newGuestItem];
      storage.setJSON(STORAGE_KEYS.GUEST_CART, updatedCart);
      set({ cart: updatedCart, requiresShipping: updatedCart.some(i => i.requires_shipping), isOpen: true });
      return;
    }

    set({ isLoading: true });
    try {
      await api.post('/order/cart/', { item_type, item_id });
      const res = await api.get('/order/cart/') as any;

      const items = res.items || [];
      const requiresShipping = !!res.requires_shipping;
      
      console.log(`✅ [useCartStore] Successfully added. New Cart:`, items);

      set({ cart: items, requiresShipping, isOpen: true });
    } catch (error: any) {
      console.error(`❌ [useCartStore] Add to cart failed:`, error.response?.data || error);
      if (error.response?.status === 400 || error.response?.status === 500) {
        const syncRes = await api.get('/order/cart/', { params: { _t: Date.now() } }) as any;
        set({ cart: syncRes.items || [], requiresShipping: !!syncRes.requires_shipping, isOpen: true });
      }
    } finally {
      set({ isLoading: false });
    }
  },

  removeFromCart: async (cartItemId) => {
    const previousCart = get().cart;
    const newCart = previousCart.filter(i => i.id !== cartItemId);
    const requiresShipping = newCart.some(i => i.requires_shipping);

    set({ cart: newCart, requiresShipping });

    if (!storage.getToken()) {
      storage.setJSON(STORAGE_KEYS.GUEST_CART, newCart);
      return;
    }

    try {
      await api.delete(`/order/cart/${cartItemId}/`);
      console.log(`🗑️ [useCartStore] Successfully removed item ID: ${cartItemId}`);
    } catch (error) {
      console.error("❌ [useCartStore] Remove failed, reverting...", error);
      set({ cart: previousCart, requiresShipping: previousCart.some(i => i.requires_shipping) });
    }
  },

  clearCart: async () => {
    set({ cart: [], requiresShipping: false });

    if (!storage.getToken()) {
      storage.remove(STORAGE_KEYS.GUEST_CART);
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
    const token = storage.getToken();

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

      storage.remove(STORAGE_KEYS.GUEST_CART);
      const res = await api.get('/order/cart/') as any;
      set({ cart: res.items || [], requiresShipping: !!res.requires_shipping });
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