import { Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import type { ReactNode } from "react";

interface ProtectedRouteProps {
  children: ReactNode;
  allowedRoles?: string[]; // Opcional: quais perfis podem acessar
}

export function ProtectedRoute({
  children,
  allowedRoles,
}: ProtectedRouteProps) {
  const { usuario, isAuthenticated } = useAuth();

  // Se não estiver logado, chuta pro login
  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  // Se a rota exigir perfis específicos e o usuário não tiver
  if (
    allowedRoles &&
    !allowedRoles.some((role) => usuario?.perfis.includes(role))
  ) {
    return <Navigate to="/dashboard" replace />; // Chuta pro dashboard
  }

  return <>{children}</>;
}
