const express = require('express');
const pool = require('./database');
const app = express();


app.use(express.json());
app.use(express.static(__dirname + '/public'));

const PORT = 3000;

pool.query('SELECT NOW()')
    .then(resultado => {
        console.log('Banco de dados conectado!');
        console.log(resultado.rows);
    })
    .catch(erro => {
        console.error('Erro ao conectar ao banco:', erro);
    });

app.get('/transacoes', async (req, res) => {
    try {
        const resultado = await pool.query('SELECT * FROM transacoes');
        res.json(resultado.rows);
    } catch (erro) {
        res.status(500).json({
            mensagem: "Erro ao buscar transações"
        });
    }
});

app.get('/transacoes', (req, res) => {
    res.json(transacoes);
});

function validarTransacao(dados) {

    if (!dados.descricao) {
        return "A descrição é obrigatória";
    }

    if (!Number.isFinite(dados.valor) || dados.valor <= 0) {
        return "O valor deve ser um número maior que zero";
    }

    const tiposValidos = ["receita", "despesa"];

    if (!tiposValidos.includes(dados.tipo)) {
        return "O tipo deve ser receita ou despesa";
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

    if (!categoriasValidas.includes(dados.categoria)) {
        return "Categoria inválida";
    }

    const data = new Date(dados.data);

    if (typeof dados.data !== "string" || Number.isNaN(data.getTime())) {
        return "Data inválida";
    }

    return null;
}

app.post('/transacoes', async (req, res) => {

    const erro = validarTransacao(req.body);

    if (erro !== null) {
        return res.status(400).json({
            mensagem: erro
        });
    }

    try {
        const resultado = await pool.query(
            `INSERT INTO transacoes
            (descricao, valor, tipo, categoria, data)
            VALUES ($1, $2, $3, $4, $5)
            RETURNING *`,
            [
                req.body.descricao,
                req.body.valor,
                req.body.tipo,
                req.body.categoria,
                req.body.data
            ]
        );

        res.status(201).json(resultado.rows[0]);

    } catch (erro) {
        res.status(500).json({
            mensagem: "Erro ao cadastrar transação"
        });
    }
});

app.get('/transacoes/:id', async (req, res) => {
    const id = Number(req.params.id);

    try {
        const resultado = await pool.query(
            'SELECT * FROM transacoes WHERE id = $1',
            [id]
        );

        if (resultado.rows.length === 0) {
            return res.status(404).json({
                mensagem: "Transação não encontrada"
            });
        }

        res.json(resultado.rows[0]);

    } catch (erro) {
        res.status(500).json({
            mensagem: "Erro ao buscar transação"
        });
    }
});

app.delete('/transacoes/:id', async (req, res) => {

    const id = Number(req.params.id);

    try {
        const resultado = await pool.query(
            'DELETE FROM transacoes WHERE id = $1',
            [id]
        );

        if (resultado.rowCount === 0) {
            return res.status(404).json({
                mensagem: "Transação não encontrada"
            });
        }

        res.status(200).json({
            mensagem: "Transação excluída com sucesso!"
        });

    } catch (erro) {
        res.status(500).json({
            mensagem: "Erro ao excluir transação"
        });
    }
});

app.put('/transacoes/:id', async (req, res) => {

    const id = Number(req.params.id);
    const erro = validarTransacao(req.body);

    if (erro !== null) {
        return res.status(400).json({
            mensagem: erro
        });
    }

    try {
        const resultado = await pool.query(
            `UPDATE transacoes
            SET descricao = $1,
                valor = $2,
                tipo = $3,
                categoria = $4,
                data = $5
            WHERE id = $6
            RETURNING *`,
            [
                req.body.descricao,
                req.body.valor,
                req.body.tipo,
                req.body.categoria,
                req.body.data,
                id
            ]
        );

        if (resultado.rowCount === 0) {
            return res.status(404).json({
                mensagem: "Transação não encontrada"
            });
        }

        res.status(200).json(resultado.rows[0]);

    } catch (erro) {
        res.status(500).json({
            mensagem: "Erro ao atualizar transação"
        });
    }
});

app.listen(PORT, () => {
    console.log('Servidor rodando na porta 3000');
});