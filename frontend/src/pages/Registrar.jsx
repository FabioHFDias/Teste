import { useState } from "react";

export default function Registrar() {
  const [tipo, setTipo] = useState("veiculo");

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-gray-800">
        📝 Registrar Novo
      </h2>

      <div className="bg-white p-6 rounded-xl shadow max-w-2xl">
        {/* Abas de seleção */}
        <div className="flex gap-2 mb-6 border-b pb-4">
          {["veiculo", "empresa", "equipamento"].map((t) => (
            <button
              key={t}
              onClick={() => setTipo(t)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                tipo === t
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {t === "veiculo"
                ? "🚙 Veículo"
                : t === "empresa"
                  ? "🏢 Empresa"
                  : "📦 Equipamento"}
            </button>
          ))}
        </div>

        {/* Formulário dinâmico */}
        <form className="space-y-4">
          {tipo === "veiculo" && (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Placa *
                </label>
                <input
                  type="text"
                  placeholder="ABC-1234"
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Modelo *
                </label>
                <input
                  type="text"
                  placeholder="Ex: Fiat Toro"
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Empresa
                </label>
                <select className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none">
                  <option>Selecione...</option>
                  <option>Transportes Silva LTDA</option>
                  <option>Logística Express</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  IMEI do Equipamento
                </label>
                <input
                  type="text"
                  placeholder="351234567890123"
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
            </>
          )}

          {tipo === "empresa" && (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nome da Empresa *
                </label>
                <input
                  type="text"
                  placeholder="Razão Social"
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  CNPJ *
                </label>
                <input
                  type="text"
                  placeholder="00.000.000/0000-00"
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
            </>
          )}

          {tipo === "equipamento" && (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Modelo *
                </label>
                <select className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none">
                  <option>Selecione...</option>
                  <option value="j14">J14 - Rastreador Básico</option>
                  <option value="ts45">TS45 - Com Câmera</option>
                  <option value="lv12">LV12 - Premium GPS</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  IMEI *
                </label>
                <input
                  type="text"
                  placeholder="351234567890123"
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
            </>
          )}

          <button
            type="button"
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 font-medium transition mt-4"
          >
            Salvar Registro
          </button>
        </form>
      </div>
    </div>
  );
}
