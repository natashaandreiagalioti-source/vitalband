import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children, adminOnly }) {
  const { user, loading } = useAuth();

  // 🔥 ESPERA CARREGAR
  if (loading) return <p>Carregando...</p>;

  // 🔐 NÃO LOGADO
  if (!user) {
    return <Navigate to="/" replace />;
  }

  // 🔐 NÃO É ADMIN
  if (adminOnly && user.role !== "admin") {
    return <Navigate to="/home" replace />;
  }

  return children;
}