const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const prisma = new PrismaClient();

const createClient = async (req, res) => {
    try {
      const { name, email, phone, cpf_cnpj, instagram, password } = req.body;
  
      if (!name || !email || !phone || !cpf_cnpj || !password) {
        return res.status(400).json({ error: 'Nome, email, telefone, CPF/CNPJ e senha são obrigatórios' });
      }
  
      const existingEmail = await prisma.client.findUnique({ where: { email } });
      if (existingEmail) return res.status(400).json({ error: 'Email já cadastrado' });
  
      const existingCpfCnpj = await prisma.client.findUnique({ where: { cpf_cnpj } });
      if (existingCpfCnpj) return res.status(400).json({ error: 'CPF/CNPJ já cadastrado' });
  
      const hashedPassword = await bcrypt.hash(password, 10);
  
      const client = await prisma.client.create({
        data: { name, email, phone, cpf_cnpj, instagram: instagram || null, password: hashedPassword },
        select: { id: true, name: true, email: true, phone: true, cpf_cnpj: true, instagram: true, createdAt: true, updatedAt: true }
      });
  
      const token = jwt.sign(
        { clientId: client.id, role: 'client' },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN || '3d' }
      );
  
      res.status(201).json({ ...client, token }); // ✅ CORRETO
    } catch (error) {
      console.error('Erro ao criar cliente:', error);
      res.status(500).json({ error: 'Erro interno do servidor' });
    }
  };
  
  // Listar todos os clientes (apenas admin)
  const getAllClients = async (req, res) => {
    try {
      const clients = await prisma.client.findMany({
        select: { id: true, name: true, email: true, phone: true, cpf_cnpj: true, instagram: true, createdAt: true, updatedAt: true },
        orderBy: { createdAt: 'desc' }
      });
      res.status(200).json(clients);
    } catch (error) {
      console.error('Erro ao listar clientes:', error);
      res.status(500).json({ error: 'Erro interno do servidor' });
    }
  };
  
  // Buscar cliente por ID
  const getClientById = async (req, res) => {
    try {
      const { id } = req.params;
      const client = await prisma.client.findUnique({
        where: { id },
        select: { id: true, name: true, email: true, phone: true, cpf_cnpj: true, instagram: true, createdAt: true, updatedAt: true }
      });
      if (!client) return res.status(404).json({ error: 'Cliente não encontrado' });
      res.status(200).json(client);
    } catch (error) {
      console.error('Erro ao buscar cliente:', error);
      res.status(500).json({ error: 'Erro interno do servidor' });
    }
  };
  
  // Atualizar cliente
  const updateClient = async (req, res) => {
    try {
      const { id } = req.params;
      const { name, email, phone, cpf_cnpj, instagram, password } = req.body;
  
      const existingClient = await prisma.client.findUnique({ where: { id } });
      if (!existingClient) return res.status(404).json({ error: 'Cliente não encontrado' });
  
      const updateData = {};
      if (name) updateData.name = name;
      if (email) {
        const emailExists = await prisma.client.findFirst({ where: { email, id: { not: id } } });
        if (emailExists) return res.status(400).json({ error: 'Email já cadastrado' });
        updateData.email = email;
      }
      if (phone) updateData.phone = phone;
      if (cpf_cnpj) {
        const cpfCnpjExists = await prisma.client.findFirst({ where: { cpf_cnpj, id: { not: id } } });
        if (cpfCnpjExists) return res.status(400).json({ error: 'CPF/CNPJ já cadastrado' });
        updateData.cpf_cnpj = cpf_cnpj;
      }
      if (instagram !== undefined) updateData.instagram = instagram;
      if (password) updateData.password = await bcrypt.hash(password, 10);
  
      const client = await prisma.client.update({
        where: { id },
        data: updateData,
        select: { id: true, name: true, email: true, phone: true, cpf_cnpj: true, instagram: true, createdAt: true, updatedAt: true }
      });
  
      res.status(200).json(client);
    } catch (error) {
      console.error('Erro ao atualizar cliente:', error);
      res.status(500).json({ error: 'Erro interno do servidor' });
    }
  };
  
  // Deletar cliente
  const deleteClient = async (req, res) => {
    try {
      const { id } = req.params;
      const existingClient = await prisma.client.findUnique({ where: { id } });
      if (!existingClient) return res.status(404).json({ error: 'Cliente não encontrado' });
  
      await prisma.client.delete({ where: { id } });
      res.status(204).send();
    } catch (error) {
      console.error('Erro ao deletar cliente:', error);
      res.status(500).json({ error: 'Erro interno do servidor' });
    }
  };
  
  module.exports = {
    createClient,
    getAllClients,
    getClientById,
    updateClient,
    deleteClient
  };