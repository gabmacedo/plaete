# Plaete

Create Node.js projects from ready-to-use templates.

Plaete is an interactive CLI for scaffolding backend projects with your preferred language, HTTP framework, and ORM. It creates the project files, renders the templates, and can install dependencies automatically.

## Features

- Interactive project setup
- JavaScript and TypeScript templates
- Express and Fastify starters
- Prisma, Drizzle, or no ORM
- Optional dependency installation
- npm, yarn, and pnpm package manager choices
- Generated projects include scripts, README, `.gitignore`, and starter source files

## Requirements

- Node.js `20.12.0` or newer

## Usage

Run the CLI with npm:

```bash
npm create plaete@latest
```

Or install it globally:

```bash
npm install -g create-plaete
create-plaete
```

The CLI will ask for:

- project name
- language: JavaScript or TypeScript
- framework: Fastify or Express
- ORM: Prisma, Drizzle, or none
- whether dependencies should be installed automatically
- package manager: npm, yarn, or pnpm

## Generated Project

Depending on your choices, Plaete creates a project similar to this:

```txt
my-project/
  src/
    index.js
    server.js
  package.json
  README.md
  .gitignore
```

TypeScript projects include `tsconfig.json`. Prisma projects include a `prisma/schema.prisma` file. ORM integrations add a small database client file under `src/lib`.

## Generated Scripts

JavaScript projects:

```bash
npm run dev
npm start
```

TypeScript projects:

```bash
npm run dev
npm run build
npm start
```

## Local Development

Clone the repository and install dependencies:

```bash
git clone https://github.com/gabmacedo/plaete.git
cd plaete
npm install
```

Run the CLI locally:

```bash
npm run dev
```

Validate the source files:

```bash
npm test
```

## Template Structure

Plaete combines template layers in this order:

1. `templates/base`
2. `templates/language/<language>`
3. `templates/framework/<framework>/<language>`
4. `templates/orm/<orm>`, when an ORM is selected

Configuration lives in `src/config`, where languages, frameworks, ORMs, dependencies, and package managers are defined.

## License

ISC
