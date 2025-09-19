
import { useAuthStore } from "@/stores/authStore";
import { Navigate, Outlet } from "react-router-dom";

export function ProtectedRoute() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  // Le chargement est géré dans App.tsx, donc ici on a juste besoin de vérifier l'état final.
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" />;
}
