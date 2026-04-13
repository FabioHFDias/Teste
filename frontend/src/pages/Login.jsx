import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../utils/api";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate(); // Hook para navegar entre páginas

  const handleSubmit = async (e) => {
    e.preventDefault(); // Evita recarregar a página ao enviar o formulário

    try {
      // Envia email e senha para o backend
      const response = await api.post("/api/auth/login", { email, password });

      // Salva o token recebido no localStorage do navegador
      localStorage.setItem("token", response.data.token);

      // Redireciona para o dashboard
      navigate("/dashboard");
    } catch (err) {
      // Se der erro, mostra mensagem para o usuário
      setError("Email ou senha incorretos");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-xl shadow-lg w-96"
      >
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
          Acesso ao Sistema
        </h2>

        {error && (
          <p className="text-red-500 mb-4 text-sm bg-red-50 p-2 rounded">
            {error}
          </p>
        )}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-3 border rounded mb-4 focus:ring-2 focus:ring-blue-500 outline-none"
          required
        />

        <input
          type="password"
          placeholder="Senha"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-3 border rounded mb-6 focus:ring-2 focus:ring-blue-500 outline-none"
          required
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white p-3 rounded hover:bg-blue-700 font-medium transition"
        >
          Entrar
        </button>

        <p className="mt-4 text-xs text-gray-400 text-center">
          Teste: admin@rastreador.com / admin123
        </p>
      </form>
    </div>
  );
}
