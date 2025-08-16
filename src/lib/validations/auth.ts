import { z } from 'zod'

export const loginSchema = z.object({
  email: z
    .string()
    .min(1, 'Email é obrigatório')
    .email('Email inválido')
    .transform(val => val.toLowerCase().trim()),
  password: z
    .string()
    .min(1, 'Senha é obrigatória')
    .min(6, 'Senha deve ter pelo menos 6 caracteres')
})

export type LoginSchema = z.infer<typeof loginSchema>

export const profileSchema = z.object({
  name: z
    .string()
    .min(1, 'Nome é obrigatório')
    .min(2, 'Nome deve ter pelo menos 2 caracteres')
    .max(100, 'Nome não pode ter mais de 100 caracteres')
    .transform(val => val.trim()),
  email: z
    .string()
    .min(1, 'Email é obrigatório')
    .email('Email inválido')
    .transform(val => val.toLowerCase().trim()),
  role: z
    .enum(['admin', 'user'], {
      required_error: 'Role é obrigatória',
      invalid_type_error: 'Role deve ser admin ou user'
    })
})

export type ProfileSchema = z.infer<typeof profileSchema>

export const changePasswordSchema = z.object({
  currentPassword: z
    .string()
    .min(1, 'Senha atual é obrigatória'),
  newPassword: z
    .string()
    .min(6, 'Nova senha deve ter pelo menos 6 caracteres')
    .max(100, 'Nova senha não pode ter mais de 100 caracteres'),
  confirmPassword: z
    .string()
    .min(1, 'Confirme a nova senha')
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: "As senhas não coincidem",
  path: ["confirmPassword"],
})

export type ChangePasswordSchema = z.infer<typeof changePasswordSchema>