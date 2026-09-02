const express = require("express");
const router = express.Router();

let alunos = [
    {
        id: 1,
        nome: "Felipe Drigo Binatto",
        turma: "2°/AMS",
        curso: "Desenvolvimento de Sistemas"
    },
    {
        id: 2,
        nome: "Maria Eduarda",
        turma: "2°/AMS",
        curso: "Desenvolvimento de Sistemas"
    }
];

//rota para mostrar todas as alunos
router.get("/", (req, res) => {
    res.status(200).json(alunos);
});

//rota por ID
router.get("/:id", (req, res) => {
    let id = Number(req.params.id);
    let aluno = alunos.find(cat => cat.id === id);

    if (!aluno) {
        return res.status(404).json({
            mensagem: 'aluno não encontrado'
        });
    }

    res.status(200).json(aluno);
});

//rota salvar - post
router.post("/", (req, res) => {
    let { nome, turma, curso } = req.body;

    if (!nome) {
        return res.status(400).json({
            mensagem: "O nome é obrigatório"
        });
    }

    let novoRegistro = {
        id: alunos.length + 1,
        nome,
        turma,
        curso,
    };

    alunos.push(novoRegistro);
    res.status(201).json(novoRegistro);
});

//rota editar - put
router.put("/:id", (req, res) => {

    let id = Number(req.params.id);
    let aluno = alunos.find(cat => cat.id === id);
    let { nome, turma, curso } = req.body;

    if (!aluno) {
        return res.status(404).json({
            mensagem: 'aluno não encontrado'
        });
    }

    aluno.nome = nome;
    aluno.turma = turma;
    aluno.curso = curso;

    res.status(200).json({
        mensagem : "aluno Atualizado",
        aluno
    });
});

//excluir registro
router.delete("/:id", (req, res) => { 
    let id = parseInt(req.params.id);
    let indice = alunos.findIndex((c) => c.id === id);

    if (indice === -1) {
        return res.status(404).json({mensagem: "aluno não encontrado"});
    } 

    alunos.splice(indice, 1);

    res.json({mensagem: "aluno removido com sucesso"});
});

module.exports = router;