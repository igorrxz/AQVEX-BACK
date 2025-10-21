require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { PrismaClient } = require('@prisma/client');

// Importar rotas
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const clientRoutes = require('./routes/clientRoutes');

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Rota de teste
app.get('/', (req, res) => {
  res.json({ 
    message: 'API AQVEX Backend funcionando!',
    version: '1.0.0',
    endpoints: {
      auth: {
        'POST /login/users': 'Login de usuário (admin)',
        'POST /login/clients': 'Login de cliente'
      },
      users: {
        'POST /users': 'Criar usuário (admin)',
        'GET /users': 'Listar usuários (admin)',
        'GET /users/:id': 'Buscar usuário por ID (admin)',
        'PUT /users/:id': 'Atualizar usuário (admin)',
        'DELETE /users/:id': 'Deletar usuário (admin)'
      },
      clients: {
        'POST /clients': 'Criar cliente (admin)',
        'GET /clients': 'Listar clientes (admin)',
        'GET /clients/:id': 'Buscar cliente por ID (admin ou próprio cliente)',
        'PUT /clients/:id': 'Atualizar cliente (admin ou próprio cliente)',
        'DELETE /clients/:id': 'Deletar cliente (admin)'
      }
    }
  });
});

// Rotas
app.use('/login', authRoutes);
app.use('/users', userRoutes);
app.use('/clients', clientRoutes);

// Middleware de tratamento de erros
app.use((err, req, res, next) => {
  console.error('Erro:', err);
  res.status(500).json({ error: 'Erro interno do servidor' });
});

// Middleware para rotas não encontradas
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Rota não encontrada' });
});

// Função para inicializar o servidor
const startServer = async () => {
  try {
    // Testar conexão com o banco
    await prisma.$connect();
    console.log('✅ Conexão com PostgreSQL estabelecida');

    // Iniciar servidor
    app.listen(PORT, () => {
      console.log(`🚀 Servidor rodando na porta ${PORT}`);
      console.log(`📱 Acesse: http://localhost:${PORT}`);
      console.log('📋 Endpoints disponíveis:');
      console.log('   POST /login/users - Login de usuário (admin)');
      console.log('   POST /login/clients - Login de cliente');
      console.log('   GET /users - Listar usuários (admin)');
      console.log('   GET /clients - Listar clientes (admin)');
    });
  } catch (error) {
    console.error('❌ Erro ao iniciar servidor:', error);
    process.exit(1);
  }
};

// Graceful shutdown
process.on('SIGINT', async () => {
  console.log('\n🛑 Encerrando servidor...');
  await prisma.$disconnect();
  process.exit(0);
});

process.on('SIGTERM', async () => {
  console.log('\n🛑 Encerrando servidor...');
  await prisma.$disconnect();
  process.exit(0);
});

// Iniciar servidor
startServer();
