import { Navigate } from "react-router-dom";
import keycloak from "../keycloak";
import type { ReactNode } from 'react';

type ProtectedRouteProps = {
  children: ReactNode;
};

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  if (!keycloak.authenticated || keycloak.isTokenExpired()) {
    return <Navigate to="/login" replace />;
  }

  return children;
}