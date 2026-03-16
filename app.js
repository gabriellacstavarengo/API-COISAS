// ============================================================
// APP.JS - Arquivo Principal da Aplicação (SQLite)
// ============================================================

// Importar o Express
const express = require("express");
const app = express();
const PORT = 3000;

// ============================================================
// MIDDLEWARES
// ============================================================

// Middleware para processar JSON no body das requisições
app.use(express.json());

// ============================================================
// IMPORTAR ROTAS
// ============================================================

// Importar as rotas de coisa
const coisaRoutes = require("./src/routes/coisaroute");

// ============================================================
// REGISTRAR ROTAS
// ============================================================

// Todas as rotas de coisa ficarão disponíveis em /coisa
app.use("/coisa", coisaRoutes);

// ============================================================
// ROTA RAIZ (Boas-vindas)
// ============================================================

app.get("/", (req, res) => {
  res.json({
    mensagem: "API de Coisas com SQLite - Bem-vindo!",
    versao: "2.0",
    banco: "SQLite",
    rotas_disponiveis: {
      listar_todos: "GET /coisa",
      buscar_por_id: "GET /coisa/:id",
      buscar_por_categoria: "GET /coisa/categoria/:categoria",
      criar: "POST /coisa",
      atualizar: "PUT /coisa/:id",
      deletar: "DELETE /coisa/:id",
    },
  });
});

// ============================================================
// INICIAR O SERVIDOR
// ============================================================

app.listen(PORT, () => {
  console.log("=".repeat(50));
  console.log("🚀 Servidor rodando!");
  console.log(`📍 URL: http://localhost:${PORT}`);
  console.log(`💾 Banco de Dados: SQLite`);
  console.log(`📂 Arquivo do banco: database.sqlite`);
  console.log("=".repeat(50));
  console.log("📋 Rotas disponíveis:");
  console.log(`   GET    http://localhost:${PORT}/coisa`);
  console.log(`   GET    http://localhost:${PORT}/coisa/:id`);
  console.log(`   POST   http://localhost:${PORT}/coisa`);
  console.log(`   PUT    http://localhost:${PORT}/coisa/:id`);
  console.log(`   DELETE http://localhost:${PORT}/coisa/:id`);
  console.log("=".repeat(50));
});
