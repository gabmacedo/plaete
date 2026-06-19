#!/usr/bin/env node

import { intro, isCancel, outro, select, text, confirm } from "@clack/prompts"
import { frameworks } from "./config/frameworks.js"
import { languages } from "./config/languages.js"
import { orms } from "./config/orms.js"
import { packageManagers } from "./config/package.manager.js"
import { createProject } from "./create.projects.js"

intro(`Plaete - Select your project configuration`)

const projectName = await text({
  message: "What's the name of your project?",
  placeholder: "my-project",
  validate(value) {
    if (value.length === 0) return "Project name is required"
    if (!/^[a-zA-Z0-9-_]+$/.test(value))
      return "Project name can only contain letters, numbers, hyphens, and underscores"
  },
})

if (isCancel(projectName)) {
  outro("Operation cancelled.")
  process.exit(0)
}

const language = await select({
  message: "What type of project do you want to create?",
  options: languages,
})

if (isCancel(language)) {
  outro("Operation cancelled.")
  process.exit(0)
}

const framework = await select({
  message: "What framework do you want to use?",
  options: frameworks,
})

if (isCancel(framework)) {
  outro("Operation cancelled.")
  process.exit(0)
}

const orm = await select({
  message: "What ORM do you want to use?",
  options: orms,
})

if (isCancel(orm)) {
  outro("Operation cancelled.")
  process.exit(0)
}

const shouldInstall = await confirm({
  message: "Install dependencies now?",
  initialValue: true,
})

if (isCancel(shouldInstall)) {
  outro("Operation cancelled.")
  process.exit(0)
}

let packageManager = ""

if (shouldInstall) {
  packageManager = await select({
    message: "Which package manager do you want to use?",
    options: packageManagers,
  })

  if (isCancel(packageManager)) {
    outro("Operation cancelled.")
    process.exit(0)
  }
}

outro(`You're all set!`)
createProject(
  projectName,
  language,
  framework,
  orm,
  shouldInstall,
  packageManager,
)
