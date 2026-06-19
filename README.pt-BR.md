# Plaete

Crie projetos Node.js a partir de templates prontos para uso.

Plaete e uma CLI interativa para iniciar projetos backend com a linguagem, o framework HTTP e o ORM que voce preferir. Ela cria os arquivos do projeto, renderiza os templates e pode instalar as dependencias automaticamente.

## Recursos

- Configuracao interativa do projeto
- Templates para JavaScript e TypeScript
- Starters com Express e Fastify
- Prisma, Drizzle ou nenhum ORM
- Instalacao opcional de dependencias
- Escolha entre npm, yarn e pnpm
- Projetos gerados com scripts, README, `.gitignore` e arquivos iniciais de codigo

## Requisitos

- Node.js `20.12.0` ou mais recente

## Uso

Execute a CLI com npm:

```bash
npm create plaete@latest
```

Ou instale globalmente:

```bash
npm install -g create-plaete
create-plaete
```

A CLI vai perguntar:

- nome do projeto
- linguagem: JavaScript ou TypeScript
- framework: Fastify ou Express
- ORM: Prisma, Drizzle ou nenhum
- se as dependencias devem ser instaladas automaticamente
- gerenciador de pacotes: npm, yarn ou pnpm

## Projeto Gerado

Dependendo das suas escolhas, o Plaete cria um projeto parecido com este:

```txt
my-project/
  src/
    index.js
    server.js
  package.json
  README.md
  .gitignore
```

Projetos TypeScript incluem `tsconfig.json`. Projetos com Prisma incluem `prisma/schema.prisma`. Integracoes com ORM adicionam um pequeno cliente de banco em `src/lib`.

## Scripts Gerados

Projetos JavaScript:

```bash
npm run dev
npm start
```

Projetos TypeScript:

```bash
npm run dev
npm run build
npm start
```

## Desenvolvimento Local

Clone o repositorio e instale as dependencias:

```bash
git clone https://github.com/gabmacedo/plaete.git
cd plaete
npm install
```

Execute a CLI localmente:

```bash
npm run dev
```

Valide os arquivos fonte:

```bash
npm test
```

## Estrutura dos Templates

O Plaete combina camadas de template nesta ordem:

1. `templates/base`
2. `templates/language/<language>`
3. `templates/framework/<framework>/<language>`
4. `templates/orm/<orm>`, quando um ORM e selecionado

As configuracoes ficam em `src/config`, onde sao definidos linguagens, frameworks, ORMs, dependencias e gerenciadores de pacotes.

## Licenca

ISC
