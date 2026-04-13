import axios from "axios";

// Cria uma instância do Axios com a URL base do nosso backend
const api = axios.create({
  baseURL: "http://localhost:3000", // Endereço do seu servidor
});

// Intercepta TODAS as requisições antes de serem enviadas
api.interceptors.request.use((config) => {
  // Pega o token salvo no localStorage (se existir)
  const token = localStorage.getItem("token");

  // Se tiver token, adiciona no cabeçalho da requisição
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config; // Continua com a requisição
});

export default api;
