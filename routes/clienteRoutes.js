const express = require("express");
const router = express.Router();

let clientes = [
    {
        id: 1,
        nome: "Felipe Drigo Binatto",
        descricao: "2°DS/AMS"
    },
    {
        id: 2,
        nome: "Maria Eduarda",
        descricao: "2°DS/AMS"
    }
];

//rota para mostrar todas as clientes
router.get("/", (req, res) => {
    res.status(200).json(clientes);
});

//rota por ID
router.get("/:id", (req, res) => {
    let id = Number(req.params.id);
    let cliente = clientes.find(cat => cat.id === id);

    if (!cliente) {
        return res.status(404).json({
            mensagem: 'cliente não encontrado'
        });
    }

    res.status(200).json(cliente);
});

//rota salvar - post
router.post("/", (req, res) => {
    let { nome, descricao } = req.body;

    if (!nome) {
        return res.status(400).json({
            mensagem: "O nome é obrigatório"
        });
    }

    let novoRegistro = {
        id: clientes.length + 1,
        nome,
        descricao,
    };

    clientes.push(novoRegistro);
    res.status(201).json(novoRegistro);
});

//rota editar - put
router.put("/:id", (req, res) => {

    let id = Number(req.params.id);
    let cliente = clientes.find(cat => cat.id === id);
    let { nome, descricao } = req.body;

    if (!cliente) {
        return res.status(404).json({
            mensagem: 'cliente não encontrado'
        });
    }

    cliente.nome = nome;
    cliente.descricao = descricao;

    res.status(200).json({
        mensagem : "cliente Atualizado",
        cliente
    });
});

//excluir registro
router.delete("/:id", (req, res) => { 
    let id = parseInt(req.params.id);
    let indice = clientes.findIndex((c) => c.id === id);

    if (indice === -1) {
        return res.status(404).json({mensagem: "Cliente não encontrado"});
    } 

    clientes.splice(indice, 1);

    res.json({mensagem: "Cliente removido com sucesso"});
});

module.exports = router;