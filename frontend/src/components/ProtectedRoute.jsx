import { Navigate, Outlet } from "react-router-dom";

export default function ProtectedRoute() {
  // Verifica se existe token salvo no navegador
  const token = localStorage.getItem("token");

  // Se tiver token: permite acessar a página (Outlet = conteúdo da rota)
  // Se não tiver: redireciona para /login
  return token ? <Outlet /> : <Navigate to="/login" />;
}
