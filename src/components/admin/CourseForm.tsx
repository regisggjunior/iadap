'use client'

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { createCourse, updateCourse } from '@/app/admin/actions'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Label } from '@/components/ui/Label'
import ImageUpload from './ImageUpload'
import JsonEditor from './JsonEditor'
import { generateSlug } from '@/lib/validations/index'
import { AlertCircle, Save, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

interface CourseFormProps {
  mode: 'create' | 'edit'
  initialData?: any
}

// Schema básico para começar
const basicCourseSchema = {
  title: '',
  slug: '',
  description: '',
  courseType: 'livre',
  workloadHours: '',
  isActive: true,
  bannerCard: '',
  priceInfo: {
    price: '0',
    paymentUrl: ''
  },
  sections: [],
  features: []
}

export default function CourseForm({ mode, initialData }: CourseFormProps) {
  const [error, setError] = useState<string>('')
  const [isPending, startTransition] = useTransition()
  const [formData, setFormData] = useState(initialData || basicCourseSchema)
  const router = useRouter()
  
  const isEditing = mode === 'edit'

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    
    startTransition(async () => {
      try {
        let result
        
        if (isEditing) {
          result = await updateCourse(initialData.id, formData)
        } else {
          result = await createCourse(formData)
        }
        
        if (!result.success) {
          setError(result.error || 'Erro ao salvar curso')
          return
        }

        router.push('/admin/cursos')
        router.refresh()
      } catch (err) {
        console.error('Erro ao salvar curso:', err)
        setError('Erro interno. Tente novamente.')
      }
    })
  }

  const handleTitleChange = (title: string) => {
    setFormData(prev => ({
      ...prev,
      title,
      slug: prev.slug || generateSlug(title)
    }))
  }

  const sectionFields = [
    {
      key: 'title',
      label: 'Título da Seção',
      type: 'text' as const,
      required: true,
      placeholder: 'Ex: Introdução ao Curso'
    },
    {
      key: 'type',
      label: 'Tipo da Seção',
      type: 'text' as const,
      placeholder: 'Ex: sobre, programa, metodologia'
    },
    {
      key: 'description',
      label: 'Descrição Curta',
      type: 'text' as const,
      placeholder: 'Descrição breve da seção...'
    },
    {
      key: 'content',
      label: 'Conteúdo HTML',
      type: 'textarea' as const,
      placeholder: 'HTML da seção (pode usar tags como <p>, <ul>, <strong>, etc.)'
    },
    {
      key: 'order',
      label: 'Ordem',
      type: 'number' as const,
      placeholder: '1'
    }
  ]

  const featureFields = [
    {
      key: 'text',
      label: 'Texto da Feature',
      type: 'text' as const,
      required: true,
      placeholder: 'Ex: Certificado de conclusão'
    },
    {
      key: 'icon',
      label: 'Ícone',
      type: 'text' as const,
      placeholder: 'Ex: CheckCircle (nome do ícone Lucide)'
    }
  ]

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Basic Information */}
      <div className="space-y-6">
        <h3 className="text-lg font-semibold text-gray-900">Informações Básicas</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="title">
              Título do Curso
              <span className="text-red-500 ml-1">*</span>
            </Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => handleTitleChange(e.target.value)}
              placeholder="Nome do seu curso"
              disabled={isPending}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="slug">
              Slug (URL)
              <span className="text-red-500 ml-1">*</span>
            </Label>
            <Input
              id="slug"
              value={formData.slug}
              onChange={(e) => setFormData(prev => ({ ...prev, slug: e.target.value }))}
              placeholder="curso-exemplo"
              disabled={isPending}
              required
            />
            <p className="text-xs text-gray-500">
              URL: /cursos/{formData.slug || 'curso-exemplo'}
            </p>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="description">
            Descrição
            <span className="text-red-500 ml-1">*</span>
          </Label>
          <textarea
            id="description"
            value={formData.description}
            onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
            placeholder="Descreva seu curso em detalhes..."
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
            rows={4}
            disabled={isPending}
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="courseType">Tipo do Curso</Label>
            <select
              id="courseType"
              value={formData.courseType}
              onChange={(e) => setFormData(prev => ({ ...prev, courseType: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              disabled={isPending}
            >
              <option value="livre">Livre</option>
              <option value="tecnico">Técnico</option>
              <option value="superior">Superior</option>
              <option value="pos">Pós-graduação</option>
            </select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="workloadHours">Carga Horária</Label>
            <Input
              id="workloadHours"
              value={formData.workloadHours}
              onChange={(e) => setFormData(prev => ({ ...prev, workloadHours: e.target.value }))}
              placeholder="40 horas"
              disabled={isPending}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <Label htmlFor="level">Nível do Curso</Label>
            <select
              id="level"
              value={formData.level || 'iniciante'}
              onChange={(e) => setFormData(prev => ({ ...prev, level: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              disabled={isPending}
            >
              <option value="iniciante">Iniciante</option>
              <option value="intermediario">Intermediário</option>
              <option value="avancado">Avançado</option>
            </select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="category">Categoria</Label>
            <Input
              id="category"
              value={formData.category || ''}
              onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
              placeholder="Ex: Tecnologia, Negócios, Saúde..."
              disabled={isPending}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="price">Preço (R$)</Label>
            <Input
              id="price"
              type="number"
              step="0.01"
              value={formData.priceInfo?.price || '0'}
              onChange={(e) => setFormData(prev => ({
                ...prev,
                priceInfo: { ...prev.priceInfo, price: e.target.value }
              }))}
              placeholder="0.00"
              disabled={isPending}
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="paymentUrl">Link de Pagamento</Label>
          <Input
            id="paymentUrl"
            type="url"
            value={formData.priceInfo?.paymentUrl || ''}
            onChange={(e) => setFormData(prev => ({
              ...prev,
              priceInfo: { ...prev.priceInfo, paymentUrl: e.target.value }
            }))}
            placeholder="https://link-do-pagamento.com"
            disabled={isPending}
          />
        </div>
      </div>

      {/* Image Upload */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-gray-900">Banner do Curso</h3>
        <ImageUpload
          value={formData.bannerCard}
          onChange={(url) => setFormData(prev => ({ ...prev, bannerCard: url }))}
          placeholder="Upload do banner do curso (recomendado: 800x600px)"
          folder="courses"
        />
      </div>

      {/* Sections */}
      <div className="space-y-4">
        <JsonEditor
          title="Seções do Curso"
          itemName="Seção"
          value={formData.sections || []}
          onChange={(sections) => setFormData(prev => ({ ...prev, sections }))}
          fields={sectionFields}
        />
      </div>

      {/* Features */}
      <div className="space-y-4">
        <JsonEditor
          title="Características do Curso"
          itemName="Característica"
          value={formData.features || []}
          onChange={(features) => setFormData(prev => ({ ...prev, features }))}
          fields={featureFields}
        />
      </div>

      {/* Status */}
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <input
            id="isActive"
            type="checkbox"
            checked={formData.isActive}
            onChange={(e) => setFormData(prev => ({ ...prev, isActive: e.target.checked }))}
            disabled={isPending}
            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
          />
          <Label htmlFor="isActive">
            Curso ativo (visível no site)
          </Label>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="flex items-center gap-2 p-3 text-sm text-red-800 bg-red-50 border border-red-200 rounded-lg">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center gap-3 pt-6 border-t border-gray-200">
        <Button
          type="submit"
          disabled={isPending}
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
              {isEditing ? 'Salvar Curso' : 'Criar Curso'}
            </>
          )}
        </Button>
        
        <Link href="/admin/cursos">
          <Button type="button" variant="outline" disabled={isPending}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Cancelar
          </Button>
        </Link>
      </div>
    </form>
  )
}