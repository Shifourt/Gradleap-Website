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
  paymentPlan: 'full' | 'installment';
  activeInstallmentCount: number;
  setIsOpen: (open: boolean) => void;
  setPaymentPlan: (plan: 'full' | 'installment') => void;
  setActiveInstallmentCount: (count: number) => void;
  fetchCart: () => Promise<void>;
  addToCart: (productId: any, type: string, fallbackDetails?: any) => Promise<void>;
  removeFromCart: (cartItemId: number | string) => Promise<void>;
  clearCart: () => Promise<void>;
  syncCart: () => Promise<void>;
  getPricing: () => { subtotal: number; fee: number; discount: number; total: number; isInstallment: boolean };
  calculateItemPrice: (item: CartItem) => number;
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
  paymentPlan: (sessionStorage.getItem('selected_payment_plan') as any) || 'full',
  activeInstallmentCount: 1,
  setIsOpen: (open: boolean) => set({ isOpen: open }),
  setPaymentPlan: (plan: 'full' | 'installment') => {
    sessionStorage.setItem('selected_payment_plan', plan);
    set({ paymentPlan: plan });
  },
  setActiveInstallmentCount: (count: number) => set({ activeInstallmentCount: count }),

  fetchCart: async () => {
    if (!storage.getToken()) {
      const guestCart = getGuestCart();
      set({ cart: Array.isArray(guestCart) ? guestCart : [], requiresShipping: (Array.isArray(guestCart) ? guestCart : []).some(i => i.requires_shipping) });
      return;
    }
    
    // Fail-safe timeout: Stop loading after 10 seconds no matter what
    const timeoutId = setTimeout(() => {
      if (get().isLoading) {
        set({ isLoading: false });
        console.warn("⚠️ [useCartStore] FetchCart timed out - forcing loader off.");
      }
    }, 10000);

    set({ isLoading: true });
    try {
      const res = await api.get('/order/cart/', { params: { _t: Date.now() } }) as any;
      const items = Array.isArray(res.items) ? res.items : [];
      set({ cart: items, requiresShipping: !!res.requires_shipping });
    } catch (error) {
      set({ cart: [], requiresShipping: false });
    } finally {
      clearTimeout(timeoutId);
      set({ isLoading: false });
    }
  },

  addToCart: async (productId, type, fallbackDetails = {}) => {
    const item_type = type.toUpperCase() === 'RECORDED' ? 'COURSE' :
      type.toUpperCase() === 'EBOOK' ? 'BOOK' : 
      type.toUpperCase() === 'BUNDLE' ? 'BUNDLE' :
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
      set({ cart: items, requiresShipping, isOpen: true });
    } catch (error: any) {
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
    } catch (error) {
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
    } catch (error) {}
  },

  syncCart: async () => {
    const guestCart = getGuestCart();
    const token = storage.getToken();

    if (!token || !Array.isArray(guestCart) || guestCart.length === 0) {
      if (token) await get().fetchCart();
      return;
    }

    set({ isLoading: true });
    try {
      console.log("🔄 [useCartStore] Syncing Guest Cart to Account...");
      // Use Settled to keep going even if one item fails (e.g. already purchased)
      await Promise.allSettled(
        guestCart.map(item =>
          api.post('/order/cart/', {
            item_type: item.item_type,
            item_id: item.item_id
          })
        )
      );

      storage.remove(STORAGE_KEYS.GUEST_CART);
      await get().fetchCart();
    } catch (error) {
      console.error("❌ [useCartStore] Sync interrupted:", error);
    } finally {
      set({ isLoading: false });
    }
  },

  calculateItemPrice: (item: CartItem) => {
    const { paymentPlan } = get();
    const details = item.item_details || {};
    
    // If it's a batch, we MUST use the parent course's pricing now
    const course = item.item_type === 'BATCH' ? (details.course_details || details) : details;
    
    const basePrice = parseFloat((course.final_price ?? course.discounted_price ?? course.price ?? "0").toString());
    
    const batch = details.batch || (details.batches && details.batches[0]) || {};
    // Installment count and total price now also come from course if it's a batch
    const count = parseInt(course.installment_count || batch.installment_count || get().activeInstallmentCount.toString() || "1");
    const installmentTotal = parseFloat(course.installment_total_price || batch.installment_total_price || basePrice.toString());

    if (paymentPlan === 'installment' && count > 1) {
      return installmentTotal / count;
    }
    
    return basePrice;
  },

  getPricing: () => {
    const { cart, paymentPlan, calculateItemPrice } = get();
    
    // Calculate effective subtotal across all items
    const subtotal = cart.reduce((sum, item) => sum + calculateItemPrice(item), 0);
    
    // Unified Discount Logic
    const promoData = JSON.parse(sessionStorage.getItem('applied_promo') || '{}');
    const discount = promoData?.discountAmount || 0;
    
    return {
      subtotal,
      fee: 0,
      discount,
      total: Math.max(0, subtotal - discount),
      isInstallment: paymentPlan === 'installment'
    };
  },

  getTotal: () => get().getPricing().total
}));