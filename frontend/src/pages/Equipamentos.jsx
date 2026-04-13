export default function Equipamentos() {
  const equipamentos = [
    {
      id: 1,
      modelo: "J14",
      nome: "Rastreador Básico",
      status: "ativo",
      qtd: 45,
    },
    { id: 2, modelo: "TS45", nome: "Com Câmera HD", status: "ativo", qtd: 23 },
    {
      id: 3,
      modelo: "LV12",
      nome: "Premium GPS+Giro",
      status: "ativo",
      qtd: 12,
    },
    {
      id: 4,
      modelo: "J14",
      nome: "Rastreador Básico",
      status: "manutenção",
      qtd: 3,
    },
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-gray-800">📦 Equipamentos</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {equipamentos.map((eq) => (
          <div
            key={eq.id}
            className="bg-white p-5 rounded-xl shadow border-l-4 border-blue-500"
          >
            <div className="flex justify-between items-start">
              <div>
                <p className="text-2xl font-bold text-gray-800">{eq.modelo}</p>
                <p className="text-sm text-gray-600">{eq.nome}</p>
              </div>
              <span
                className={`px-2 py-1 rounded text-xs font-medium ${
                  eq.status === "ativo"
                    ? "bg-green-100 text-green-700"
                    : "bg-orange-100 text-orange-700"
                }`}
              >
                {eq.status}
              </span>
            </div>
            <div className="mt-4 pt-4 border-t">
              <p className="text-sm text-gray-500">Quantidade em frota</p>
              <p className="text-xl font-bold text-gray-800">
                {eq.qtd} unidades
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
