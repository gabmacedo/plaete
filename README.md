# Plaete

CLI simples para gerar projetos Node.js a partir de templates por linguagem, framework e ORM.

## Uso

```bash
npm install
npm run dev
```

Durante a execucao, escolha:

- nome do projeto
- linguagem: JavaScript ou TypeScript
- framework: Fastify ou Express
- ORM: Prisma, Drizzle ou nenhum

## Estrutura

- `src/index.js`: entrada da CLI e perguntas no terminal.
- `src/create.projects.js`: cria a pasta final e copia as camadas de template.
- `src/render.js`: renderiza arquivos `.hbs`.
- `src/config`: opcoes de linguagens, frameworks, ORMs e dependencias.
- `templates`: arquivos base usados para gerar o projeto.

## Templates

Os templates sao combinados em camadas:

1. `templates/base`
2. `templates/language/<language>`
3. `templates/framework/<framework>/<language>`
4. `templates/orm/<orm>`, quando um ORM for selecionado
