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
            return localStorage.getItem(key) || sessionStorage.getItem(key);
        } catch {
            return null;
        }
    },

    set: (key: string, value: string, persistent: boolean = true): void => {
        try {
            if (persistent) {
                localStorage.setItem(key, value);
                sessionStorage.removeItem(key);
            } else {
                sessionStorage.setItem(key, value);
                localStorage.removeItem(key);
            }
        } catch (e) {
            console.error(`Error saving to storage for key ${key}`, e);
        }
    },

    remove: (key: string): void => {
        try {
            localStorage.removeItem(key);
            sessionStorage.removeItem(key);
        } catch (e) {
            console.error(`Error removing from storage for key ${key}`, e);
        }
    },

    // Generic JSON object getter/setter
    getJSON: <T>(key: string, fallback: T): T => {
        try {
            const item = localStorage.getItem(key) || sessionStorage.getItem(key);
            if (!item) return fallback;
            
            // 🛡️ Self-Healing Check: If JSON is corrupted, wipe it rather than crashing
            try {
                return JSON.parse(item);
            } catch (e) {
                console.warn(`🛡️ Storage: Corrupted data found for key "${key}". Purging...`);
                localStorage.removeItem(key);
                sessionStorage.removeItem(key);
                return fallback;
            }
        } catch {
            return fallback;
        }
    },

    setJSON: <T>(key: string, value: T, persistent: boolean = true): void => {
        try {
            const stringValue = JSON.stringify(value);
            if (persistent) {
                localStorage.setItem(key, stringValue);
                sessionStorage.removeItem(key);
            } else {
                sessionStorage.setItem(key, stringValue);
                localStorage.removeItem(key);
            }
        } catch (e) {
            console.error(`Error saving JSON to storage for key ${key}`, e);
        }
    },

    // Token specifics
    getToken: () => storage.get(STORAGE_KEYS.AUTH_TOKEN),
    setToken: (token: string, persistent: boolean = true) => storage.set(STORAGE_KEYS.AUTH_TOKEN, token, persistent),
    removeToken: () => storage.remove(STORAGE_KEYS.AUTH_TOKEN),

    // User specifics
    getUser: <T>() => storage.getJSON<T | null>(STORAGE_KEYS.USER, null),
    setUser: <T>(user: T, persistent: boolean = true) => storage.setJSON(STORAGE_KEYS.USER, user, persistent),
    removeUser: () => storage.remove(STORAGE_KEYS.USER),

    // App settings/state specific
    getTheme: () => storage.get(STORAGE_KEYS.THEME),
    setTheme: (theme: string) => storage.set(STORAGE_KEYS.THEME, theme),
};
