 APIs Node.js — Clientes, Fornecedores e Funcionários

Projeto desenvolvido para a atividade da aula PW II, utilizando Node.js, Express e Thunder Client.
Feito por: Maria Eduarda Silvestre Marcon e Felipe Drigo Binatto

A aplicação consiste em uma API REST simples para gerenciamento de Clientes, Fornecedores e Funcionários, permitindo cadastrar, consultar e atualizar registros.

📚 Sobre o projeto

O objetivo deste projeto é praticar a criação de APIs utilizando:

 Node.js
 Express
 Thunder Client
 API REST
 Rotas organizadas em arquivos separados

A API possui operações de:

Método	Descrição
GET	Lista todos os registros
GET /:id	Busca um registro específico
POST	Cadastra um novo registro
PUT /:id	Atualiza um registro existente
📁 Estrutura do projeto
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

⚙️ Tecnologias utilizadas
Node.js

Ambiente utilizado para executar o JavaScript no servidor.

Express

Framework utilizado para criação do servidor e gerenciamento das rotas da API.

Thunder Client

Extensão utilizada para realizar os testes das requisições HTTP.

🖥️ Como executar o projeto
1. Clonar o repositório
git clone https://github.com/DudaMarcon/APIs_Node.git

2. Entrar na pasta
cd APIs_Node

3. Instalar as dependências
npm install

4. Iniciar o servidor
node app.js


O servidor estará disponível em:

http://localhost:3000

🔗 Rotas da API
👥 Clientes
Listar clientes
GET http://localhost:3000/clientes


Retorna todos os clientes cadastrados.

Buscar cliente por ID
GET http://localhost:3000/clientes/:id


Exemplo:

GET http://localhost:3000/clientes/1

Cadastrar cliente
POST http://localhost:3000/clientes


Exemplo de corpo JSON:

{
  "nome": "Maria Silva",
  "email": "maria@email.com",
  "telefone": "11999999999"
}

Atualizar cliente
PUT http://localhost:3000/clientes/:id


Exemplo:

PUT http://localhost:3000/clientes/1


Exemplo de corpo JSON:

{
  "nome": "Maria Souza",
  "email": "maria.souza@email.com",
  "telefone": "11888888888"
}

🏢 Fornecedores
Listar fornecedores
GET http://localhost:3000/fornecedores

Buscar fornecedor por ID
GET http://localhost:3000/fornecedores/:id


Exemplo:

GET http://localhost:3000/fornecedores/1

Cadastrar fornecedor
POST http://localhost:3000/fornecedores


Exemplo de corpo JSON:

{
  "nome": "Tech Solutions",
  "cnpj": "12.345.678/0001-90",
  "telefone": "1133334444"
}

Atualizar fornecedor
PUT http://localhost:3000/fornecedores/:id


Exemplo:

PUT http://localhost:3000/fornecedores/1

👨‍💼 Funcionários
Listar funcionários
GET http://localhost:3000/funcionarios

Buscar funcionário por ID
GET http://localhost:3000/funcionarios/:id


Exemplo:

GET http://localhost:3000/funcionarios/1

Cadastrar funcionário
POST http://localhost:3000/funcionarios


Exemplo de corpo JSON:

{
  "nome": "João Santos",
  "cargo": "Desenvolvedor",
  "salario": 3500
}

Atualizar funcionário
PUT http://localhost:3000/funcionarios/:id


Exemplo:

PUT http://localhost:3000/funcionarios/1

🧪 Testes com Thunder Client

Todos os endpoints da API devem ser testados utilizando o Thunder Client.

Checklist dos testes

 GET /clientes

 GET /clientes/:id

 POST /clientes

 PUT /clientes/:id

 GET /fornecedores

 GET /fornecedores/:id

 POST /fornecedores

 PUT /fornecedores/:id

 GET /funcionarios

 GET /funcionarios/:id

 POST /funcionarios

 PUT /funcionarios/:id

Os testes deverão ser gravados/salvos no Thunder Client, conforme solicitado na atividade.

📌 Resumo das rotas

| Recurso | GET | GET
