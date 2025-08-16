'use client'

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { createPage, updatePage } from '@/app/admin/actions'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Label } from '@/components/ui/Label'
import { pageSchema, type PageSchema } from '@/lib/validations'
import { generateSlug } from '@/lib/validations/index'
import { AlertCircle, Save, ArrowLeft, Eye, Globe } from 'lucide-react'
import Link from 'next/link'

interface PageFormProps {
  mode: 'create' | 'edit'
  template?: string
  initialData?: any
}

const getTemplateContent = (template: string) => {
  const templates = {
    default: `<h1>Sua Nova Página</h1>
<p>Comece editando este conteúdo...</p>`,
    landing: `<div class="text-center py-20">
  <h1 class="text-4xl font-bold mb-6">Título Principal</h1>
  <p class="text-xl mb-8">Subtítulo atrativo</p>
  <a href="#" class="bg-blue-600 text-white px-8 py-3 rounded-lg">Call to Action</a>
</div>`,
    blog: `<article>
  <header class="mb-8">
    <h1 class="text-3xl font-bold mb-4">Título do Artigo</h1>
    <p class="text-gray-600">Data: ${new Date().toLocaleDateString('pt-BR')}</p>
  </header>
  <div class="prose">
    <p>Introdução do seu artigo...</p>
  </div>
</article>`,
    custom: `<div class="container mx-auto px-4 py-8">
  <h1>Página Personalizada</h1>
  <p>Crie seu conteúdo customizado aqui...</p>
</div>`
  }
  return templates[template as keyof typeof templates] || templates.default
}

export default function PageForm({ mode, template = 'default', initialData }: PageFormProps) {
  const [error, setError] = useState<string>('')
  const [isPending, startTransition] = useTransition()
  const router = useRouter()
  
  const isEditing = mode === 'edit'

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    watch,
    setValue,
    getValues
  } = useForm<PageSchema>({
    resolver: zodResolver(pageSchema),
    defaultValues: initialData || {
      title: '',
      slug: '',
      content: getTemplateContent(template),
      metaDescription: '',
      metaKeywords: '',
      isPublished: false
    },
    mode: 'onChange'
  })

  const watchTitle = watch('title')
  const watchSlug = watch('slug')
  const watchIsPublished = watch('isPublished')

  const handleTitleChange = (title: string) => {
    setValue('title', title)
    if (!isEditing || !getValues('slug')) {
      setValue('slug', generateSlug(title))
    }
  }

  const onSubmit = (data: PageSchema) => {
    setError('')
    
    startTransition(async () => {
      try {
        let result
        
        if (isEditing) {
          result = await updatePage(initialData.id, data)
        } else {
          result = await createPage(data)
        }
        
        if (!result.success) {
          setError(result.error || 'Erro ao salvar página')
          return
        }

        router.push('/admin/paginas')
        router.refresh()
      } catch (err) {
        console.error('Erro ao salvar página:', err)
        setError('Erro interno. Tente novamente.')
      }
    })
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      {/* Basic Information */}
      <div className="space-y-6">
        <h3 className="text-lg font-semibold text-gray-900">Informações Básicas</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="title">
              Título da Página
              <span className="text-red-500 ml-1">*</span>
            </Label>
            <Input
              id="title"
              placeholder="Nome da sua página"
              disabled={isPending}
              {...register('title')}
              onChange={(e) => handleTitleChange(e.target.value)}
            />
            {errors.title && (
              <p className="text-sm text-red-600 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                {errors.title.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="slug">
              Slug (URL)
              <span className="text-red-500 ml-1">*</span>
            </Label>
            <Input
              id="slug"
              placeholder="pagina-exemplo"
              disabled={isPending}
              {...register('slug')}
            />
            {errors.slug && (
              <p className="text-sm text-red-600 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                {errors.slug.message}
              </p>
            )}
            <p className="text-xs text-gray-500">
              URL: /{watchSlug || 'pagina-exemplo'}
            </p>
          </div>
        </div>

        {/* Template Info */}
        {template !== 'default' && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-center gap-2 text-blue-800">
              <Globe className="w-4 h-4" />
              <span className="font-medium">
                Template: {template === 'landing' ? 'Landing Page' : 
                          template === 'blog' ? 'Post de Blog' : 
                          'Personalizada'}
              </span>
            </div>
            <p className="text-sm text-blue-700 mt-1">
              O conteúdo foi pré-preenchido com a estrutura do template selecionado.
            </p>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-gray-900">Conteúdo</h3>
        
        <div className="space-y-2">
          <Label htmlFor="content">
            Conteúdo HTML
            <span className="text-red-500 ml-1">*</span>
          </Label>
          <textarea
            id="content"
            placeholder="<h1>Seu conteúdo HTML...</h1>"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none font-mono text-sm"
            rows={12}
            disabled={isPending}
            {...register('content')}
          />
          {errors.content && (
            <p className="text-sm text-red-600 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" />
              {errors.content.message}
            </p>
          )}
          <p className="text-xs text-gray-500">
            Use HTML válido. Classes do Tailwind CSS são suportadas.
          </p>
        </div>
      </div>

      {/* SEO */}
      <div className="space-y-6">
        <h3 className="text-lg font-semibold text-gray-900">SEO & Meta Tags</h3>
        
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="metaDescription">
              Meta Descrição
            </Label>
            <textarea
              id="metaDescription"
              placeholder="Descrição da página para mecanismos de busca..."
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
              rows={3}
              disabled={isPending}
              {...register('metaDescription')}
            />
            {errors.metaDescription && (
              <p className="text-sm text-red-600 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                {errors.metaDescription.message}
              </p>
            )}
            <p className="text-xs text-gray-500">
              Máximo 160 caracteres. Aparece nos resultados de busca.
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="metaKeywords">
              Palavras-chave
            </Label>
            <Input
              id="metaKeywords"
              placeholder="palavra1, palavra2, palavra3"
              disabled={isPending}
              {...register('metaKeywords')}
            />
            {errors.metaKeywords && (
              <p className="text-sm text-red-600 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                {errors.metaKeywords.message}
              </p>
            )}
            <p className="text-xs text-gray-500">
              Separe as palavras-chave com vírgulas.
            </p>
          </div>
        </div>
      </div>

      {/* Publishing */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-gray-900">Publicação</h3>
        
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <input
              id="isPublished"
              type="checkbox"
              disabled={isPending}
              className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
              {...register('isPublished')}
            />
            <Label htmlFor="isPublished">
              Publicar página
            </Label>
          </div>
          <p className="text-xs text-gray-500 ml-7">
            {watchIsPublished 
              ? 'A página será visível publicamente no site'
              : 'A página ficará salva como rascunho'
            }
          </p>

          {watchIsPublished && watchSlug && (
            <div className="ml-7 p-3 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-sm text-green-800">
                <strong>URL pública:</strong>{' '}
                <Link 
                  href={`/${watchSlug}`} 
                  target="_blank"
                  className="underline hover:no-underline"
                >
                  /{watchSlug}
                </Link>
              </p>
            </div>
          )}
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
              {isEditing ? 'Salvar Página' : 'Criar Página'}
            </>
          )}
        </Button>
        
        {watchIsPublished && watchSlug && (
          <Link href={`/${watchSlug}`} target="_blank">
            <Button type="button" variant="outline" disabled={isPending}>
              <Eye className="w-4 h-4 mr-2" />
              Visualizar
            </Button>
          </Link>
        )}
        
        <Link href="/admin/paginas">
          <Button type="button" variant="outline" disabled={isPending}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Cancelar
          </Button>
        </Link>
      </div>
    </form>
  )
}