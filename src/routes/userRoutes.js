const express = require('express');
const router = express.Router();
const {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser
} = require('../controllers/userController');
const { authMiddleware, adminOnly } = require('../middleware/authMiddleware');

// Todas as rotas de usuário requerem autenticação e permissão de admin
router.post('/', createUser);

router.use(authMiddleware);
router.use(adminOnly);

// CRUD de Usuário

router.get('/', getAllUsers);
router.get('/:id', getUserById);
router.put('/:id', updateUser);
router.delete('/:id', deleteUser);

module.exports = router;
