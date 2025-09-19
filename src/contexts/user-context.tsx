'use client';

import * as React from 'react';
import { useAuthStore } from '@/stores/authStore';

// --- Constantes pour la génération de couleurs ---
const USER_COLORS = [
  '#fb7185',
  '#fdba74',
  '#d9f99d',
  '#a7f3d0',
  '#a5f3fc',
  '#a5b4fc',
  '#f0abfc',
  '#fda58d',
  '#f2cc8f',
  '#9ae6b4',
];

// Fonction pour obtenir une couleur déterministe basée sur l'ID utilisateur
const getColorFromId = (id: string | number) => {
  const numericId = typeof id === 'string' ? 
    id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) :
    id;
  return USER_COLORS[numericId % USER_COLORS.length] || '#9ae6b4';
};

// --- Types ---
export type User = {
  id: string;
  name: string;
  color: string;
  avatar: string;
};

export type UserContextValue = {
  user: User;
};

// --- Contexte ---
export const UserContext = React.createContext<UserContextValue>({
  user: { color: '', id: '', name: 'Anonymous', avatar: '' },
});

// --- Provider ---
export function UserProvider({ children }: { children: React.ReactNode }) {
  const { user: authUser, isAuthLoading } = useAuthStore();

  // Crée un utilisateur pour la collaboration basé sur l'utilisateur authentifié
  const collaborationUser = React.useMemo<User>(() => {
    if (!authUser) {
      // Fallback pour un utilisateur anonyme si non connecté
      const anonymousId = 'anonymous-' + Math.random().toString(36).substr(2, 9);
      return {
        id: anonymousId,
        name: 'Anonymous',
        color: getColorFromId(anonymousId),
        avatar: '', // Pas d'avatar pour les anonymes
      };
    }

    return {
      id: String(authUser.id),
      name: authUser.firstName || authUser.email, // Utilise le prénom ou l'email
      color: getColorFromId(authUser.id),
      avatar: authUser.avatarUrl || '', // Utilise l'avatar de l'utilisateur
    };
  }, [authUser]);

  // Affiche un état de chargement si l'authentification n'est pas terminée
  if (isAuthLoading) {
    return null; // Ou un spinner de chargement
  }

  return (
    <UserContext.Provider value={{ user: collaborationUser }}>
      {children}
    </UserContext.Provider>
  );
}

// --- Hook ---
export const useUser = () => React.useContext(UserContext);