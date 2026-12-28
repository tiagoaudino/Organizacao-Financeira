const express = require('express');
const app = express();

app.use(express.json());

const PORT = 3000;

app.get('/', (req, res) => {
    res.send('API de controle financeiro funcionando!');
});

const transacoes = [];
let proximoId = 1;

app.get('/transacoes', (req, res) => {
    res.json(transacoes);
});

app.post('/transacoes', (req, res) => {

    if (!req.body.descricao) {
        return res.status(400).json({
            mensagem: "A descrição é obrigatória"
        });
    }

    if (!Number.isFinite(req.body.valor) || req.body.valor <= 0) {
        return res.status(400).json({
            mensagem: "O valor deve ser um número maior que zero"
        });
    }

    const tiposValidos = ["receita", "despesa"];

    if (!tiposValidos.includes(req.body.tipo)) {
        return res.status(400).json({
            mensagem: "O tipo deve ser receita ou despesa"
        });
    }

    const categoriasValidas = [
        "alimentacao",
        "transporte",
        "lazer",
        "educacao",
        "salario",
        "moradia",
        "saude",
        "outros"
    ];

    if (!categoriasValidas.includes(req.body.categoria)) {
        return res.status(400).json({
            mensagem: "Categoria inválida"
        });
    }

    const data = new Date(req.body.data);

    if (typeof req.body.data !== "string" || Number.isNaN(data.getTime())) {
        return res.status(400).json({
            mensagem: "Data inválida"
        });
    }

    const transacao = {
        id: proximoId,
        descricao: req.body.descricao,
        valor: req.body.valor,
        tipo: req.body.tipo,
        categoria: req.body.categoria,
        data: req.body.data
    };

    transacoes.push(transacao);
    proximoId++;

    res.status(201).json(transacao);
});

app.get('/transacoes/:id', (req, res) => {
    const id = Number(req.params.id);
    const resultado = transacoes.find(transacao => transacao.id === id);

    if (resultado === undefined) {
        return res.status(404).json({
            mensagem: "Transação não encontrada"
        });
    }

    res.json(resultado);
});

app.delete('/transacoes/:id', (req, res) => {
    const id = Number(req.params.id);
    const indice = transacoes.findIndex(transacao => transacao.id === id);

    if (indice === -1) {
        return res.status(404).json({
            mensagem: "Transação não encontrada"
        });
    }

    transacoes.splice(indice, 1);

    return res.status(200).json({
        mensagem: "Transação excluída com sucesso!"
    });
});

app.put('/transacoes/:id', (req, res) => {
    const id = Number(req.params.id);
    const resultado = transacoes.find(transacao => transacao.id === id);

    if (resultado === undefined) {
        return res.status(404).json({
            mensagem: "Transação não encontrada"
        });
    }

    resultado.descricao = req.body.descricao;
    resultado.valor = req.body.valor;
    resultado.tipo = req.body.tipo;
    resultado.categoria = req.body.categoria;
    resultado.data = req.body.data;

    return res.status(200).json(resultado);
});

app.listen(PORT, () => {
    console.log('Servidor rodando na porta 3000');
});