import axios from "axios";
import { APP_CONFIG } from "@/utils/constants";
import { useAuthStore } from "@/stores/authStore";

const api = axios.create({
  baseURL: "http://localhost:3000/api",
  timeout: 10000,
});

// Intercepteur pour les requêtes (ex: ajouter token)
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem(APP_CONFIG.storage.accessToken);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Intercepteur pour les réponses (ex: gestion des erreurs globales)
api.interceptors.response.use(
  (response) => response.data, // retour direct des données
  (error) => {
    if (error.response?.status === 401) {
      console.error("Non autorisé, déconnexion...");
      useAuthStore.getState().logout();
    }
    return Promise.reject(error);
  }
);

export default api;
