import { useState } from "react";

export default function Historico() {
  const [periodo, setPeriodo] = useState({ inicio: "", fim: "" });
  const [veiculo, setVeiculo] = useState("");

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-gray-800">
        📜 Histórico de Rastreamento
      </h2>

      <div className="bg-white p-6 rounded-xl shadow mb-6">
        <h3 className="font-semibold mb-4 text-gray-700">Filtros</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Veículo
            </label>
            <select
              value={veiculo}
              onChange={(e) => setVeiculo(e.target.value)}
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option value="">Todos os veículos</option>
              <option value="ABC-1234">ABC-1234 - Fiat Toro</option>
              <option value="XYZ-5678">XYZ-5678 - VW Saveiro</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Data Início
            </label>
            <input
              type="date"
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Data Fim
            </label>
            <input
              type="date"
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>
        </div>
        <button className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition">
          Gerar Relatório
        </button>
      </div>

      {/* Tabela de histórico (mock) */}
      <div className="bg-white rounded-xl shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                Data/Hora
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                Veículo
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                Localização
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                Velocidade
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {[1, 2, 3].map((i) => (
              <tr key={i} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm text-gray-600">
                  10/04/2026 14:3{i}
                </td>
                <td className="px-6 py-4 text-sm font-medium text-gray-800">
                  ABC-1234
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">
                  Av. Paulista, 1000 - SP
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">45 km/h</td>
                <td className="px-6 py-4">
                  <span className="px-2 py-1 rounded text-xs bg-green-100 text-green-700">
                    Em movimento
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
