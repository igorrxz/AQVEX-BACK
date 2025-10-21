const express = require('express');
const router = express.Router();
const {
  createClient,
  getAllClients,
  getClientById,
  updateClient,
  deleteClient
} = require('../controllers/clientController');
const { authMiddleware, adminOnly, clientAccess } = require('../middleware/authMiddleware');

// Todas as rotas de cliente requerem autenticação
router.post('/', createClient);

router.use(authMiddleware);

// Criar e listar clientes - apenas admin
router.post('/', adminOnly, createClient);
router.get('/', adminOnly, getAllClients);

// Buscar, atualizar e deletar cliente - admin ou próprio cliente
router.get('/:id', clientAccess, getClientById);
router.put('/:id', clientAccess, updateClient);
router.delete('/:id', adminOnly, deleteClient);

module.exports = router;
