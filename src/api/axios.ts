// api/axios.ts
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000/api",
  timeout: 10000,
});

// Intercepteur pour les requêtes (ex: ajouter token)
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token"); // ou autre storage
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
      // Par exemple : déconnexion ou refresh token
      console.error("Non autorisé, redirection vers login");
    }
    return Promise.reject(error);
  }
);

export default api;
