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

interface Bundle {
  id: number;
  title: string;
  books: { id: number }[];
  courses: { id: number }[];
  savings: number;
}

interface CartStore {
  cart: CartItem[];
  isOpen: boolean;
  isLoading: boolean;
  requiresShipping: boolean;
  bundleSavings: number;
  appliedBundle: { id: number; title: string; savings: number } | null;
  bundles: Bundle[];
  paymentPlan: 'full' | 'installment';
  activeInstallmentCount: number;
  setIsOpen: (open: boolean) => void;
  setPaymentPlan: (plan: 'full' | 'installment') => void;
  setActiveInstallmentCount: (count: number) => void;
  fetchCart: () => Promise<void>;
  fetchBundles: () => Promise<void>;
  addToCart: (productId: any, type: string, fallbackDetails?: any) => Promise<void>;
  removeFromCart: (cartItemId: number | string) => Promise<void>;
  clearCart: () => Promise<void>;
  syncCart: () => Promise<void>;
  getPricing: () => { subtotal: number; fee: number; discount: number; bundleDiscount: number; total: number; isInstallment: boolean };
  calculateItemPrice: (item: CartItem) => number;
  getTotal: () => number;
}

const getGuestCart = (): CartItem[] => {
  return storage.getJSON<CartItem[]>(STORAGE_KEYS.GUEST_CART, []);
};

export const useCartStore = create<CartStore>((set, get) => ({
  cart: getGuestCart(),
  isOpen: false,
  isLoading: false,
  requiresShipping: getGuestCart().some(i => i.requires_shipping),
  bundleSavings: 0,
  appliedBundle: null,
  bundles: [],
  paymentPlan: (sessionStorage.getItem('selected_payment_plan') as any) || 'full',
  activeInstallmentCount: 1,
  setIsOpen: (open: boolean) => set({ isOpen: open }),
  setPaymentPlan: (plan: 'full' | 'installment') => {
    sessionStorage.setItem('selected_payment_plan', plan);
    set({ paymentPlan: plan });
  },
  setActiveInstallmentCount: (count: number) => set({ activeInstallmentCount: count }),

  fetchBundles: async () => {
    try {
      const res = await api.get('/bundles/') as any;
      const data = res.results || res.data || res;
      set({ bundles: Array.isArray(data) ? data : [] });
    } catch (error) {}
  },

  fetchCart: async () => {
    if (!storage.getToken()) {
      const guestCart = getGuestCart();
      set({ 
        cart: Array.isArray(guestCart) ? guestCart : [], 
        requiresShipping: (Array.isArray(guestCart) ? guestCart : []).some(i => i.requires_shipping),
        bundleSavings: 0,
        appliedBundle: null
      });
      if (get().bundles.length === 0) await get().fetchBundles();
      return;
    }
    
    set({ isLoading: true });
    try {
      const res = await api.get('/order/cart/', { params: { _t: Date.now() } }) as any;
      const items = Array.isArray(res.items) ? res.items : [];
      set({ 
        cart: items, 
        requiresShipping: !!res.requires_shipping,
        bundleSavings: res.bundle_savings || 0,
        appliedBundle: res.applied_bundle || null
      });
    } catch (error) {
      set({ cart: [], requiresShipping: false, bundleSavings: 0, appliedBundle: null });
    } finally {
      set({ isLoading: false });
    }
  },

  addToCart: async (productId, type, fallbackDetails = {}) => {
    const item_type = type.toUpperCase() === 'RECORDED' ? 'COURSE' :
      type.toUpperCase() === 'EBOOK' ? 'BOOK' : 
      type.toUpperCase() === 'BUNDLE' ? 'BUNDLE' :
      type.toUpperCase() === 'BOOK' ? 'BOOK' : 'BATCH';
    const item_id = parseInt(productId, 10);
    const isPhysical = fallbackDetails?.product_type === 'PHYSICAL';
    const currentCart = get().cart;

    if (currentCart.some(i => i.item_id === item_id && i.item_type === item_type)) {
      set({ isOpen: true });
      return;
    }

    if (!storage.getToken()) {
      if (item_type === 'BUNDLE' && fallbackDetails?.items) {
        let updatedCart = [...currentCart];
        fallbackDetails.items.forEach((subItem: any) => {
          const subType = subItem.type || (subItem.book ? 'BOOK' : 'COURSE');
          const subId = subItem.id;
          if (!updatedCart.some(i => i.item_id === subId && i.item_type === subType)) {
            updatedCart.push({
              id: `guest_${Date.now()}_${subId}`,
              item_type: subType,
              item_id: subId,
              item_details: subItem,
              requires_shipping: subItem.product_type === 'PHYSICAL'
            });
          }
        });
        storage.setJSON(STORAGE_KEYS.GUEST_CART, updatedCart);
        set({ cart: updatedCart, requiresShipping: updatedCart.some(i => i.requires_shipping), isOpen: true });
      } else {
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
      }
      return;
    }

    set({ isLoading: true });
    try {
      await api.post('/order/cart/', { item_type, item_id });
      await get().fetchCart();
      set({ isOpen: true });
    } catch (error: any) {
      await get().fetchCart();
      set({ isOpen: true });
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
      await get().fetchCart();
    } catch (error) {
      set({ cart: previousCart, requiresShipping: previousCart.some(i => i.requires_shipping) });
    }
  },

  clearCart: async () => {
    set({ cart: [], requiresShipping: false, bundleSavings: 0, appliedBundle: null });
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
      await Promise.allSettled(
        guestCart.map(item =>
          api.post('/order/cart/', { item_type: item.item_type, item_id: item.item_id })
        )
      );
      storage.remove(STORAGE_KEYS.GUEST_CART);
      await get().fetchCart();
    } catch (error) {} finally {
      set({ isLoading: false });
    }
  },

  calculateItemPrice: (item: CartItem) => {
    const { paymentPlan } = get();
    const details = item.item_details || {};
    const course = item.item_type === 'BATCH' ? (details.course_details || details) : details;
    const basePrice = parseFloat((course.final_price ?? course.discounted_price ?? course.price ?? "0").toString());
    const batch = details.batch || (details.batches && details.batches[0]) || {};
    const count = parseInt(course.installment_count || batch.installment_count || get().activeInstallmentCount.toString() || "1");
    const installmentTotal = parseFloat(course.installment_total_price || batch.installment_total_price || basePrice.toString());
    if (paymentPlan === 'installment' && count > 1) return installmentTotal / count;
    return basePrice;
  },

  getPricing: () => {
    const { cart, paymentPlan, calculateItemPrice, bundles } = get();
    const subtotal = cart.reduce((sum, item) => sum + calculateItemPrice(item), 0);
    const promoData = JSON.parse(sessionStorage.getItem('applied_promo') || '{}');
    const couponDiscount = promoData?.discountAmount || 0;

    let bundleDiscount = 0;
    let appliedBundle = null;

    if (!storage.getToken()) {
      const bookIds = cart.filter(i => i.item_type === 'BOOK').map(i => i.item_id);
      const courseIds = cart.filter(i => i.item_type === 'COURSE').map(i => i.item_id);

      let maxSavings = 0;
      bundles.forEach(bundle => {
        const bundleBookIds = bundle.books.map(b => b.id);
        const bundleCourseIds = bundle.courses.map(c => c.id);
        if (bundleBookIds.every(id => bookIds.includes(id)) && bundleCourseIds.every(id => courseIds.includes(id))) {
          const savings = parseFloat(bundle.savings.toString());
          if (savings > maxSavings) {
            maxSavings = savings;
            appliedBundle = { id: bundle.id, title: bundle.title, savings };
          }
        }
      });
      bundleDiscount = maxSavings;
      if (get().bundleSavings !== bundleDiscount) {
          set({ bundleSavings: bundleDiscount, appliedBundle });
      }
    } else {
      bundleDiscount = get().bundleSavings;
    }
    
    return {
      subtotal,
      fee: 0,
      discount: couponDiscount,
      bundleDiscount: bundleDiscount,
      total: Math.max(0, subtotal - couponDiscount - bundleDiscount),
      isInstallment: paymentPlan === 'installment'
    };
  },

  getTotal: () => get().getPricing().total
}));