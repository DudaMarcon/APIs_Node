const express = require("express");
const app = express();

//Permite que o servidor entenda dados enviados em JSON
app.use(express.json());
//Permite que o servidor entenda dados enviados por formulários HTML.
app.use(express.urlencoded({ extended: true }));

// Importando rotas
const clienteRoutes = require("./routes/clienteRoutes");
const fornecedorRoutes = require("./routes/fornecedorRoutes");
const funcionarioRoutes = require("./routes/funcionarioRoutes");
const alunoRoutes = require("./routes/alunoRoutes");

// Prefixo das rotas
app.use("/cliente", clienteRoutes);
app.use("/fornecedor", fornecedorRoutes);
app.use("/funcionario", funcionarioRoutes);
app.use("/aluno", alunoRoutes);

// Rota principal
app.get("/", (req, res) => {
  res.send("Servidor funcionando!");
});

app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});