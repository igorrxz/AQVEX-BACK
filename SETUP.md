# 🚀 Setup Rápido - AQVEX Backend

## 1. Instalar Dependências
```bash
npm install
```

## 2. Configurar Banco de Dados
1. Crie um banco PostgreSQL chamado `aqvex_db`
2. Copie o arquivo `env.example` para `.env`
3. Configure a string de conexão no `.env`:
```env
DATABASE_URL="postgresql://seu_usuario:sua_senha@localhost:5432/aqvex_db"
JWT_SECRET="seu_jwt_secret_muito_seguro_aqui"
PORT=3000
```

## 3. Configurar Prisma
```bash
npx prisma generate
npx prisma db push
```

## 4. Iniciar Servidor
```bash
# Desenvolvimento
npm run dev

# Produção
npm start
```

## 5. Testar API
Acesse: http://localhost:3000

## 📋 Endpoints Principais

### Login
- `POST /login/users` - Login admin
- `POST /login/clients` - Login cliente

### Usuários (Admin)
- `POST /users` - Criar usuário
- `GET /users` - Listar usuários
- `GET /users/:id` - Buscar usuário
- `PUT /users/:id` - Atualizar usuário
- `DELETE /users/:id` - Deletar usuário

### Clientes
- `POST /clients` - Criar cliente (admin)
- `GET /clients` - Listar clientes (admin)
- `GET /clients/:id` - Buscar cliente (admin ou próprio)
- `PUT /clients/:id` - Atualizar cliente (admin ou próprio)
- `DELETE /clients/:id` - Deletar cliente (admin)

## 🔐 Autenticação
Inclua o token JWT no header:
```
Authorization: Bearer <seu_token>
```

## ✅ Funcionalidades Implementadas
- ✅ CRUD completo de Usuário (Admin)
- ✅ CRUD completo de Cliente
- ✅ Autenticação JWT separada (users/clients)
- ✅ Middleware de autenticação
- ✅ Controle de permissões (admin vs cliente)
- ✅ Senhas criptografadas com bcrypt
- ✅ Validações de segurança
- ✅ Estrutura organizada
