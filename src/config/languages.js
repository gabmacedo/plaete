export const languages = [
  {
    value: "typescript",
    label: "TypeScript",
    commands: {
      dev: "tsx watch src/index.ts",
      build: "tsc",
      start: "node dist/index.js",
    },
    devDependencies: [
      { name: "@types/node", version: "^20.0.0" },
      { name: "tsx", version: "^4.0.0" },
      { name: "typescript", version: "^5.0.0" },
    ],
  },
  {
    value: "javascript",
    label: "JavaScript",
    commands: {
      dev: "node --watch src/index.js",
      start: "node src/index.js",
    },
    devDependencies: [],
  },
]

export const languagesByChoice = Object.fromEntries(
  languages.map((language) => [language.value, language]),
)
