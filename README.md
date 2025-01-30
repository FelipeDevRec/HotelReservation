# Hotel Reservation API

## 📌 Descrição

Este é um projeto de API para um sistema de reserva de hotéis. Os usuários podem visualizar hotéis disponíveis e reservar um quarto. Para fazer uma reserva, é necessário estar autenticado.

## 🛠 Tecnologias Utilizadas

- **TypeScript**
- **Node.js**
- **Express.js**
- **MongoDB (Mongoose)**
- **Docker (Opcional, para o banco de dados)**

## 🚀 Como Executar o Projeto

### 1️⃣ Instalar dependências

```sh
npm install
```

### 2️⃣ Configurar variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto e defina:

```env
MONGO_URI=mongodb://localhost:27017/hotel-reservations
PORT=3000
```

### 3️⃣ Rodar o servidor

```sh
npm run dev
```

O servidor será iniciado em `http://localhost:3000`

## 🔄 Rotas da API

### 📌 Reservas

- **GET** `/api/reservations` - Listar todas as reservas (requer autenticação)
- **POST** `/api/reservations` - Criar uma nova reserva (requer autenticação)
- **GET** `/api/reservations/:id` - Buscar uma reserva por ID
- **PUT** `/api/reservations/:id` - Atualizar uma reserva (requer autenticação)
- **DELETE** `/api/reservations/:id` - Excluir uma reserva (requer autenticação)

## 🐳 Rodando MongoDB com Docker (Opcional)

Se não quiser instalar o MongoDB localmente, use Docker:

```sh
docker run --name mongodb -d -p 27017:27017 mongo
```

Isso iniciará um container com o MongoDB rodando na porta 27017.

## 📌 Autor

Projeto desenvolvido por **Felipe Alves** para a disciplina **Programação 5**. 😃
