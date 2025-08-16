import { z } from 'zod'

export const pageSchema = z.object({
  title: z
    .string()
    .min(1, 'Título é obrigatório')
    .min(3, 'Título deve ter pelo menos 3 caracteres')
    .max(200, 'Título não pode ter mais de 200 caracteres')
    .transform(val => val.trim()),
  slug: z
    .string()
    .min(1, 'Slug é obrigatório')
    .min(3, 'Slug deve ter pelo menos 3 caracteres')
    .max(100, 'Slug não pode ter mais de 100 caracteres')
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Slug deve conter apenas letras minúsculas, números e hífens')
    .transform(val => val.toLowerCase().trim()),
  pageType: z
    .string()
    .min(1, 'Tipo de página é obrigatório')
    .default('simple'),
  content: z
    .string()
    .min(1, 'Conteúdo é obrigatório')
    .min(10, 'Conteúdo deve ter pelo menos 10 caracteres')
    .max(50000, 'Conteúdo muito longo')
    .transform(val => val.trim()),
  metaDescription: z
    .string()
    .max(160, 'Meta descrição não pode ter mais de 160 caracteres')
    .optional()
    .or(z.literal(''))
    .transform(val => val?.trim() || ''),
  metaKeywords: z
    .string()
    .max(200, 'Meta keywords não pode ter mais de 200 caracteres')
    .optional()
    .or(z.literal(''))
    .transform(val => val?.trim() || ''),
  isPublished: z.boolean().default(false)
})

export type PageSchema = z.infer<typeof pageSchema>

export const pageContentBlockSchema = z.object({
  id: z.string(),
  type: z.enum(['heading', 'paragraph', 'image', 'video', 'button', 'divider', 'list', 'quote']),
  content: z.any(), // Permite qualquer tipo de conteúdo dependendo do tipo do bloco
  settings: z.object({
    alignment: z.enum(['left', 'center', 'right']).optional(),
    size: z.enum(['small', 'medium', 'large']).optional(),
    color: z.string().optional(),
    backgroundColor: z.string().optional(),
    margin: z.object({
      top: z.number().optional(),
      bottom: z.number().optional(),
      left: z.number().optional(),
      right: z.number().optional()
    }).optional(),
    padding: z.object({
      top: z.number().optional(),
      bottom: z.number().optional(),
      left: z.number().optional(),
      right: z.number().optional()
    }).optional()
  }).optional()
})

export type PageContentBlockSchema = z.infer<typeof pageContentBlockSchema>

export const pageBuilderSchema = z.object({
  blocks: z.array(pageContentBlockSchema).min(1, 'Página deve ter pelo menos 1 bloco de conteúdo'),
  settings: z.object({
    template: z.enum(['default', 'landing', 'blog', 'portfolio']).default('default'),
    theme: z.enum(['light', 'dark']).default('light'),
    showHeader: z.boolean().default(true),
    showFooter: z.boolean().default(true),
    customCSS: z.string().max(10000, 'CSS customizado muito longo').optional()
  }).optional()
})

export type PageBuilderSchema = z.infer<typeof pageBuilderSchema>