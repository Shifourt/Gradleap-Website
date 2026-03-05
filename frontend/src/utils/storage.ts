export const STORAGE_KEYS = {
    AUTH_TOKEN: 'auth_token',
    USER: 'user',
    THEME: 'theme',
    GUEST_CART: 'guest_cart',
    PENDING_ORDER_ID: 'pending_order_id',
} as const;

export const storage = {
    // Generic string getter/setter
    get: (key: string): string | null => {
        try {
            return localStorage.getItem(key);
        } catch {
            return null;
        }
    },

    set: (key: string, value: string): void => {
        try {
            localStorage.setItem(key, value);
        } catch (e) {
            console.error(`Error saving to localStorage for key ${key}`, e);
        }
    },

    remove: (key: string): void => {
        try {
            localStorage.removeItem(key);
        } catch (e) {
            console.error(`Error removing from localStorage for key ${key}`, e);
        }
    },

    // Generic JSON object getter/setter
    getJSON: <T>(key: string, fallback: T): T => {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : fallback;
        } catch {
            return fallback;
        }
    },

    setJSON: <T>(key: string, value: T): void => {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (e) {
            console.error(`Error saving JSON to localStorage for key ${key}`, e);
        }
    },

    // Token specifics
    getToken: () => storage.get(STORAGE_KEYS.AUTH_TOKEN),
    setToken: (token: string) => storage.set(STORAGE_KEYS.AUTH_TOKEN, token),
    removeToken: () => storage.remove(STORAGE_KEYS.AUTH_TOKEN),

    // User specifics
    getUser: <T>() => storage.getJSON<T | null>(STORAGE_KEYS.USER, null),
    setUser: <T>(user: T) => storage.setJSON(STORAGE_KEYS.USER, user),
    removeUser: () => storage.remove(STORAGE_KEYS.USER),

    // App settings/state specific
    getTheme: () => storage.get(STORAGE_KEYS.THEME),
    setTheme: (theme: string) => storage.set(STORAGE_KEYS.THEME, theme),
};
