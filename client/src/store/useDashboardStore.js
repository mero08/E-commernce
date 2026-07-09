import { create } from 'zustand';
import { api } from '../api/client.js';

const THEME_KEY = 'ecommerce-dashboard-theme';

function readInitialTheme() {
  if (typeof window === 'undefined') return false;
  const stored = localStorage.getItem(THEME_KEY);
  if (stored !== null) return stored === 'dark';
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

function applyTheme(isDark) {
  document.documentElement.classList.toggle('dark', isDark);
}

const initialDark = readInitialTheme();
applyTheme(initialDark);

const emptyErrors = { overview: null, products: null, orders: null, customers: null };
const emptyLoading = { overview: false, products: false, orders: false, customers: false };

export const useDashboardStore = create((set, get) => ({
  isDarkMode: initialDark,
  loading: { ...emptyLoading },
  error: { ...emptyErrors },
  overview: null,
  products: [],
  orders: [],
  customers: [],

  toggleTheme: () => {
    const next = !get().isDarkMode;
    applyTheme(next);
    localStorage.setItem(THEME_KEY, next ? 'dark' : 'light');
    set({ isDarkMode: next });
  },

  clearError: (domain) => set((state) => ({
    error: { ...state.error, [domain]: null },
  })),

  fetchOverview: async () => {
    set((state) => ({ loading: { ...state.loading, overview: true }, error: { ...state.error, overview: null } }));
    try {
      const overview = await api.getOverview();
      set((state) => ({ overview, loading: { ...state.loading, overview: false } }));
    } catch (error) {
      set((state) => ({
        loading: { ...state.loading, overview: false },
        error: { ...state.error, overview: error.message },
      }));
    }
  },

  fetchProducts: async (filters = {}) => {
    set((state) => ({ loading: { ...state.loading, products: true }, error: { ...state.error, products: null } }));
    try {
      const products = await api.getProducts(filters);
      set((state) => ({ products, loading: { ...state.loading, products: false } }));
    } catch (error) {
      set((state) => ({
        loading: { ...state.loading, products: false },
        error: { ...state.error, products: error.message },
      }));
    }
  },

  createProduct: async (payload) => {
    await api.createProduct(payload);
    await get().fetchProducts();
  },

  updateProduct: async (id, payload) => {
    await api.updateProduct(id, payload);
    await get().fetchProducts();
  },

  deleteProduct: async (id) => {
    await api.deleteProduct(id);
    await get().fetchProducts();
  },

  fetchOrders: async () => {
    set((state) => ({ loading: { ...state.loading, orders: true }, error: { ...state.error, orders: null } }));
    try {
      const orders = await api.getOrders();
      set((state) => ({ orders, loading: { ...state.loading, orders: false } }));
    } catch (error) {
      set((state) => ({
        loading: { ...state.loading, orders: false },
        error: { ...state.error, orders: error.message },
      }));
    }
  },

  fetchCustomers: async () => {
    set((state) => ({ loading: { ...state.loading, customers: true }, error: { ...state.error, customers: null } }));
    try {
      const customers = await api.getCustomers();
      set((state) => ({ customers, loading: { ...state.loading, customers: false } }));
    } catch (error) {
      set((state) => ({
        loading: { ...state.loading, customers: false },
        error: { ...state.error, customers: error.message },
      }));
    }
  },
}));
