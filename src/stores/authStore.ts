import { create } from 'zustand';
import type { User, AuthResponse, LoginData, CreateUserData, UpdatePasswordData } from '@/types/api';
import type { CredentialResponse } from '@react-oauth/google';
import { APP_CONFIG } from '@/utils/constants';
import { api, handleApiError } from '@/services/api';

interface AuthState {
  // State
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  isAuthLoading: boolean; // Pour le check initial
  error: string | null;
  
  // Actions
  login: (data: LoginData) => Promise<void>;
  register: (data: CreateUserData) => Promise<void>;
  logout: () => void;
  checkAuth: () => Promise<void>;
  refreshAuth: () => Promise<void>;
  updateProfile: (updates: Partial<User>) => Promise<void>;
  uploadAvatar: (avatar: File) => Promise<void>;
  changePassword: (data: UpdatePasswordData) => Promise<void>;
  deleteAccount: () => Promise<void>;
  googleLogin: (credentialResponse: CredentialResponse) => Promise<void>;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>()(
    (set, get) => ({
      // Initial state
      user: null,
      isAuthenticated: false,
      isLoading: false,
      isAuthLoading: true, // Démarrer en mode chargement
      error: null,

      // Login action
      login: async (data: LoginData) => {
        set({ isLoading: true, error: null });
        try {
          const response = await api.post<AuthResponse>('/auth/login', data);
          const { user, token } = response.data.data;
          
          // Stocker les tokens
          localStorage.setItem(APP_CONFIG.storage.accessToken, token);
          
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
          const response = await api.post<AuthResponse>('/auth/register', data);
          const { user, token } = response.data.data;
          
          // Stocker les tokens
          localStorage.setItem(APP_CONFIG.storage.accessToken, token);
          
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

      // Google Login action
      googleLogin: async (credentialResponse: CredentialResponse) => {
        set({ isLoading: true, error: null });
        try {
          if (!credentialResponse.credential) {
            throw new Error('Google ID token not found.');
          }
          const response = await api.post<AuthResponse>('/auth/google-login', {
            id_token: credentialResponse.credential,
          });
          const { user, token } = response.data.data;

          localStorage.setItem(APP_CONFIG.storage.accessToken, token);

          set({
            user,
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });
        } catch (error) {
          const errorMessage = handleApiError(error);
          set({
            isLoading: false,
            error: errorMessage,
            isAuthenticated: false,
            user: null,
          });
          throw new Error(errorMessage);
        }
      },

      // Logout action
      logout: () => {
        localStorage.removeItem(APP_CONFIG.storage.accessToken);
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
          set({ isAuthenticated: false, user: null, isAuthLoading: false });
          return;
        }

        set({ isLoading: true });
        try {
          const response = await api.get<{ data: User }>('/auth/me');
          set({ 
            user: response.data.data, 
            isAuthenticated: true, 
            isLoading: false, 
            isAuthLoading: false 
          });
        } catch (error) {
          console.error('Auth check failed:', error);
          get().logout();
          set({ isLoading: false, isAuthLoading: false });
        }
      },

      // Refresh auth
      refreshAuth: async () => {
        set({ isLoading: true });
        try {
          const response = await api.post<{ token: string }>('/auth/refresh');
          const { token } = response.data;
          localStorage.setItem(APP_CONFIG.storage.accessToken, token);
          // Après avoir rafraîchi le token, on récupère les infos utilisateur
          await get().checkAuth(); 
        } catch (error) {
          console.error('Refresh auth failed:', error);
          get().logout();
        } finally {
          set({ isLoading: false, isAuthLoading: false }); // S'assurer que isAuthLoading est false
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

      // Upload avatar
      uploadAvatar: async (avatar: File) => {
        const currentUser = get().user;
        if (!currentUser) return;

        set({ isLoading: true });
        try {
          const formData = new FormData();
          formData.append('avatar', avatar);

          const response = await api.post<{ data: User }>(`/users/${currentUser.id}/avatar`, formData, {
            headers: {
              'Content-Type': 'multipart/form-data',
            },
          });

          set({ 
            user: response.data.data, 
            isLoading: false 
          });
        } catch (error) {
          set({ isLoading: false });
          throw new Error(handleApiError(error));
        }
      },

      // Change password
      changePassword: async (data: UpdatePasswordData) => {
        set({ isLoading: true });
        try {
          await api.post('/auth/change-password', data);
          set({ isLoading: false });
        } catch (error) {
          set({ isLoading: false });
          throw new Error(handleApiError(error));
        }
      },

      // Delete account
      deleteAccount: async () => {
        const currentUser = get().user;
        if (!currentUser) return;

        set({ isLoading: true });
        try {
          await api.delete(`/users/${currentUser.id}`);
          get().logout();
        } catch (error) {
          set({ isLoading: false });
          throw new Error(handleApiError(error));
        }
      },

      // Clear error
      clearError: () => set({ error: null }),
    })
);