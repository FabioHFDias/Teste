require("dotenv").config();
const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");

const app = express();
app.use(cors());
app.use(express.json());

// Rota de teste
app.get("/", (req, res) => {
  res.json({ message: "Servidor de rastreamento está online! 🚗" });
});

// 🔐 Rota de Login
app.post("/api/auth/login", (req, res) => {
  const { email, password } = req.body;
  if (email !== "admin@rastreador.com" || password !== "admin123") {
    return res.status(400).json({ error: "Email ou senha incorretos" });
  }

  const token = jwt.sign({ id: 1, email }, "SEGREDO_SUPER_SEGURO_123", {
    expiresIn: "7d",
  });

  res.json({ token, user: { id: 1, email } });
});

// 🛡️ Middleware de verificação de token (NOME CORRETO: verificarToken)
const verificarToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  if (!authHeader) {
    return res.status(401).json({ error: "Token não fornecido" });
  }

  const token = authHeader.split(" ")[1];
  if (!token) {
    return res.status(401).json({ error: "Formato de token inválido" });
  }

  try {
    const decoded = jwt.verify(token, "SEGREDO_SUPER_SEGURO_123");
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(403).json({ error: "Token inválido ou expirado" });
  }
};

// 📊 Rota protegida: Contagem de veículos
app.get("/api/vehicles/count", verificarToken, (req, res) => {
  res.json({ count: 12, user: req.user.email });
});

// 📍 NOVO: Rota protegida: Localizações dos veículos
app.get("/api/vehicles/locations", verificarToken, (req, res) => {
  const locations = [
    {
      id: 1,
      plate: "ABC-1234",
      driver: "João",
      lat: -23.5505,
      lng: -46.6333,
      status: "online",
    },
    {
      id: 2,
      plate: "XYZ-5678",
      driver: "Maria",
      lat: -22.9068,
      lng: -43.1729,
      status: "offline",
    },
    {
      id: 3,
      plate: "BRA-0000",
      driver: "Pedro",
      lat: -19.9167,
      lng: -43.9345,
      status: "online",
    },
  ];
  res.json(locations);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ Servidor rodando em http://localhost:${PORT}`);
});
