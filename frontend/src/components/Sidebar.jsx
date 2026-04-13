import { Link, useLocation } from "react-router-dom";

export default function Sidebar() {
  const location = useLocation();

  // Função para verificar se a rota está ativa
  const isActive = (path) => location.pathname === path;

  // Itens do menu
  const menuItems = [
    { label: "📊 Dashboard", path: "/dashboard", icon: "📊" },
    { label: "🏢 Empresas", path: "/dashboard/empresas", icon: "🏢" },
    { label: "📝 Registrar", path: "/dashboard/registrar", icon: "📝" },
    { label: "🔍 Localizar", path: "/dashboard/localizar", icon: "🔍" },
    { label: "📦 Equipamentos", path: "/dashboard/equipamentos", icon: "📦" },
    { label: "📜 Histórico", path: "/dashboard/historico", icon: "📜" },
    {
      label: "🔒 Bloquear/Desbloquear",
      path: "/dashboard/bloquear",
      icon: "🔒",
    },
  ];

  return (
    <aside className="w-64 bg-gray-900 text-white flex flex-col h-full">
      {/* Logo */}
      <div className="p-6 border-b border-gray-800">
        <h1 className="text-xl font-bold">🚗 RastreiaFrota</h1>
        <p className="text-xs text-gray-400 mt-1">Painel Administrativo</p>
      </div>

      {/* Menu de Navegação */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
              isActive(item.path)
                ? "bg-blue-600 text-white shadow-lg"
                : "text-gray-300 hover:bg-gray-800 hover:text-white"
            }`}
          >
            <span className="text-lg">{item.icon}</span>
            <span className="text-sm font-medium">{item.label}</span>
          </Link>
        ))}
      </nav>

      {/* Rodapé da Sidebar */}
      <div className="p-4 border-t border-gray-800">
        <div className="text-xs text-gray-500">
          <p>Versão 1.0.0</p>
          <p className="mt-1">© 2026 Sua Empresa</p>
        </div>
      </div>
    </aside>
  );
}
