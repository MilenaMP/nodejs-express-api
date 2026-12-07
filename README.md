# 🎬 Movies REST API

API REST desenvolvida com **Node.js, Express e TypeScript**, como projeto prático da formação Node.js da DIO. A aplicação permite consultar, cadastrar, atualizar e remover filmes, além de disponibilizar uma rota para consulta de gêneros.

O projeto foi desenvolvido com foco nos fundamentos de desenvolvimento back-end, organização em camadas, criação de endpoints REST e persistência de dados utilizando arquivos JSON.

## 🚀 Tecnologias

- **Node.js** — ambiente de execução JavaScript.
- **TypeScript** — tipagem estática.
- **Express** — construção da API REST.
- **fs/promises** — leitura e escrita assíncrona de arquivos.
- **tsx** — execução de arquivos TypeScript durante o desenvolvimento.
- **tsup** — ferramenta de build.

## ✨ Funcionalidades

- Listagem de todos os filmes.
- Busca de filme por ID.
- Cadastro de filmes.
- Atualização das informações de detalhes de um filme.
- Exclusão de filmes.
- Listagem de gêneros.
- Persistência dos dados em arquivos JSON.

## 📁 Estrutura do projeto

```text
nodejs-express-api/
├── src/
│   ├── controllers/
│   │   ├── genres-controller.ts
│   │   └── movies-controller.ts
│   ├── data/
│   │   ├── genres.json
│   │   └── movies.json
│   ├── models/
│   │   ├── details-model.ts
│   │   ├── genre-model.ts
│   │   ├── http-response-model.ts
│   │   └── movie-model.ts
│   ├── repositories/
│   │   ├── genres-repository.ts
│   │   └── movies-repository.ts
│   ├── services/
│   │   ├── genres-service.ts
│   │   └── movies-service.ts
│   ├── utils/
│   │   └── https-helper.ts
│   ├── app.ts
│   ├── router.ts
│   └── server.ts
├── .env
├── .gitignore
├── package.json
├── package-lock.json
└── tsconfig.json
```

## ⚙️ Configuração e execução

### 1. Clone o repositório

```bash
git clone https://github.com/MilenaMP/nodejs-express-api
```

### 2. Acesse a pasta do projeto

```bash
cd nodejs-express-api
```

### 3. Instale as dependências

```bash
npm install
```

### 4. Configure as variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
PORT=3333
```

### 5. Execute a aplicação

```bash
npm run start:dev
```

A API estará disponível em:

```text
http://localhost:3333
```

## 📌 Endpoints da API

A aplicação utiliza o prefixo `/api` para suas rotas.

| Método | Endpoint | Descrição |
|---|---|---|
| GET | `/api/movies` | Lista todos os filmes |
| GET | `/api/movies/:id` | Busca um filme pelo ID |
| POST | `/api/movies` | Cadastra um novo filme |
| PATCH | `/api/movies/:id` | Atualiza os detalhes de um filme |
| DELETE | `/api/movies/:id` | Remove um filme |
| GET | `/api/genres` | Lista os gêneros disponíveis |

### Exemplos de requisições

**GET — Listar filmes**

```http
GET /api/movies
```

**GET — Buscar filme por ID**

```http
GET /api/movies/1
```

**POST — Cadastrar filme**

```http
POST /api/movies
Content-Type: application/json
```

Exemplo de corpo da requisição:

```json
{
  "id": 47,
  "name": "Duna",
  "franchise": "Duna",
  "director": "Denis Villeneuve",
  "genre": "Ficção científica",
  "releaseYear": 2021,
  "duration": 155,
  "details": {
    "synopsis": "Um jovem herdeiro precisa enfrentar desafios em um planeta desértico.",
    "classification": "14 anos",
    "language": "Inglês"
  }
}
```

**PATCH — Atualizar detalhes de um filme**

```http
PATCH /api/movies/1
Content-Type: application/json
```

Exemplo de corpo da requisição:

```json
{
  "synopsis": "Nova sinopse do filme.",
  "classification": "12 anos",
  "language": "Português"
}
```

A atualização substitui o objeto `details` do filme pelos dados enviados.

**DELETE — Remover filme**

```http
DELETE /api/movies/1
```

**GET — Listar gêneros**

```http
GET /api/genres
```

## 📡 Respostas HTTP

| Código | Descrição |
|---|---|
| 200 | Requisição realizada com sucesso |
| 201 | Recurso criado com sucesso |
| 204 | Requisição processada sem conteúdo |
| 400 | Requisição inválida |

## 🏗️ Organização da aplicação

O projeto utiliza uma arquitetura em camadas para separar as responsabilidades:

- **Controllers:** recebem as requisições HTTP e retornam as respostas.
- **Services:** concentram a lógica de negócio da aplicação.
- **Repositories:** realizam as operações de leitura e escrita dos dados.
- **Models:** definem os modelos e estruturas utilizados.
- **Data:** armazena os dados dos filmes e gêneros em arquivos JSON.
- **Utils:** reúne funções auxiliares, como os tratamentos de respostas HTTP.

## 💾 Persistência de dados

Os dados são armazenados em arquivos JSON dentro da pasta `src/data`.

O módulo `fs/promises` é utilizado para realizar operações assíncronas de leitura e escrita, permitindo que os dados cadastrados, atualizados ou removidos sejam persistidos nos arquivos.

## 🎯 Objetivos de aprendizagem

- Desenvolver uma API REST com Node.js e Express.
- Utilizar TypeScript em aplicações back-end.
- Compreender a organização de projetos em camadas.
- Implementar operações CRUD.
- Trabalhar com métodos HTTP e códigos de status.
- Utilizar módulos nativos do Node.js para manipulação de arquivos.
- Implementar persistência de dados utilizando JSON.

## 📚 Formação

Projeto desenvolvido durante a formação **Node.js** da [DIO](https://www.dio.me/curso-node-js).

## ✅ Status do projeto

**Concluído** — versão desenvolvida para a finalização do projeto prático da formação Node.js da DIO.

O código poderá receber melhorias e novas funcionalidades futuramente.