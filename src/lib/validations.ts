import { z } from 'zod'

// ========================================
// AUTH SCHEMAS
// ========================================

export const loginSchema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(6, 'Senha deve ter pelo menos 6 caracteres'),
})

export const signupSchema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(6, 'Senha deve ter pelo menos 6 caracteres'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Senhas não coincidem',
  path: ['confirmPassword'],
})

// ========================================
// COURSE SCHEMAS
// ========================================

// Schema para seções do curso
export const CourseSectionSchema = z.object({
  id: z.string(),
  title: z.string().min(1, 'Título da seção é obrigatório'),
  description: z.string().optional(),
  order: z.number().min(0, 'Ordem deve ser maior que 0'),
  modules: z.array(z.object({
    id: z.string(),
    title: z.string().min(1, 'Título do módulo é obrigatório'),
    duration: z.string().optional(),
    type: z.enum(['video', 'text', 'quiz', 'exercise']),
    order: z.number().min(0)
  })).optional().default([])
})

// Schema para features do curso
export const CourseFeatureSchema = z.object({
  id: z.string(),
  title: z.string().min(1, 'Título da feature é obrigatório'),
  description: z.string().optional(),
  icon: z.string().optional(),
  highlight: z.boolean().default(false)
})

// Schema para informações de preço
export const PriceInfoSchema = z.object({
  originalPrice: z.number().min(0, 'Preço original deve ser maior que 0'),
  currentPrice: z.number().min(0, 'Preço atual deve ser maior que 0'),
  currency: z.string().default('BRL'),
  discountPercentage: z.number().min(0).max(100).optional(),
  installments: z.object({
    available: z.boolean().default(false),
    maxInstallments: z.number().min(1).max(24).optional(),
    installmentPrice: z.number().min(0).optional()
  }).optional(),
  promotionalText: z.string().optional()
})

// Schema principal do curso
export const CourseSchema = z.object({
  id: z.string().optional(),
  slug: z.string().min(1, 'Slug é obrigatório').regex(
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
    'Slug deve conter apenas letras minúsculas, números e hífens'
  ),
  title: z.string().min(1, 'Título é obrigatório'),
  courseType: z.enum(['online', 'presencial', 'hibrido']),
  bannerHeader: z.string().optional(),
  bannerCard: z.string().optional(),
  workloadHours: z.number().min(1, 'Carga horária deve ser maior que 0'),
  sections: z.array(CourseSectionSchema).default([]),
  features: z.array(CourseFeatureSchema).default([]),
  priceInfo: PriceInfoSchema,
  defaultPaymentLink: z.string().url('Link de pagamento deve ser uma URL válida').optional(),
  isActive: z.boolean().default(true)
})

// Schema legacy para compatibilidade
export const courseSchema = z.object({
  title: z.string().min(1, 'Título é obrigatório'),
  description: z.string().min(1, 'Descrição é obrigatória'),
  price: z.number().min(0, 'Preço deve ser positivo'),
  duration: z.string().min(1, 'Duração é obrigatória'),
  level: z.enum(['iniciante', 'intermediario', 'avancado']),
  category: z.string().min(1, 'Categoria é obrigatória'),
  image: z.string().url('URL da imagem inválida').optional(),
  isActive: z.boolean().default(true),
})

// ========================================
// COURSE COUPON SCHEMAS
// ========================================

export const CourseCouponSchema = z.object({
  id: z.string().optional(),
  courseId: z.string().min(1, 'ID do curso é obrigatório'),
  code: z.string().min(1, 'Código do cupom é obrigatório').regex(
    /^[A-Z0-9]+$/,
    'Código deve conter apenas letras maiúsculas e números'
  ),
  description: z.string().optional(),
  paymentLink: z.string().url('Link de pagamento deve ser uma URL válida'),
  isActive: z.boolean().default(true)
})

// ========================================
// PAGE SCHEMAS
// ========================================

// Schema para componentes de página
export const PageComponentSchema = z.object({
  id: z.string(),
  type: z.enum(['hero', 'text', 'image', 'video', 'cta', 'testimonial', 'faq', 'contact']),
  order: z.number().min(0),
  props: z.record(z.string(), z.any()).default({})
})

// Schema para conteúdo da página
export const PageContentSchema = z.object({
  components: z.array(PageComponentSchema).default([]),
  meta: z.object({
    title: z.string().optional(),
    description: z.string().optional(),
    keywords: z.array(z.string()).default([]),
    ogImage: z.string().optional()
  }).default(() => ({ keywords: [] })),
  styles: z.object({
    backgroundColor: z.string().optional(),
    textColor: z.string().optional(),
    customCSS: z.string().optional()
  }).default({})
})

// Schema principal da página
export const PageSchema = z.object({
  id: z.string().optional(),
  slug: z.string().min(1, 'Slug é obrigatório').regex(
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
    'Slug deve conter apenas letras minúsculas, números e hífens'
  ),
  title: z.string().min(1, 'Título é obrigatório'),
  pageType: z.enum(['landing', 'blog', 'institucional', 'legal']),
  content: PageContentSchema.default(() => ({
    components: [],
    meta: { keywords: [] },
    styles: {}
  })),
  displayInNav: z.boolean().default(false),
  storagePath: z.string().optional(),
  isActive: z.boolean().default(true)
})

// Schema legacy para compatibilidade
export const pageSchema = z.object({
  title: z.string().min(1, 'Título é obrigatório'),
  slug: z.string().min(1, 'Slug é obrigatório'),
  content: z.string().min(1, 'Conteúdo é obrigatório'),
  pageType: z.enum(['landing', 'blog', 'institucional', 'legal']).default('institucional'),
  isPublished: z.boolean().default(false),
  metaTitle: z.string().optional(),
  metaDescription: z.string().optional(),
})

// ========================================
// PROFILE SCHEMAS
// ========================================

export const ProfileSchema = z.object({
  id: z.string().optional(),
  userId: z.string().min(1, 'ID do usuário é obrigatório'),
  email: z.string().email('Email deve ser válido'),
  role: z.enum(['admin', 'editor', 'user']).default('user'),
  name: z.string().optional()
})

// ========================================
// TYPES EXPORT
// ========================================

export type Course = z.infer<typeof CourseSchema>
export type CourseSection = z.infer<typeof CourseSectionSchema>
export type CourseFeature = z.infer<typeof CourseFeatureSchema>
export type PriceInfo = z.infer<typeof PriceInfoSchema>
export type CourseCoupon = z.infer<typeof CourseCouponSchema>
export type Page = z.infer<typeof PageSchema>
export type PageContent = z.infer<typeof PageContentSchema>
export type PageComponent = z.infer<typeof PageComponentSchema>
export type Profile = z.infer<typeof ProfileSchema>

// Legacy types para compatibilidade
export type LoginInput = z.infer<typeof loginSchema>
export type SignupInput = z.infer<typeof signupSchema>
export type CourseInput = z.infer<typeof courseSchema>
export type PageInput = z.infer<typeof pageSchema>