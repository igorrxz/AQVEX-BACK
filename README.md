# AQVEX Backend API

API Backend desenvolvida com Express.js, Prisma e PostgreSQL para gerenciamento de usuários e clientes.

## 🚀 Tecnologias

- **Node.js** - Runtime JavaScript
- **Express.js** - Framework web
- **Prisma** - ORM para banco de dados
- **PostgreSQL** - Banco de dados
- **JWT** - Autenticação
- **bcryptjs** - Criptografia de senhas

## 📋 Pré-requisitos

- Node.js (versão 16 ou superior)
- PostgreSQL
- npm ou yarn

## ⚙️ Instalação

1. **Clone o repositório e instale as dependências:**
```bash
npm install
```

2. **Configure o banco de dados:**
   - Crie um banco PostgreSQL
   - Configure a string de conexão no arquivo `.env`:
```env
DATABASE_URL="postgresql://username:password@localhost:5432/aqvex_db"
JWT_SECRET="seu_jwt_secret_muito_seguro_aqui"
PORT=3000
```

3. **Execute as migrações do Prisma:**
```bash
npx prisma generate
npx prisma db push
```

4. **Inicie o servidor:**
```bash
# Desenvolvimento
npm run dev

# Produção
npm start
```

## 🔐 Autenticação

A API utiliza JWT para autenticação. Inclua o token no header `Authorization`:

```
Authorization: Bearer <seu_token_jwt>
```

## 📚 Endpoints

### 🔑 Autenticação

| Método | Endpoint | Descrição | Acesso |
|--------|----------|-----------|---------|
| POST | `/login/users` | Login de usuário (admin) | Público |
| POST | `/login/clients` | Login de cliente | Público |

### 👤 Usuários (Admin)

| Método | Endpoint | Descrição | Acesso |
|--------|----------|-----------|---------|
| POST | `/users` | Criar usuário | Admin |
| GET | `/users` | Listar usuários | Admin |
| GET | `/users/:id` | Buscar usuário por ID | Admin |
| PUT | `/users/:id` | Atualizar usuário | Admin |
| DELETE | `/users/:id` | Deletar usuário | Admin |

### 🧾 Clientes

| Método | Endpoint | Descrição | Acesso |
|--------|----------|-----------|---------|
| POST | `/clients` | Criar cliente | Admin |
| GET | `/clients` | Listar clientes | Admin |
| GET | `/clients/:id` | Buscar cliente por ID | Admin ou próprio cliente |
| PUT | `/clients/:id` | Atualizar cliente | Admin ou próprio cliente |
| DELETE | `/clients/:id` | Deletar cliente | Admin |

## 📝 Exemplos de Uso

### 1. Login de Usuário (Admin)
```bash
POST /login/users
Content-Type: application/json

{
  "email": "admin@example.com",
  "password": "senha123"
}
```

### 2. Login de Cliente
```bash
POST /login/clients
Content-Type: application/json

{
  "email": "cliente@example.com",
  "password": "senha123"
}
```

### 3. Criar Usuário (Admin)
```bash
POST /users
Authorization: Bearer <token_admin>
Content-Type: application/json

{
  "name": "João Silva",
  "email": "joao@example.com",
  "password": "senha123"
}
```

### 4. Criar Cliente (Admin)
```bash
POST /clients
Authorization: Bearer <token_admin>
Content-Type: application/json

{
  "name": "Maria Santos",
  "email": "maria@example.com",
  "phone": "(11) 99999-9999",
  "cpf_cnpj": "123.456.789-00",
  "instagram": "@maria_santos",
  "password": "senha123"
}
```

### 5. Buscar Cliente (Próprio perfil)
```bash
GET /clients/123e4567-e89b-12d3-a456-426614174000
Authorization: Bearer <token_cliente>
```

## 🛡️ Segurança

- Senhas são criptografadas com bcrypt
- JWT com expiração de 24 horas
- Middleware de autenticação em todas as rotas protegidas
- Validação de permissões (admin vs cliente)
- Clientes só podem acessar seu próprio perfil

## 📁 Estrutura do Projeto

```
src/
├── controllers/     # Controladores da API
├── middleware/      # Middlewares de autenticação
├── routes/         # Definição das rotas
└── server.js       # Servidor principal
```

## 🔧 Scripts Disponíveis

- `npm start` - Inicia o servidor em produção
- `npm run dev` - Inicia o servidor em desenvolvimento (nodemon)
- `npm run db:generate` - Gera o cliente Prisma
- `npm run db:push` - Aplica mudanças no banco
- `npm run db:migrate` - Executa migrações

## 🚨 Importante

- Configure corretamente as variáveis de ambiente
- Use senhas seguras para JWT_SECRET
- Mantenha o banco de dados seguro
- Faça backup regular dos dados
