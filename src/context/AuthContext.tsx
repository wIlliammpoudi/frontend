
import React, { createContext, useState, useContext, useEffect, type ReactNode } from 'react';
import { jwtDecode } from 'jwt-decode'; // Cette librairie décode le token pour lire son contenu
import { APP_CONFIG } from '@/utils/constants';

// Interface pour les données de l'utilisateur extraites du JWT
interface User {
  id: string;
  username: string;
  email: string;
}

// Interface pour la valeur du contexte d'authentification
interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (token: string) => void;
  logout: () => void;
}

// 1. Création du Contexte
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Props pour le fournisseur
interface AuthProviderProps {
  children: ReactNode;
}

// 2. Création du Fournisseur (Provider)
export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true); // Pour gérer l'état de chargement initial

  // Effet pour vérifier le token au chargement de l'application
  useEffect(() => {
    try {
      const token = localStorage.getItem('authToken');
      if (token) {
        const decodedToken = jwtDecode<User>(token);
        // Optionnel : vérifier si le token n'a pas expiré
        // if (decodedToken.exp * 1000 < Date.now()) {
        //   logout();
        // } else {
        setUser({ id: decodedToken.id, username: decodedToken.username, email: decodedToken.email });
        // }
      }
    } catch (error) {
      console.error("Failed to decode token:", error);
      // Si le token est invalide, on le supprime
      localStorage.removeItem('authToken');
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Fonction de connexion
  const login = (token: string) => {
    try {
      const decodedToken = jwtDecode<User>(token);
      localStorage.setItem(APP_CONFIG.storage.accessToken, token);
      setUser({ id: decodedToken.id, username: decodedToken.username, email: decodedToken.email });
    } catch (error) {
      console.error("Failed to decode token on login:", error);
      logout();
    }
  };

  // Fonction de déconnexion
  const logout = () => {
    localStorage.removeItem('authToken');
    setUser(null);
  };

  const value = {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    logout,
  };

  // On ne rend les enfants que lorsque la vérification initiale est terminée
  return (
    <AuthContext.Provider value={value}>
      {!isLoading && children}
    </AuthContext.Provider>
  );
};

// 3. Création du Hook personnalisé
export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
