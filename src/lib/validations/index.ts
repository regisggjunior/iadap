// Re-export all validation schemas for easy importing
export * from './auth'
export * from './course'
export * from './page'

// Common validation helpers
import { z } from 'zod'

export const idSchema = z.string().uuid('ID deve ser um UUID válido')

export const paginationSchema = z.object({
  page: z.number().int().min(1, 'Página deve ser maior que 0').default(1),
  limit: z.number().int().min(1, 'Limite deve ser maior que 0').max(100, 'Limite máximo é 100').default(10),
  search: z.string().max(100, 'Pesquisa não pode ter mais de 100 caracteres').optional(),
  sortBy: z.string().max(50, 'Campo de ordenação inválido').optional(),
  sortOrder: z.enum(['asc', 'desc']).default('desc')
})

export type PaginationSchema = z.infer<typeof paginationSchema>

export const fileUploadSchema = z.object({
  file: z.any().refine((file) => {
    if (typeof window === 'undefined') return true // Skip validation on server
    return file instanceof File
  }, 'Arquivo é obrigatório'),
  maxSize: z.number().default(5 * 1024 * 1024), // 5MB default
  allowedTypes: z.array(z.string()).default(['image/jpeg', 'image/png', 'image/webp'])
})

export type FileUploadSchema = z.infer<typeof fileUploadSchema>

// Validation helper functions
export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export function validateSlug(slug: string): boolean {
  const slugRegex = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
  return slugRegex.test(slug)
}

export function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '') // Remove caracteres especiais
    .replace(/\s+/g, '-') // Substitui espaços por hífens
    .replace(/-+/g, '-') // Remove hífens duplicados
    .replace(/^-|-$/g, '') // Remove hífens do início e fim
}

export function formatBytes(bytes: number, decimals: number = 2): string {
  if (bytes === 0) return '0 Bytes'

  const k = 1024
  const dm = decimals < 0 ? 0 : decimals
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB']

  const i = Math.floor(Math.log(bytes) / Math.log(k))

  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i]
}