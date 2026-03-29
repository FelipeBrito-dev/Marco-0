# 🚀 API Node.js com Arquitetura em Camadas

Este projeto é uma API simples em Node.js utilizando **Express**, estruturada em camadas para melhor organização, escalabilidade e manutenção.

---

## 📁 Estrutura do Projeto

```
meu-projeto/
│
├── core/
│   └── server.js          # Inicialização do servidor (porta)
│
├── backend/
│   ├── routes/
│   │   └── userRoutes.js  # Definição das rotas
│   │
│   └── controllers/
│       └── userController.js # Regras de negócio
│
├── app.js                 # Configuração principal da aplicação
└── package.json
```

---

## 🧠 Conceito da Arquitetura

O projeto foi dividido em camadas com responsabilidades bem definidas:

* **Core** → Responsável por subir o servidor e definir a porta
* **Backend** → Responsável pelas rotas e regras de negócio
* **App** → Faz a integração entre todas as camadas

---

## ⚙️ Tecnologias Utilizadas

* Node.js
* Express
* JavaScript (CommonJS)

---

## ▶️ Como Executar o Projeto

### 1. Instalar dependências

```
npm install express
```

### 2. Rodar o servidor

```
node core/server.js
```

---

## 🌐 Configuração da Porta

O servidor utiliza a porta **92** por padrão:

```js
const PORT = process.env.PORT || 92;
```

> ⚠️ Observação: portas abaixo de 1024 podem exigir permissões de administrador.

---

## 🔗 Rotas Disponíveis

### 🔐 Login

```
POST /api/login
```

### 📥 Exemplo de requisição:

```json
{
  "usuario": "admin",
  "senha": "1234"
}
```

### 📤 Respostas:

✔️ Sucesso:

```json
{
  "message": "Login realizado com sucesso"
}
```

❌ Erro:

```json
{
  "message": "Usuário ou senha inválidos"
}
```

---

## 🧩 Exemplo de Implementação

### 📌 core/server.js

```js
const app = require('../app');

const PORT = process.env.PORT || 92;

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
```

---

### 📌 app.js

```js
const express = require('express');
const app = express();

app.use(express.json());

const userRoutes = require('./backend/routes/userRoutes');

app.use('/api', userRoutes);

module.exports = app;
```

---

### 📌 backend/routes/userRoutes.js

```js
const express = require('express');
const router = express.Router();

const { login } = require('../controllers/userController');

router.post('/login', login);

module.exports = router;
```

---

### 📌 backend/controllers/userController.js

```js
exports.login = (req, res) => {
  const { usuario, senha } = req.body;

  if (usuario === 'admin' && senha === '1234') {
    return res.json({ message: 'Login realizado com sucesso' });
  }

  return res.status(401).json({ message: 'Usuário ou senha inválidos' });
};
```

---

## 💡 Boas Práticas Aplicadas

* Separação de responsabilidades
* Organização em camadas
* Código modular
* Fácil manutenção e escalabilidade

---

## 🚀 Próximos Passos

Você pode evoluir esse projeto adicionando:

* 🔐 Autenticação com JWT
* 🗄️ Banco de dados (MongoDB ou SQL)
* 🧱 Camada de Services e Repositories
* 🛡️ Middlewares de autenticação
* 📄 Documentação com Swagger

---

## 👨‍💻 Autor

Desenvolvido por você 🚀
