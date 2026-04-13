import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Empresas from "./pages/Empresas";
import Registrar from "./pages/Registrar";
import Localizar from "./pages/Localizar";
import Equipamentos from "./pages/Equipamentos";
import Historico from "./pages/Historico";
import Bloquear from "./pages/Bloquear";
import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Rota pública */}
        <Route path="/login" element={<Login />} />

        {/* Rotas protegidas */}
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="empresas" element={<Empresas />} />
            <Route path="registrar" element={<Registrar />} />
            <Route path="localizar" element={<Localizar />} />
            <Route path="equipamentos" element={<Equipamentos />} />
            <Route path="historico" element={<Historico />} />
            <Route path="bloquear" element={<Bloquear />} />
          </Route>
        </Route>

        {/* Redirecionamento */}
        <Route path="*" element={<Navigate to="/dashboard" />} />
      </Routes>
    </BrowserRouter>
  );
}
