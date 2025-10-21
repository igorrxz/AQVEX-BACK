const jwt = require('jsonwebtoken');
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

const authMiddleware = async (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({ error: 'Token de acesso necessário' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    if (decoded.role === 'admin') {
      // Verificar se o usuário admin ainda existe
      const user = await prisma.user.findUnique({
        where: { id: decoded.userId }
      });
      
      if (!user) {
        return res.status(401).json({ error: 'Usuário não encontrado' });
      }
      
      req.user = { id: decoded.userId, role: 'admin' };
    } else if (decoded.role === 'client') {
      // Verificar se o cliente ainda existe
      const client = await prisma.client.findUnique({
        where: { id: decoded.clientId }
      });
      
      if (!client) {
        return res.status(401).json({ error: 'Cliente não encontrado' });
      }
      
      req.user = { id: decoded.clientId, role: 'client' };
    } else {
      return res.status(401).json({ error: 'Tipo de usuário inválido' });
    }
    
    next();
  } catch (error) {
    return res.status(401).json({ error: 'Token inválido' });
  }
};

const adminOnly = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Acesso negado. Apenas administradores.' });
  }
  next();
};

const clientAccess = (req, res, next) => {
  if (req.user.role === 'admin') {
    // Admin pode acessar qualquer cliente
    return next();
  }
  
  if (req.user.role === 'client') {
    // Cliente só pode acessar seu próprio perfil
    const clientId = req.params.id;
    if (req.user.id !== clientId) {
      return res.status(403).json({ error: 'Acesso negado. Você só pode acessar seu próprio perfil.' });
    }
  }
  
  next();
};

module.exports = {
  authMiddleware,
  adminOnly,
  clientAccess
};
