
const formulario = document.getElementById('form-transacao');
const descricao = document.getElementById('descricao');
const valor = document.getElementById('valor');
const tipo = document.getElementById('tipo');
const categoria = document.getElementById('categoria');
const data = document.getElementById('data');
const listaTransacoes = document.getElementById('lista-transacoes');
const saldo = document.getElementById('saldo');
const receitas = document.getElementById('receitas');
const despesas = document.getElementById('despesas');

let idEmEdicao = null;

formulario.addEventListener('submit', async (evento) => {
    evento.preventDefault();

    const transacao = {
        descricao: descricao.value,
        valor: Number(valor.value),
        tipo: tipo.value,
        categoria: categoria.value,
        data: data.value
    };

    let url = '/transacoes';
    let metodo = 'POST';

    if (idEmEdicao !== null) {
        url = `/transacoes/${idEmEdicao}`;
        metodo = 'PUT';
    }

    const resposta = await fetch(url, {
        method: metodo,
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(transacao)
    });

    const resultado = await resposta.json();

    console.log(resultado);

    if (resposta.ok) {
        idEmEdicao = null;
        formulario.reset();
        await buscarTransacoes();
    }
});

// Buscar transações

async function buscarTransacoes() {
    const resposta = await fetch('/transacoes', {
        method: 'GET'
    });

    const transacoes = await resposta.json();

    calcularResumo(transacoes);

    listaTransacoes.innerHTML = '';

    for (const transacao of transacoes) {
        const linha = document.createElement('tr');

        const celulaDescricao = document.createElement('td');
        celulaDescricao.textContent = transacao.descricao;
        linha.appendChild(celulaDescricao);

        const celulaValor = document.createElement('td');
        celulaValor.textContent = Number(transacao.valor).toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        });
        linha.appendChild(celulaValor);

        const celulaTipo = document.createElement('td');
        celulaTipo.textContent = transacao.tipo;
        celulaTipo.classList.add(transacao.tipo);
        celulaValor.classList.add(transacao.tipo);
        linha.appendChild(celulaTipo);

        const celulaCategoria = document.createElement('td');
        celulaCategoria.textContent = transacao.categoria;
        linha.appendChild(celulaCategoria);

        const celulaData = document.createElement('td');
        celulaData.textContent = new Date(transacao.data).toLocaleDateString('pt-BR');
        linha.appendChild(celulaData);

        const celulaAcoes = document.createElement('td');

        const botaoExcluir = document.createElement('button');
        botaoExcluir.textContent = 'Excluir';

        botaoExcluir.addEventListener('click', async () => {
            await excluirTransacao(transacao.id);
        });

        celulaAcoes.appendChild(botaoExcluir);

        const botaoEditar = document.createElement('button');
        botaoEditar.textContent = 'Editar';

        botaoEditar.addEventListener('click', () => {
            editarTransacao(transacao);
        });

        celulaAcoes.appendChild(botaoEditar);

        linha.appendChild(celulaAcoes);

        listaTransacoes.appendChild(linha);
    }
}

// Calcular resumo financeiro

function calcularResumo(transacoes) {
    let totalReceitas = 0;
    let totalDespesas = 0;

    for (const transacao of transacoes) {
        if (transacao.tipo === 'receita') {
            totalReceitas = totalReceitas + Number(transacao.valor);
        } else {
            totalDespesas = totalDespesas + Number(transacao.valor);
        }
    }

    const totalSaldo = totalReceitas - totalDespesas;

    saldo.textContent = totalSaldo.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    });

    receitas.textContent = totalReceitas.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    });

    despesas.textContent = totalDespesas.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    });
}

// Excluir transação

async function excluirTransacao(id) {
    const confirmado = confirm('Deseja realmente excluir esta transação?');

    if (!confirmado) {
        return;
    }

    const resposta = await fetch(`/transacoes/${id}`, {
        method: 'DELETE'
    });

    const resultado = await resposta.json();

    console.log(resultado);

    if (resposta.ok) {
        if (idEmEdicao === id) {
            idEmEdicao = null;
            formulario.reset();
        }

        await buscarTransacoes();
    }
}

// Editar transação

function editarTransacao(transacao) {
    idEmEdicao = transacao.id;

    descricao.value = transacao.descricao;
    valor.value = transacao.valor;
    tipo.value = transacao.tipo;
    categoria.value = transacao.categoria;
    data.value = transacao.data.split('T')[0];
}

// Carregamento inicial

buscarTransacoes();
