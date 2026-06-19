import { spawn } from "child_process"
import fs from "fs/promises"
import path from "path"

export const installDependencies = async (projectPath, packageManager) => {
  return new Promise((resolve, reject) => {
    const cachePath = path.join(projectPath, ".npm-cache")
    const installProcess = spawn(packageManager, ["install"], {
      cwd: projectPath,
      env: {
        ...process.env,
        npm_config_cache: cachePath,
      },
      shell: process.platform === "win32",
      stdio: "inherit",
    })

    installProcess.on("error", (error) => {
      reject(error)
    })

    installProcess.on("close", (code) => {
      if (code === 0) {
        fs.rm(cachePath, { recursive: true, force: true })
          .then(resolve)
          .catch(reject)
      } else {
        reject(new Error(`Installation failed with exit code ${code}`))
      }
    })
  })
}
