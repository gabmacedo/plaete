import fs from "fs/promises"
import path from "path"
import Handlebars from "handlebars"

export const renderTemplatesInFolder = async (projectPath, context) => {
  const entries = await fs.readdir(projectPath, { withFileTypes: true })
  for (const entry of entries) {
    const entryPath = path.join(projectPath, entry.name)

    if (entry.isDirectory()) {
      await renderTemplatesInFolder(entryPath, context)
      continue
    }

    if (entry.name.endsWith(".hbs")) {
      const content = await fs.readFile(entryPath, "utf-8")
      const template = Handlebars.compile(content)
      const result = template(context)

      const finalPath = entryPath.replace(".hbs", "")
      await fs.writeFile(finalPath, result)
      await fs.unlink(entryPath)
    }
  }
}
