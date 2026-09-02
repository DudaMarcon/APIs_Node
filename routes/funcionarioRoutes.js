const express = require("express");
const router = express.Router();

let funcionarios = [
    {
        id: 1,
        nome: "Predo Borges",
        descricao: "Chefe de todos"
    },
    {
        id: 2,
        nome: "Lucas Borges",
        descricao: "Secretário do chefe"
    }
];

//rota para mostrar todas as funcionarios
router.get("/", (req, res) => {
    res.status(200).json(funcionarios);
});

//rota por ID
router.get("/:id", (req, res) => {
    let id = Number(req.params.id);
    let funcionario = funcionarios.find(cat => cat.id === id);

    if (!funcionario) {
        return res.status(404).json({
            mensagem: 'funcionário não encontrado'
        });
    }

    res.status(200).json(funcionario);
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
        id: funcionarios.length + 1,
        nome,
        descricao,
    };

    funcionarios.push(novoRegistro);
    res.status(201).json(novoRegistro);
});

//rota editar - put
router.put("/:id", (req, res) => {

    let id = Number(req.params.id);
    let funcionario = funcionarios.find(cat => cat.id === id);
    let { nome, descricao } = req.body;

    if (!funcionario) {
        return res.status(404).json({
            mensagem: 'funcionário não encontrado'
        });
    }

    funcionario.nome = nome;
    funcionario.descricao = descricao;

    res.status(200).json({
        mensagem : "funcionário Atualizado",
        funcionario
    });
});

//excluir registro
router.delete("/:id", (req, res) => { 
    let id = parseInt(req.params.id);
    let indice = funcionarios.findIndex((c) => c.id === id);

    if (indice === -1) {
        return res.status(404).json({mensagem: "Funcionário não encontrado"});
    } 

    funcionarios.splice(indice, 1);

    res.json({mensagem: "Funcionário removido com sucesso"});
});

module.exports = router;