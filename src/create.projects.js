import fs from "fs/promises"
import path from "path"
import {
  dependenciesByChoice,
  devDependenciesByChoice,
} from "./config/dependencies.js"
import { languagesByChoice } from "./config/languages.js"
import { installDependencies } from "./exec.dependencies.js"
import { renderTemplatesInFolder } from "./render.js"
import { fileURLToPath } from "url"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

export const createProject = async (
  projectName,
  language,
  framework,
  orm,
  shouldInstall,
  packageManager,
) => {
  const templatePath = path.join(__dirname, "..", "templates")
  const projectPath = path.join(process.cwd(), projectName)

  try {
    await fs.access(projectPath)
    console.error(`Folder "${projectName}" already exists.`)
    process.exit(1)
  } catch {}

  const layers = [
    path.join(templatePath, "base"),
    path.join(templatePath, "language", language),
    path.join(templatePath, "framework", framework, language),
  ]

  if (orm !== "none") {
    layers.push(path.join(templatePath, "orm", orm))
  }

  for (const layer of layers) {
    await fs.cp(layer, projectPath, { recursive: true })
  }

  const selectedLanguage = languagesByChoice[language]
  const dependencies = [
    ...dependenciesByChoice[framework],
    ...(orm !== "none" ? dependenciesByChoice[orm] : []),
  ]
  const devDependencies = [
    ...selectedLanguage.devDependencies,
    ...(language === "typescript"
      ? (devDependenciesByChoice[framework] ?? [])
      : []),
    ...(orm !== "none" ? (devDependenciesByChoice[orm] ?? []) : []),
  ]

  const context = {
    projectName,
    commands: selectedLanguage.commands,
    dependencies,
    devDependencies,
  }

  await renderTemplatesInFolder(projectPath, context)

  if (shouldInstall && packageManager) {
    await installDependencies(projectPath, packageManager)
  }
}
