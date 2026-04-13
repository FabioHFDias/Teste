import { useState } from "react";
import { Key } from "lucide-react";

export default function Bloquear() {
  const [imei, setImei] = useState("");
  const [acao, setAcao] = useState("bloquear");
  const [resultado, setResultado] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulação de chamada à API
    setResultado({
      sucesso: true,
      mensagem: `Equipamento ${imei} ${acao === "bloquear" ? "BLOQUEADO" : "DESBLOQUEADO"} com sucesso!`,
      horario: new Date().toLocaleTimeString("pt-BR"),
    });
  };

  return (
    <div>
      <Key className="w-8 h-8 text-gray-600 mb-4" />
      <h2 className="text-2xl font-bold mb-6 text-gray-800">
        🔒 Bloquear / Desbloquear
      </h2>

      <div className="bg-white p-6 rounded-xl shadow max-w-xl">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              IMEI do Equipamento *
            </label>
            <input
              type="text"
              placeholder="351234567890123"
              value={imei}
              onChange={(e) => setImei(e.target.value)}
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none font-mono"
              maxLength={15}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Ação Desejada
            </label>
            <div className="flex gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="acao"
                  value="bloquear"
                  checked={acao === "bloquear"}
                  onChange={(e) => setAcao(e.target.value)}
                  className="w-4 h-4 text-red-600"
                />
                <span className="text-gray-700">🔴 Bloquear</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="acao"
                  value="desbloquear"
                  checked={acao === "desbloquear"}
                  onChange={(e) => setAcao(e.target.value)}
                  className="w-4 h-4 text-green-600"
                />
                <span className="text-gray-700">🟢 Desbloquear</span>
              </label>
            </div>
          </div>

          <button
            type="submit"
            className={`w-full py-3 rounded-lg font-medium transition text-white ${
              acao === "bloquear"
                ? "bg-red-600 hover:bg-red-700"
                : "bg-green-600 hover:bg-green-700"
            }`}
          >
            {acao === "bloquear"
              ? "🔒 Confirmar Bloqueio"
              : "🔓 Confirmar Desbloqueio"}
          </button>
        </form>

        {/* Feedback de resultado */}
        {resultado && (
          <div
            className={`mt-6 p-4 rounded-lg ${
              resultado.sucesso
                ? "bg-green-50 text-green-800"
                : "bg-red-50 text-red-800"
            }`}
          >
            <p className="font-medium">{resultado.mensagem}</p>
            <p className="text-sm opacity-75 mt-1">
              Horário: {resultado.horario}
            </p>
          </div>
        )}

        {/* Aviso de segurança */}
        <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-sm text-yellow-800">
            ⚠️ <strong>Atenção:</strong> O bloqueio/desbloqueio é enviado em
            tempo real ao equipamento. Certifique-se de que o veículo está em
            local seguro antes de prosseguir.
          </p>
        </div>
      </div>
    </div>
  );
}
