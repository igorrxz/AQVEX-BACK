const express = require('express');
const router = express.Router();
const { loginUser, loginClient } = require('../controllers/authController');

// Rotas de login (não requerem autenticação)
router.post('/users', loginUser);
router.post('/clients', loginClient);

module.exports = router;
