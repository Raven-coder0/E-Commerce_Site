import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { CartItem, Product, User, Address, Order, FilterState, Toast } from '@/types';

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  toggleCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  getTotalItems: () => number;
  getSubtotal: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,

      addItem: (product, quantity = 1) => {
        const items = get().items;
        const existingItem = items.find(item => item.productId === product.id);

        if (existingItem) {
          set({
            items: items.map(item =>
              item.productId === product.id
                ? { ...item, quantity: item.quantity + quantity }
                : item
            ),
          });
        } else {
          const newItem: CartItem = {
            id: `${product.id}-${Date.now()}`,
            productId: product.id,
            quantity,
            product,
          };
          set({ items: [...items, newItem] });
        }
        get().openCart();
      },

      removeItem: (itemId) => {
        set({ items: get().items.filter(item => item.id !== itemId) });
      },

      updateQuantity: (itemId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(itemId);
          return;
        }
        set({
          items: get().items.map(item =>
            item.id === itemId ? { ...item, quantity } : item
          ),
        });
      },

      clearCart: () => set({ items: [] }),

      toggleCart: () => set({ isOpen: !get().isOpen }),
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),

      getTotalItems: () => get().items.reduce((sum, item) => sum + item.quantity, 0),
      getSubtotal: () => get().items.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    }),
    {
      name: 'cart-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ items: state.items }),
    }
  )
);

interface WishlistState {
  items: string[];
  toggleItem: (productId: string) => void;
  addItem: (productId: string) => void;
  removeItem: (productId: string) => void;
  clearWishlist: () => void;
  isInWishlist: (productId: string) => boolean;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      items: [],

      toggleItem: (productId) => {
        const items = get().items;
        if (items.includes(productId)) {
          set({ items: items.filter(id => id !== productId) });
        } else {
          set({ items: [...items, productId] });
        }
      },

      addItem: (productId) => {
        if (!get().items.includes(productId)) {
          set({ items: [...get().items, productId] });
        }
      },

      removeItem: (productId) => {
        set({ items: get().items.filter(id => id !== productId) });
      },

      clearWishlist: () => set({ items: [] }),

      isInWishlist: (productId) => get().items.includes(productId),
    }),
    {
      name: 'wishlist-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;
  addAddress: (address: Address) => void;
  updateAddress: (address: Address) => void;
  removeAddress: (addressId: string) => void;
  setDefaultAddress: (addressId: string, type: 'shipping' | 'billing') => void;
  addPaymentMethod: (method: PaymentMethod) => void;
  removePaymentMethod: (methodId: string) => void;
}

interface PaymentMethod {
  id: string;
  type: 'card' | 'paypal' | 'apple_pay' | 'google_pay';
  brand?: string;
  last4?: string;
  expiryMonth?: number;
  expiryYear?: number;
  isDefault: boolean;
}

const mockUser: User = {
  id: 'user-1',
  email: 'demo@example.com',
  name: 'Demo User',
  avatar: undefined,
  addresses: [
    {
      id: 'addr-1',
      type: 'shipping',
      firstName: 'John',
      lastName: 'Doe',
      address1: '123 Main Street',
      address2: 'Apt 4B',
      city: 'San Francisco',
      state: 'CA',
      postalCode: '94102',
      country: 'US',
      phone: '+1 (555) 123-4567',
      isDefault: true,
    },
  ],
  paymentMethods: [
    {
      id: 'pm-1',
      type: 'card',
      brand: 'Visa',
      last4: '4242',
      expiryMonth: 12,
      expiryYear: 2027,
      isDefault: true,
    },
  ],
  orders: [],
  wishlist: [],
  createdAt: '2024-01-15T10:00:00Z',
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,

      login: async (email, password) => {
        set({ isLoading: true });
        await new Promise(resolve => setTimeout(resolve, 800));
        if (email === 'demo@example.com' && password === 'demo123') {
          set({ user: mockUser, isAuthenticated: true, isLoading: false });
        } else {
          set({ isLoading: false });
          throw new Error('Invalid credentials');
        }
      },

      register: async (name, email, password) => {
        set({ isLoading: true });
        await new Promise(resolve => setTimeout(resolve, 1000));
        const newUser: User = {
          ...mockUser,
          id: `user-${Date.now()}`,
          email,
          name,
          addresses: [],
          paymentMethods: [],
          orders: [],
          wishlist: [],
          createdAt: new Date().toISOString(),
        };
        set({ user: newUser, isAuthenticated: true, isLoading: false });
      },

      logout: () => set({ user: null, isAuthenticated: false }),

      updateProfile: (data) => {
        const user = get().user;
        if (user) {
          set({ user: { ...user, ...data } });
        }
      },

      addAddress: (address) => {
        const user = get().user;
        if (user) {
          const newAddresses = address.isDefault
            ? user.addresses.map(a => ({ ...a, isDefault: a.type === address.type ? false : a.isDefault }))
            : user.addresses;
          set({ user: { ...user, addresses: [...newAddresses, address] } });
        }
      },

      updateAddress: (address) => {
        const user = get().user;
        if (user) {
          set({
            user: {
              ...user,
              addresses: user.addresses.map(a => a.id === address.id ? address : a),
            },
          });
        }
      },

      removeAddress: (addressId) => {
        const user = get().user;
        if (user) {
          set({
            user: {
              ...user,
              addresses: user.addresses.filter(a => a.id !== addressId),
            },
          });
        }
      },

      setDefaultAddress: (addressId, type) => {
        const user = get().user;
        if (user) {
          set({
            user: {
              ...user,
              addresses: user.addresses.map(a =>
                a.type === type ? { ...a, isDefault: a.id === addressId } : a
              ),
            },
          });
        }
      },

      addPaymentMethod: (method) => {
        const user = get().user;
        if (user) {
          const newMethods = method.isDefault
            ? user.paymentMethods.map(m => ({ ...m, isDefault: false }))
            : user.paymentMethods;
          set({ user: { ...user, paymentMethods: [...newMethods, method] } });
        }
      },

      removePaymentMethod: (methodId) => {
        const user = get().user;
        if (user) {
          set({
            user: {
              ...user,
              paymentMethods: user.paymentMethods.filter(m => m.id !== methodId),
            },
          });
        }
      },
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ user: state.user, isAuthenticated: state.isAuthenticated }),
    }
  )
);

interface FilterStore {
  filters: FilterState;
  setFilters: (filters: Partial<FilterState>) => void;
  resetFilters: () => void;
  setCategory: (category: string) => void;
  toggleCategory: (category: string) => void;
  setPriceRange: (range: [number, number]) => void;
  setRating: (rating: number) => void;
  setSortBy: (sortBy: FilterState['sortBy']) => void;
  toggleTag: (tag: string) => void;
  setInStock: (value: boolean) => void;
  setOnSale: (value: boolean) => void;
}

const defaultFilters: FilterState = {
  categories: [],
  priceRange: [0, 1000],
  rating: 0,
  tags: [],
  inStock: false,
  onSale: false,
  sortBy: 'relevance',
};

export const useFilterStore = create<FilterStore>()(
  persist(
    (set) => ({
      filters: defaultFilters,

      setFilters: (newFilters) =>
        set((state) => ({ filters: { ...state.filters, ...newFilters } })),

      resetFilters: () => set({ filters: defaultFilters }),

      setCategory: (category) =>
        set((state) => ({ filters: { ...state.filters, categories: [category] } })),

      toggleCategory: (category) =>
        set((state) => ({
          filters: {
            ...state.filters,
            categories: state.filters.categories.includes(category)
              ? state.filters.categories.filter(c => c !== category)
              : [...state.filters.categories, category],
          },
        })),

      setPriceRange: (range) =>
        set((state) => ({ filters: { ...state.filters, priceRange: range } })),

      setRating: (rating) =>
        set((state) => ({ filters: { ...state.filters, rating } })),

      setSortBy: (sortBy) =>
        set((state) => ({ filters: { ...state.filters, sortBy } })),

      toggleTag: (tag) =>
        set((state) => ({
          filters: {
            ...state.filters,
            tags: state.filters.tags.includes(tag)
              ? state.filters.tags.filter(t => t !== tag)
              : [...state.filters.tags, tag],
          },
        })),

      setInStock: (value) =>
        set((state) => ({ filters: { ...state.filters, inStock: value } })),

      setOnSale: (value) =>
        set((state) => ({ filters: { ...state.filters, onSale: value } })),
    }),
    {
      name: 'filter-storage',
      storage: createJSONStorage(() => sessionStorage),
    }
  )
);

interface ToastState {
  toasts: Toast[];
  addToast: (toast: Omit<Toast, 'id'>) => void;
  removeToast: (id: string) => void;
  clearToasts: () => void;
}

export const useToastStore = create<ToastState>((set) => ({
  toasts: [],

  addToast: (toast) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    set((state) => ({ toasts: [...state.toasts, { ...toast, id }] }));
    if (toast.duration !== 0) {
      setTimeout(() => {
        set((state) => ({ toasts: state.toasts.filter(t => t.id !== id) }));
      }, toast.duration || 4000);
    }
  },

  removeToast: (id) =>
    set((state) => ({ toasts: state.toasts.filter(t => t.id !== id) })),

  clearToasts: () => set({ toasts: [] }),
}));

interface UIState {
  isMobileMenuOpen: boolean;
  isSearchOpen: boolean;
  isFilterOpen: boolean;
  toggleMobileMenu: () => void;
  closeMobileMenu: () => void;
  toggleSearch: () => void;
  closeSearch: () => void;
  toggleFilter: () => void;
  closeFilter: () => void;
}

export const useUIStore = create<UIState>((set) => ({
  isMobileMenuOpen: false,
  isSearchOpen: false,
  isFilterOpen: false,

  toggleMobileMenu: () => set((state) => ({ isMobileMenuOpen: !state.isMobileMenuOpen })),
  closeMobileMenu: () => set({ isMobileMenuOpen: false }),
  toggleSearch: () => set((state) => ({ isSearchOpen: !state.isSearchOpen })),
  closeSearch: () => set({ isSearchOpen: false }),
  toggleFilter: () => set((state) => ({ isFilterOpen: !state.isFilterOpen })),
  closeFilter: () => set({ isFilterOpen: false }),
}));