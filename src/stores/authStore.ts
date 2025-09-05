import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User, AuthResponse, LoginData, CreateUserData } from '@/types/api';
import { api, handleApiError } from '@/services/api';
import { APP_CONFIG } from '@/utils/constants';

interface AuthState {
  // State
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  
  // Actions
  login: (data: LoginData) => Promise<void>;
  register: (data: CreateUserData) => Promise<void>;
  logout: () => void;
  checkAuth: () => Promise<void>;
  refreshAuth: () => Promise<void>;
  updateProfile: (updates: Partial<User>) => Promise<void>;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      // Initial state
      user: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      // Login action
      login: async (data: LoginData) => {
        set({ isLoading: true, error: null });
        try {
          const response = await api.post<{ data: AuthResponse }>('/auth/login', data);
          const { user, accessToken, refreshToken } = response.data.data;
          
          // Stocker les tokens
          localStorage.setItem(APP_CONFIG.storage.accessToken, accessToken);
          localStorage.setItem(APP_CONFIG.storage.refreshToken, refreshToken);
          
          set({ 
            user, 
            isAuthenticated: true, 
            isLoading: false,
            error: null 
          });
        } catch (error) {
          const errorMessage = handleApiError(error);
          set({ 
            isLoading: false, 
            error: errorMessage,
            isAuthenticated: false,
            user: null 
          });
          throw new Error(errorMessage);
        }
      },

      // Register action
      register: async (data: CreateUserData) => {
        set({ isLoading: true, error: null });
        try {
          const response = await api.post<{ data: AuthResponse }>('/auth/register', data);
          const { user, accessToken, refreshToken } = response.data.data;
          
          // Stocker les tokens
          localStorage.setItem(APP_CONFIG.storage.accessToken, accessToken);
          localStorage.setItem(APP_CONFIG.storage.refreshToken, refreshToken);
          
          set({ 
            user, 
            isAuthenticated: true, 
            isLoading: false,
            error: null 
          });
        } catch (error) {
          const errorMessage = handleApiError(error);
          set({ 
            isLoading: false, 
            error: errorMessage,
            isAuthenticated: false,
            user: null 
          });
          throw new Error(errorMessage);
        }
      },

      // Logout action
      logout: () => {
        localStorage.removeItem(APP_CONFIG.storage.accessToken);
        localStorage.removeItem(APP_CONFIG.storage.refreshToken);
        set({ 
          user: null, 
          isAuthenticated: false, 
          error: null 
        });
      },

      // Check auth (au démarrage de l'app)
      checkAuth: async () => {
        const token = localStorage.getItem(APP_CONFIG.storage.accessToken);
        if (!token) {
          set({ isAuthenticated: false, user: null });
          return;
        }

        set({ isLoading: true });
        try {
          const response = await api.get<{ data: User }>('/auth/me');
          set({ 
            user: response.data.data, 
            isAuthenticated: true, 
            isLoading: false 
          });
        } catch (error) {
          console.error('Auth check failed:', error);
          get().logout();
          set({ isLoading: false });
        }
      },

      // Refresh auth
      refreshAuth: async () => {
        try {
          await get().checkAuth();
        } catch (error) {
          console.error('Refresh auth failed:', error);
          get().logout();
        }
      },

      // Update profile
      updateProfile: async (updates: Partial<User>) => {
        const currentUser = get().user;
        if (!currentUser) return;

        set({ isLoading: true });
        try {
          const response = await api.put<{ data: User }>(`/users/${currentUser.id}`, updates);
          set({ 
            user: response.data.data, 
            isLoading: false 
          });
        } catch (error) {
          set({ isLoading: false });
          throw new Error(handleApiError(error));
        }
      },

      // Clear error
      clearError: () => set({ error: null }),
    }),
    {
      name: 'colabnote-auth',
      partialize: (state) => ({ 
        user: state.user,
        isAuthenticated: state.isAuthenticated 
      }),
    }
  )
);