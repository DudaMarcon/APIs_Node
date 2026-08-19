# APIs Node.js — Clientes, Fornecedores e Funcionários

Projeto desenvolvido para a atividade da aula PW II, utilizando Node.js, Express e Thunder Client.  
Feito por: Maria Eduarda Silvestre Marcon e Felipe Drigo Binatto

A aplicação consiste em uma API REST simples para gerenciamento de Clientes, Fornecedores e Funcionários, permitindo cadastrar, consultar e atualizar registros.

## 📚 Sobre o projeto

O objetivo deste projeto é praticar a criação de APIs utilizando:

- Node.js
- Express
- Thunder Client
- API REST
- Rotas organizadas em arquivos separados

A API possui operações de:

| Método | Descrição |
|---|---|
| GET | Lista todos os registros |
| GET /:id | Busca um registro específico |
| POST | Cadastra um novo registro |
| PUT /:id | Atualiza um registro existente |

## 📁 Estrutura do projeto

```text
APIs_Node/
│
├── app.js
├── package.json
│
├── routes/
│   ├── clienteRoutes.js
│   ├── fornecedorRoutes.js
│   └── funcionarioRoutes.js
│
└── README.md
```

## ⚙️ Tecnologias utilizadas

### Node.js

Ambiente utilizado para executar o JavaScript no servidor.

### Express

Framework utilizado para criação do servidor e gerenciamento das rotas da API.

### Thunder Client

Extensão utilizada para realizar os testes das requisições HTTP.

## 🖥️ Como executar o projeto

### 1. Clonar o repositório

```bash
git clone https://github.com/DudaMarcon/APIs_Node.git
```

### 2. Entrar na pasta

```bash
cd APIs_Node
```

### 3. Instalar as dependências

```bash
npm install
```

### 4. Iniciar o servidor

```bash
node app.js
```

O servidor estará disponível em:

```text
http://localhost:3000
```

## 🔗 Rotas da API

### 👥 Clientes

### Listar clientes

```http
GET http://localhost:3000/clientes
```

Retorna todos os clientes cadastrados.

### Buscar cliente por ID

```http
GET http://localhost:3000/clientes/:id
```

Exemplo:

```http
GET http://localhost:3000/clientes/1
```

### Cadastrar cliente

```http
POST http://localhost:3000/clientes
```

Exemplo de corpo JSON:

```json
{
  "nome": "Maria Silva",
  "email": "maria@email.com",
  "telefone": "11999999999"
}
```

### Atualizar cliente

```http
PUT http://localhost:3000/clientes/:id
```

Exemplo:

```http
PUT http://localhost:3000/clientes/1
```

Exemplo de corpo JSON:

```json
{
  "nome": "Maria Souza",
  "email": "maria.souza@email.com",
  "telefone": "11888888888"
}
```

## 🏢 Fornecedores

### Listar fornecedores

```http
GET http://localhost:3000/fornecedores
```

### Buscar fornecedor por ID

```http
GET http://localhost:3000/fornecedores/:id
```

Exemplo:

```http
GET http://localhost:3000/fornecedores/1
```

### Cadastrar fornecedor

```http
POST http://localhost:3000/fornecedores
```

Exemplo de corpo JSON:

```json
{
  "nome": "Tech Solutions",
  "cnpj": "12.345.678/0001-90",
  "telefone": "1133334444"
}
```

### Atualizar fornecedor

```http
PUT http://localhost:3000/fornecedores/:id
```

Exemplo:

```http
PUT http://localhost:3000/fornecedores/1
```

## 👨‍💼 Funcionários

### Listar funcionários

```http
GET http://localhost:3000/funcionarios
```

### Buscar funcionário por ID

```http
GET http://localhost:3000/funcionarios/:id
```

Exemplo:

```http
GET http://localhost:3000/funcionarios/1
```

### Cadastrar funcionário

```http
POST http://localhost:3000/funcionarios
```

Exemplo de corpo JSON:

```json
{
  "nome": "João Santos",
  "cargo": "Desenvolvedor",
  "salario": 3500
}
```

### Atualizar funcionário

```http
PUT http://localhost:3000/funcionarios/:id
```

Exemplo:

```http
PUT http://localhost:3000/funcionarios/1
```

## 🧪 Testes com Thunder Client

Todos os endpoints da API devem ser testados utilizando o Thunder Client.


Os testes deverão ser gravados/salvos no Thunder Client, conforme solicitado na atividade.

## 📌 Resumo das rotas

| Recurso | GET | GET /:id | POST | PUT /:id |
|---|---|---|---|---|
| Clientes | /clientes | /clientes/:id | /clientes | /clientes/:id |
| Fornecedores | /fornecedores | /fornecedores/:id | /fornecedores | /fornecedores/:id |
| Funcionários | /funcionarios | /funcionarios/:id | /funcionarios | /funcionarios/:id |

