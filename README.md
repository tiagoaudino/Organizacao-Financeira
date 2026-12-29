# Controle Financeiro

Aplicação web de controle financeiro pessoal, desenvolvida para facilitar o gerenciamento de receitas e despesas, permitindo acompanhar movimentações financeiras e consultar o saldo atualizado.

O projeto foi desenvolvido com o objetivo de consolidar conhecimentos em desenvolvimento Full Stack, construção de APIs REST, integração com bancos de dados relacionais e manipulação do DOM com JavaScript puro.

## Funcionalidades

- Cadastro de receitas e despesas.
- Consulta do histórico de transações.
- Edição de transações existentes.
- Exclusão de transações com confirmação.
- Organização de transações por categoria e data.
- Cálculo automático de saldo, receitas e despesas.
- Atualização dinâmica da interface sem recarregar a página.
- Validação de dados no back-end.
- Persistência de dados em banco relacional.
- Interface responsiva.

## Tecnologias utilizadas

### Front-end

- HTML5
- CSS3
- JavaScript

### Back-end

- Node.js
- Express.js
- API REST

### Banco de dados

- PostgreSQL
- Biblioteca node-postgres (pg)

### Ferramentas

- Visual Studio Code
- Git e GitHub
- pgAdmin
- npm

## Estrutura do projeto

```text
controle-financeiro/
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
├── database.js
├── server.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## API REST

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | /transacoes | Lista todas as transações |
| GET | /transacoes/:id | Busca uma transação pelo ID |
| POST | /transacoes | Cadastra uma nova transação |
| PUT | /transacoes/:id | Atualiza uma transação |
| DELETE | /transacoes/:id | Exclui uma transação |

## Banco de dados

O sistema utiliza PostgreSQL para armazenar as movimentações financeiras.

A tabela de transações possui a seguinte estrutura:

```sql
CREATE TABLE transacoes (
    id SERIAL PRIMARY KEY,
    descricao VARCHAR(255) NOT NULL,
    valor NUMERIC(10,2) NOT NULL,
    tipo VARCHAR(10) NOT NULL,
    categoria VARCHAR(50) NOT NULL,
    data DATE NOT NULL
);
```

As consultas SQL utilizam parâmetros para evitar injeção de SQL.

## Como executar o projeto

### Pré-requisitos

- Node.js 20.6 ou superior
- PostgreSQL
- npm

### 1. Instale as dependências

```bash
npm install
```

### 2. Configure o banco de dados

Crie um banco de dados PostgreSQL chamado `controle_financeiro` e execute o comando SQL apresentado na seção anterior.

### 3. Configure as variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
DB_PASSWORD=sua_senha
```

A conexão com o banco é configurada no arquivo `database.js`.

O arquivo `.env` não deve ser versionado, pois contém informações sensíveis.

### 4. Inicie o servidor

```bash
node --env-file=.env server.js
```

### 5. Acesse a aplicação

```text
http://localhost:3000
```

## Aprendizados

Durante o desenvolvimento deste projeto, foram praticados conceitos como:

- Arquitetura cliente-servidor.
- Desenvolvimento de APIs REST.
- Métodos HTTP e códigos de status.
- Operações CRUD.
- Programação assíncrona com async/await.
- Consumo de APIs com Fetch API.
- Manipulação do DOM e eventos.
- Integração entre front-end, back-end e banco de dados.
- Consultas SQL parametrizadas.
- Validação de dados e variáveis de ambiente.
- Controle de versão com Git.

## Melhorias futuras

- Autenticação de usuários.
- Filtros por período e categoria.
- Gráficos de receitas e despesas.
- Relatórios financeiros mensais.
- Definição de metas financeiras.
- Tratamento de erros na interface.
- Deploy da aplicação.

## Autor

**Tiago Scopel Audino**

Estudante de Engenharia de Software na PUCRS.

[GitHub](https://github.com/tiagoaudino)
<img width="1898" height="921" alt="image" src="https://github.com/user-attachments/assets/1314cdbc-a60a-4288-8874-d3e071c92d8c" />
<img width="1597" height="483" alt="image" src="https://github.com/user-attachments/assets/be27f65f-d71a-4714-a8bf-89314678ecb8" />

