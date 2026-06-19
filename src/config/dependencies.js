export const dependenciesByChoice = {
  fastify: [{ name: "fastify", version: "^4.0.0" }],
  express: [{ name: "express", version: "^4.18.0" }],
  prisma: [{ name: "@prisma/client", version: "^5.0.0" }],
  drizzle: [
    { name: "drizzle-orm", version: "^0.29.0" },
    { name: "pg", version: "^8.11.0" },
  ],
}

export const devDependenciesByChoice = {
  express: [{ name: "@types/express", version: "^4.17.0" }],
  prisma: [{ name: "prisma", version: "^5.0.0" }],
  drizzle: [
    { name: "@types/pg", version: "^8.10.0" },
    { name: "drizzle-kit", version: "^0.20.0" },
  ],
}
