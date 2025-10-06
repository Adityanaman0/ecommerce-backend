import { create } from 'zustand';

export const useAuthStore = create((set) => ({
  user: null,
  token: null,
  isAuthenticated: false,
  login: (user, token) => {
    localStorage.setItem('auth-storage', JSON.stringify({ state: { user, token, isAuthenticated: true } }));
    set({ user, token, isAuthenticated: true });
  },
  logout: () => {
    localStorage.removeItem('auth-storage');
    set({ user: null, token: null, isAuthenticated: false });
  },
  updateUser: (user) => set({ user }),
  initAuth: () => {
    const stored = localStorage.getItem('auth-storage');
    if (stored) {
      const { state } = JSON.parse(stored);
      set(state);
    }
  },
}));

export const useCartStore = create((set, get) => ({
  items: [],
  addToCart: (product) => {
    const items = get().items;
    const existingItem = items.find((item) => item._id === product._id);
    
    let newItems;
    if (existingItem) {
      newItems = items.map((item) =>
        item._id === product._id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    } else {
      newItems = [...items, { ...product, quantity: 1 }];
    }
    
    localStorage.setItem('cart-storage', JSON.stringify({ state: { items: newItems } }));
    set({ items: newItems });
  },
  removeFromCart: (productId) => {
    const newItems = get().items.filter((item) => item._id !== productId);
    localStorage.setItem('cart-storage', JSON.stringify({ state: { items: newItems } }));
    set({ items: newItems });
  },
  updateQuantity: (productId, quantity) => {
    if (quantity <= 0) {
      get().removeFromCart(productId);
    } else {
      const newItems = get().items.map((item) =>
        item._id === productId ? { ...item, quantity } : item
      );
      localStorage.setItem('cart-storage', JSON.stringify({ state: { items: newItems } }));
      set({ items: newItems });
    }
  },
  clearCart: () => {
    localStorage.setItem('cart-storage', JSON.stringify({ state: { items: [] } }));
    set({ items: [] });
  },
  getTotal: () => {
    return get().items.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
  },
  getItemCount: () => {
    return get().items.reduce((count, item) => count + item.quantity, 0);
  },
  initCart: () => {
    const stored = localStorage.getItem('cart-storage');
    if (stored) {
      const { state } = JSON.parse(stored);
      set(state);
    }
  },
}));
