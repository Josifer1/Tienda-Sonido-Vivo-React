import { Navigate } from "react-router";

export function RutaProtegida({
  children,
  rolPermitido
}) {

  const token = localStorage.getItem("token");
  const rol = localStorage.getItem("rol");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (rol !== rolPermitido) {
    return <Navigate to="/" replace />;
  }

  return children;
}