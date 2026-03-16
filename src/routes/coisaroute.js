// Importar o Express para criar o router
const express = require('express');
const router = express.Router();

// Importar as funções do Controller
const coisaController = require('../controllers/coisacontroller');

// ============================================================
// DEFINIÇÃO DAS ROTAS
// Cada rota chama uma função específica do Controller
// ============================================================

// IMPORTANTE: rotas mais específicas devem vir ANTES das genéricas!
// '/categoria/:cat' deve vir antes de '/:id'

// GET /coisa - Listar todos os coisa
router.get('/', coisaController.listarTodos);

// GET /coisa/categoria/:categoria - Buscar por categoria
router.get('/categoria/:categoria', coisaController.buscarPorCategoria);

// GET /coisa/:id - Buscar produto específico por ID
router.get('/:id', coisaController.buscarPorId);

// POST /coisa - Criar novo produto
router.post('/', coisaController.criar);

// PUT /coisa/:id - Atualizar produto completo
router.put('/:id', coisaController.atualizar);

// DELETE /coisa/:id - Deletar produto
router.delete('/:id', coisaController.deletar);

// ============================================================
// EXPORTAR O ROUTER
// ============================================================
module.exports = router;
