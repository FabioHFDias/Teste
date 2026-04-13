export default function Empresas() {
  const empresas = [
    {
      id: 1,
      nome: "Transportes Silva LTDA",
      cnpj: "12.345.678/0001-90",
      veiculos: 15,
    },
    {
      id: 2,
      nome: "Logística Express",
      cnpj: "98.765.432/0001-11",
      veiculos: 8,
    },
    { id: 3, nome: "Frota Premium", cnpj: "11.222.333/0001-44", veiculos: 23 },
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-gray-800">
        🏢 Empresas Clientes
      </h2>

      <div className="bg-white rounded-xl shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                ID
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                Empresa
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                CNPJ
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                Veículos
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                Ações
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {empresas.map((emp) => (
              <tr key={emp.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm text-gray-600">#{emp.id}</td>
                <td className="px-6 py-4 text-sm font-medium text-gray-800">
                  {emp.nome}
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">{emp.cnpj}</td>
                <td className="px-6 py-4 text-sm text-gray-600">
                  {emp.veiculos}
                </td>
                <td className="px-6 py-4">
                  <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                    Ver detalhes
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
