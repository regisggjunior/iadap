import { PrismaClient } from '@prisma/client'

// Singleton pattern para PrismaClient
// Evita múltiplas conexões durante o desenvolvimento com hot reload
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === 'production'
      ? ['error', 'warn']  // Só erros e avisos em produção
      : ['query', 'error', 'warn'],  // Full logging em dev
  })

// Singleton funciona em TODOS os ambientes
if (!globalForPrisma.prisma) {
  globalForPrisma.prisma = prisma
}