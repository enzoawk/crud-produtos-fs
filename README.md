# CRUD de Produtos

Projeto feito para uma avaliação técnica full stack.

A ideia do sistema é permitir cadastrar, listar, editar e excluir produtos. O projeto foi separado em duas partes: backend e frontend.

No backend usei Nest.js com Prisma e PostgreSQL.
No frontend usei Next.js com PrimeReact, React Query, React Hook Form e Zod.

## Tecnologias usadas

### Backend

* Nest.js
* TypeScript
* Prisma
* PostgreSQL
* Docker
* class-validator
* class-transformer

### Frontend

* Next.js
* TypeScript
* PrimeReact
* TanStack React Query
* React Hook Form
* Zod
* Axios

## Funcionalidades

O sistema possui as seguintes funcionalidades:

* cadastrar produto;
* listar produtos;
* buscar produto por ID;
* editar produto;
* excluir produto;
* validar os campos no backend;
* validar os campos no frontend;
* mostrar mensagens de sucesso e erro;
* pedir confirmação antes de excluir.

## Campos do produto

Cada produto possui:

| Campo      | Descrição                     |
| ---------- | ----------------------------- |
| id         | Código gerado automaticamente |
| nome       | Nome do produto               |
| preco      | Preço do produto              |
| quantidade | Quantidade em estoque         |

## Validações

As validações foram feitas no backend e também no formulário do frontend.

Regras usadas:

* o nome é obrigatório;
* o preço deve ser maior que zero;
* a quantidade deve ser um número inteiro maior ou igual a zero.

## Estrutura do projeto

```txt
PROJETO PRODUTOS CRUD/
  backend/
  frontend/
  docker-compose.yml
  README.md
```

## Como rodar o projeto

### Pré-requisitos

Para rodar o projeto, é necessário ter instalado:

* Node.js
* npm
* Docker Desktop
* Git

## 1. Clonar o repositório

```bash
git clone <url-do-repositorio>
cd "PROJETO PRODUTOS CRUD"
```

## 2. Subir o banco de dados

Na raiz do projeto, rode:

```bash
docker compose up -d
```

Esse comando sobe o PostgreSQL usando o arquivo `docker-compose.yml`.

## 3. Rodar o backend

Entre na pasta do backend:

```bash
cd backend
```

Instale as dependências:

```bash
npm install
```

Crie o arquivo `.env` com base no exemplo.

No Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

No Git Bash, Linux ou macOS:

```bash
cp .env.example .env
```

O `.env` deve ficar assim:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/produtos_db?schema=public"
```

Depois rode as migrations do Prisma:

```bash
npx prisma migrate dev
```

Inicie o backend:

```bash
npm run start:dev
```

O backend vai rodar em:

```txt
http://localhost:3001
```

## 4. Rodar o frontend

Abra outro terminal e entre na pasta do frontend:

```bash
cd frontend
```

Instale as dependências:

```bash
npm install
```

Crie o arquivo `.env.local` com base no exemplo.

No Windows PowerShell:

```powershell
Copy-Item .env.example .env.local
```

No Git Bash, Linux ou macOS:

```bash
cp .env.example .env.local
```

O `.env.local` deve ficar assim:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

Inicie o frontend:

```bash
npm run dev
```

O frontend vai rodar em:

```txt
http://localhost:3000
```

## Endpoints da API

| Método | Rota          | Descrição                |
| ------ | ------------- | ------------------------ |
| POST   | /produtos     | Cria um produto          |
| GET    | /produtos     | Lista todos os produtos  |
| GET    | /produtos/:id | Busca um produto pelo ID |
| PUT    | /produtos/:id | Atualiza um produto      |
| DELETE | /produtos/:id | Remove um produto        |

## Exemplo de produto

```json
{
  "nome": "Mouse Gamer",
  "preco": 150,
  "quantidade": 8
}
```

## Scripts usados

### Backend

```bash
npm run start:dev
npm run build
npm run lint
```

### Frontend

```bash
npm run dev
npm run build
npm run lint
```

## Testes feitos

Durante o desenvolvimento, testei:

* criação de produto;
* listagem de produtos;
* busca por ID;
* edição de produto;
* exclusão de produto;
* validação com dados inválidos;
* erro ao buscar produto que não existe;
* integração do frontend com o backend;
* build do backend;
* lint do backend;
* build do frontend;
* lint do frontend.

## Problemas encontrados

Durante o desenvolvimento apareceram alguns erros que precisei corrigir.

Um dos principais foi com o Prisma. A versão usada não aceitava mais deixar a URL do banco direto no `schema.prisma`, então precisei configurar isso no arquivo `prisma.config.ts` usando a variável `DATABASE_URL`.

Também precisei ajustar a importação do Prisma Client, porque ele foi gerado dentro da pasta `src/generated/prisma`. Depois disso, o backend conseguiu usar o Prisma normalmente.

Outro ajuste foi no lint do backend. O ESLint avisou sobre a chamada da função `bootstrap()` no `main.ts`. Para resolver, deixei a chamada assim:

```ts
void bootstrap();
```

Depois dessa alteração, o lint passou sem avisos.

## Uso de IA

Usei IA como apoio durante o desenvolvimento, principalmente para entender erros e revisar alguns passos.

Ela ajudou em pontos como:

* entender o erro de configuração do Prisma;
* revisar o caminho correto do Prisma Client gerado;
* entender o aviso do ESLint no `main.ts`;
* organizar os passos para testar o backend e o frontend;
* revisar a documentação final.

Mesmo usando apoio, os comandos foram executados localmente e os testes foram feitos no projeto rodando na máquina.

## Observações

O Docker foi usado apenas para o banco PostgreSQL.

O backend e o frontend devem ser rodados em terminais separados.

Antes de finalizar, rodei build e lint no backend e no frontend para conferir se estava tudo certo.
