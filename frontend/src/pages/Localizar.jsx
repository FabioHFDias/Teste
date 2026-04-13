import { useState } from "react";

export default function Localizar() {
  const [busca, setBusca] = useState("");
  const [resultados, setResultados] = useState([]);

  const handleBuscar = () => {
    // Simulação de busca (substituir por chamada à API depois)
    const mock = [
      {
        id: 1,
        placa: "ABC-1234",
        cliente: "Transportes Silva",
        imei: "351234567890123",
        status: "online",
        lat: -23.5505,
        lng: -46.6333,
      },
      {
        id: 2,
        placa: "XYZ-5678",
        cliente: "Logística Express",
        imei: "359876543210987",
        status: "offline",
        lat: -22.9068,
        lng: -43.1729,
      },
    ];
    setResultados(
      mock.filter(
        (v) =>
          v.placa.toLowerCase().includes(busca.toLowerCase()) ||
          v.cliente.toLowerCase().includes(busca.toLowerCase()) ||
          v.imei.includes(busca),
      ),
    );
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-gray-800">
        🔍 Localizar Veículo
      </h2>

      {/* Barra de Busca */}
      <div className="bg-white p-4 rounded-xl shadow mb-6">
        <div className="flex gap-3">
          <input
            type="text"
            placeholder="Digite nome, placa ou IMEI..."
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            className="flex-1 p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            onKeyPress={(e) => e.key === "Enter" && handleBuscar()}
          />
          <button
            onClick={handleBuscar}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition"
          >
            Buscar
          </button>
        </div>
      </div>

      {/* Resultados */}
      {resultados.length > 0 ? (
        <div className="space-y-4">
          {resultados.map((v) => (
            <div
              key={v.id}
              className="bg-white p-4 rounded-xl shadow flex justify-between items-center"
            >
              <div>
                <p className="font-bold text-lg">{v.placa}</p>
                <p className="text-sm text-gray-600">
                  {v.cliente} • IMEI: {v.imei}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    v.status === "online"
                      ? "bg-green-100 text-green-700"
                      : "bg-gray-100 text-gray-700"
                  }`}
                >
                  {v.status === "online" ? "🟢 Online" : "🔴 Offline"}
                </span>
                <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                  Ver no mapa
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        busca && (
          <p className="text-gray-500 text-center py-8">
            Nenhum veículo encontrado para "{busca}"
          </p>
        )
      )}
    </div>
  );
}
