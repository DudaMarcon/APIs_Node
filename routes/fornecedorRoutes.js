const express = require("express");
const router = express.Router();

let fornecedores = [
    {
        id: 1,
        nome: "Vinicius Drigo Binatto",
        descricao: "Fornecedor de componentes elétricos"
    },
    {
        id: 2,
        nome: "Isabela Stetz",
        descricao: "Fornecedora de cana-de-açucar"
    }
];

//rota para mostrar todas as fornecedors
router.get("/", (req, res) => {
    res.status(200).json(fornecedores);
});

//rota por ID
router.get("/:id", (req, res) => {
    let id = Number(req.params.id);
    let fornecedor = fornecedores.find(cat => cat.id === id);

    if (!fornecedor) {
        return res.status(404).json({
            mensagem: 'fornecedor não encontrado'
        });
    }

    res.status(200).json(fornecedor);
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
        id: fornecedores.length + 1,
        nome,
        descricao,
    };

    fornecedores.push(novoRegistro);
    res.status(201).json(novoRegistro);
});

//rota editar - put
router.put("/:id", (req, res) => {

    let id = Number(req.params.id);
    let fornecedor = fornecedores.find(cat => cat.id === id);
    let { nome, descricao } = req.body;

    if (!fornecedor) {
        return res.status(404).json({
            mensagem: 'fornecedor não encontrado'
        });
    }

    fornecedor.nome = nome;
    fornecedor.descricao = descricao;

    res.status(200).json({
        mensagem : "fornecedor Atualizado",
        fornecedor
    });
});

//excluir registro
router.delete("/:id", (req, res) => { 
    let id = parseInt(req.params.id);
    let indice = fornecedores.findIndex((c) => c.id === id);

    if (indice === -1) {
        return res.status(404).json({mensagem: "Fornecedor não encontrado"});
    } 

    fornecedores.splice(indice, 1);

    res.json({mensagem: "Fornecedor removido com sucesso"});
});

module.exports = router;