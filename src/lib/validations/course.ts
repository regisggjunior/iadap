import { z } from 'zod'

export const courseSchema = z.object({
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
  description: z
    .string()
    .min(1, 'Descrição é obrigatória')
    .min(10, 'Descrição deve ter pelo menos 10 caracteres')
    .max(1000, 'Descrição não pode ter mais de 1000 caracteres')
    .transform(val => val.trim()),
  imageUrl: z
    .string()
    .url('URL da imagem deve ser válida')
    .optional()
    .or(z.literal('')),
  price: z
    .number()
    .min(0, 'Preço deve ser maior ou igual a 0')
    .max(999999.99, 'Preço muito alto'),
  salePrice: z
    .number()
    .min(0, 'Preço promocional deve ser maior ou igual a 0')
    .max(999999.99, 'Preço promocional muito alto')
    .optional()
    .nullable(),
  category: z
    .string()
    .min(1, 'Categoria é obrigatória')
    .max(50, 'Categoria não pode ter mais de 50 caracteres')
    .transform(val => val.trim()),
  level: z
    .enum(['iniciante', 'intermediario', 'avancado'], {
      required_error: 'Nível é obrigatório',
      invalid_type_error: 'Nível deve ser iniciante, intermediário ou avançado'
    }),
  duration: z
    .string()
    .min(1, 'Duração é obrigatória')
    .max(50, 'Duração não pode ter mais de 50 caracteres')
    .transform(val => val.trim()),
  isActive: z.boolean().default(true),
  sections: z
    .array(z.object({
      title: z
        .string()
        .min(1, 'Título da seção é obrigatório')
        .max(200, 'Título da seção não pode ter mais de 200 caracteres'),
      lessons: z
        .array(z.object({
          title: z
            .string()
            .min(1, 'Título da aula é obrigatório')
            .max(200, 'Título da aula não pode ter mais de 200 caracteres'),
          duration: z
            .string()
            .min(1, 'Duração da aula é obrigatória')
            .max(20, 'Duração da aula não pode ter mais de 20 caracteres'),
          videoUrl: z
            .string()
            .url('URL do vídeo deve ser válida')
            .optional()
            .or(z.literal('')),
          description: z
            .string()
            .max(500, 'Descrição da aula não pode ter mais de 500 caracteres')
            .optional()
            .or(z.literal(''))
        }))
        .min(1, 'Cada seção deve ter pelo menos 1 aula')
    }))
    .min(1, 'Curso deve ter pelo menos 1 seção'),
  features: z
    .array(z.string().min(1, 'Feature não pode estar vazia').max(100, 'Feature muito longa'))
    .min(1, 'Curso deve ter pelo menos 1 característica')
    .max(20, 'Curso não pode ter mais de 20 características')
})

export type CourseSchema = z.infer<typeof courseSchema>

export const couponSchema = z.object({
  code: z
    .string()
    .min(1, 'Código é obrigatório')
    .min(3, 'Código deve ter pelo menos 3 caracteres')
    .max(20, 'Código não pode ter mais de 20 caracteres')
    .regex(/^[A-Z0-9_-]+$/, 'Código deve conter apenas letras maiúsculas, números, _ e -')
    .transform(val => val.toUpperCase().trim()),
  discount: z
    .number()
    .min(1, 'Desconto deve ser maior que 0')
    .max(100, 'Desconto não pode ser maior que 100'),
  type: z
    .enum(['percentage', 'fixed'], {
      required_error: 'Tipo é obrigatório',
      invalid_type_error: 'Tipo deve ser percentage ou fixed'
    }),
  maxUses: z
    .number()
    .int()
    .min(1, 'Máximo de usos deve ser maior que 0')
    .max(10000, 'Máximo de usos muito alto')
    .optional()
    .nullable(),
  expiresAt: z
    .date({
      required_error: 'Data de expiração é obrigatória',
      invalid_type_error: 'Data de expiração inválida'
    })
    .min(new Date(), 'Data de expiração deve ser no futuro'),
  isActive: z.boolean().default(true)
})

export type CouponSchema = z.infer<typeof couponSchema>