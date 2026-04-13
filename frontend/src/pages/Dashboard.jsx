import { useState, useEffect } from "react";
import api from "../utils/api";
import VehicleMap from "../components/VehicleMap";

export default function Dashboard() {
  const [count, setCount] = useState(0);
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Busca contagem e localizações simultaneamente
    Promise.all([
      api.get("/api/vehicles/count"),
      api.get("/api/vehicles/locations"),
    ])
      .then(([countRes, locationsRes]) => {
        setCount(countRes.data.count);
        setVehicles(locationsRes.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Erro:", err);
        localStorage.removeItem("token");
        window.location.href = "/login";
      });
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-gray-600">Carregando dashboard...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold text-gray-800">Visão Geral da Frota</h2>

      {/* Cards de Resumo */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-blue-500">
          <p className="text-gray-500 text-sm font-medium">
            Veículos Monitorados
          </p>
          <p className="text-3xl font-bold text-gray-800 mt-2">
            {vehicles.length}
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-green-500">
          <p className="text-gray-500 text-sm font-medium">Online</p>
          <p className="text-3xl font-bold text-gray-800 mt-2">
            {vehicles.filter((v) => v.status === "online").length}
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-orange-500">
          <p className="text-gray-500 text-sm font-medium">Offline</p>
          <p className="text-3xl font-bold text-gray-800 mt-2">
            {vehicles.filter((v) => v.status === "offline").length}
          </p>
        </div>
      </div>

      {/* Mapa de Localização */}
      <div className="bg-white p-4 rounded-xl shadow-md">
        <h3 className="text-lg font-semibold mb-4 text-gray-700">
          📍 Localização em Tempo Real
        </h3>
        <VehicleMap vehicles={vehicles} />
      </div>
    </div>
  );
}
