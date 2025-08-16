'use client'

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { createCoupon } from '@/app/admin/actions'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Label } from '@/components/ui/Label'
import { couponSchema, type CouponSchema } from '@/lib/validations/course'
import { AlertCircle, Save, Percent } from 'lucide-react'

interface CouponFormProps {
  courseId: string
  initialData?: any
  onSuccess?: () => void
}

export default function CouponForm({ courseId, initialData, onSuccess }: CouponFormProps) {
  const [error, setError] = useState<string>('')
  const [isPending, startTransition] = useTransition()
  const router = useRouter()
  
  const isEditing = !!initialData

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    reset,
    watch
  } = useForm<CouponSchema>({
    resolver: zodResolver(couponSchema),
    defaultValues: initialData ? {
      ...initialData,
      expiresAt: initialData.expiresAt ? new Date(initialData.expiresAt) : undefined
    } : {
      type: 'percentage',
      discount: 10,
      isActive: true
    },
    mode: 'onChange'
  })

  const watchType = watch('type')
  const watchDiscount = watch('discount')

  const onSubmit = (data: CouponSchema) => {
    setError('')
    
    startTransition(async () => {
      try {
        const payload = {
          ...data,
          courseId
        }
        
        const result = await createCoupon(payload)
        
        if (!result.success) {
          setError(result.error || 'Erro ao criar cupom')
          return
        }

        reset()
        onSuccess?.()
        router.refresh()
      } catch (err) {
        console.error('Erro ao criar cupom:', err)
        setError('Erro interno. Tente novamente.')
      }
    })
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Code and Discount */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="code">
            Código do Cupom
            <span className="text-red-500 ml-1">*</span>
          </Label>
          <Input
            id="code"
            placeholder="Ex: DESCONTO20"
            disabled={isPending}
            className="font-mono"
            {...register('code')}
          />
          {errors.code && (
            <p className="text-sm text-red-600 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" />
              {errors.code.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="discount">
            Desconto (%)
            <span className="text-red-500 ml-1">*</span>
          </Label>
          <div className="relative">
            <Input
              id="discount"
              type="number"
              min="1"
              max="100"
              placeholder="20"
              disabled={isPending}
              {...register('discount', { valueAsNumber: true })}
            />
            <Percent className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          </div>
          {errors.discount && (
            <p className="text-sm text-red-600 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" />
              {errors.discount.message}
            </p>
          )}
        </div>
      </div>

      {/* Type and Max Uses */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="type">
            Tipo de Desconto
            <span className="text-red-500 ml-1">*</span>
          </Label>
          <select
            id="type"
            disabled={isPending}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            {...register('type')}
          >
            <option value="percentage">Porcentagem (%)</option>
            <option value="fixed">Valor Fixo (R$)</option>
          </select>
          {errors.type && (
            <p className="text-sm text-red-600 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" />
              {errors.type.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="maxUses">
            Máximo de Usos
          </Label>
          <Input
            id="maxUses"
            type="number"
            min="1"
            placeholder="Ilimitado"
            disabled={isPending}
            {...register('maxUses', { valueAsNumber: true })}
          />
          {errors.maxUses && (
            <p className="text-sm text-red-600 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" />
              {errors.maxUses.message}
            </p>
          )}
          <p className="text-xs text-gray-500">
            Deixe vazio para uso ilimitado
          </p>
        </div>
      </div>

      {/* Expiration Date */}
      <div className="space-y-2">
        <Label htmlFor="expiresAt">
          Data de Expiração
          <span className="text-red-500 ml-1">*</span>
        </Label>
        <Input
          id="expiresAt"
          type="datetime-local"
          disabled={isPending}
          {...register('expiresAt', { 
            valueAsDate: true,
            setValueAs: (value) => value ? new Date(value) : undefined
          })}
        />
        {errors.expiresAt && (
          <p className="text-sm text-red-600 flex items-center gap-1">
            <AlertCircle className="w-3 h-3" />
            {errors.expiresAt.message}
          </p>
        )}
      </div>

      {/* Active Status */}
      <div className="space-y-2">
        <div className="flex items-center gap-3">
          <input
            id="isActive"
            type="checkbox"
            disabled={isPending}
            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
            {...register('isActive')}
          />
          <Label htmlFor="isActive">
            Cupom ativo
          </Label>
        </div>
        <p className="text-xs text-gray-500 ml-7">
          Desative para pausar temporariamente o cupom
        </p>
      </div>

      {/* Preview */}
      {watchDiscount && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <h4 className="font-medium text-green-900 mb-2">Preview do Cupom</h4>
          <div className="flex items-center gap-3">
            <div className="px-3 py-1 bg-green-600 text-white rounded font-mono text-sm">
              {watch('code') || 'CÓDIGO'}
            </div>
            <div className="text-green-700 font-medium">
              {watchType === 'percentage' ? `${watchDiscount}% OFF` : `R$ ${watchDiscount} OFF`}
            </div>
          </div>
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="flex items-center gap-2 p-3 text-sm text-red-800 bg-red-50 border border-red-200 rounded-lg">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Submit Button */}
      <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
        <Button
          type="submit"
          disabled={isPending || !isValid}
          className="flex items-center gap-2"
        >
          {isPending ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              {isEditing ? 'Salvando...' : 'Criando...'}
            </>
          ) : (
            <>
              <Save className="w-4 h-4" />
              {isEditing ? 'Salvar Cupom' : 'Criar Cupom'}
            </>
          )}
        </Button>
        
        <p className="text-sm text-gray-500">
          O cupom ficará disponível imediatamente após a criação
        </p>
      </div>
    </form>
  )
}