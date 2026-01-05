'use client'

import { useState, useTransition, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { createCourse, updateCourse } from '@/app/admin/actions'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Label } from '@/components/ui/Label'
import ImageUpload from './ImageUpload'
import JsonEditor from './JsonEditor'
import StandardSectionEditor from './StandardSectionEditor'
import { generateSlug } from '@/lib/validations/index'
import {
  LayoutDashboard,
  List,
  Settings,
  FileText,
  AlertCircle,
  Save,
  ArrowLeft,
  Image as ImageIcon,
  Award,
  Target,
  Calendar,
  DollarSign,
  Trash2,
  GripVertical,
} from 'lucide-react'
import Link from 'next/link'

const COMMON_ICONS = [
  // Educação & Certificados
  { value: 'award', label: '🎓 Diploma/Prêmio' },
  { value: 'trophy', label: '🏆 Troféu' },
  { value: 'medal', label: '🏅 Medalha' },
  { value: 'star', label: '⭐ Estrela' },
  { value: 'certificate', label: '📜 Certificado' },
  // Livros & Material
  { value: 'book', label: '📚 Livros' },
  { value: 'notebook', label: '📓 Caderno' },
  { value: 'pen', label: '✏️ Caneta' },
  { value: 'folder', label: '📁 Pasta' },
  // Vídeo & Mídia
  { value: 'video', label: '🎥 Vídeo' },
  { value: 'play', label: '▶️ Play' },
  { value: 'headphones', label: '🎧 Áudio/Fone' },
  { value: 'mic', label: '🎤 Microfone' },
  // Pessoas & Suporte
  { value: 'users', label: '👥 Grupo' },
  { value: 'user', label: '👤 Individual' },
  { value: 'chat', label: '💬 Chat/Suporte' },
  { value: 'mentor', label: '🧑‍🏫 Mentor' },
  // Dispositivos
  { value: 'monitor', label: '💻 Computador' },
  { value: 'smartphone', label: '📱 Celular' },
  { value: 'globe', label: '🌐 Global/Web' },
  // Status & Check
  { value: 'check', label: '✅ Check/Ok' },
  { value: 'shield', label: '🛡️ Proteção' },
  { value: 'lock', label: '🔒 Acesso/Cadeado' },
  { value: 'question', label: '❓ Dúvida' },
  // Tempo & Calendário
  { value: 'clock', label: '⏱️ Tempo' },
  { value: 'calendar', label: '📅 Calendário' },
  { value: 'infinity', label: '♾️ Vitalício' },
  { value: 'hourglass', label: '⏳ Ampulheta' },
  // Ação & Progresso
  { value: 'target', label: '🎯 Objetivo' },
  { value: 'rocket', label: '🚀 Foguete' },
  { value: 'lightbulb', label: '💡 Ideia' },
  { value: 'brain', label: '🧠 Mente/Esquema' },
  { value: 'chart', label: '📈 Crescimento' },
  // Outros
  { value: 'heart', label: '❤️ Favorito' },
  { value: 'flame', label: '🔥 Destaque' },
  { value: 'gift', label: '🎁 Bônus' },
  { value: 'money', label: '💰 Preço/Valor' },
  { value: 'download', label: '📥 Download' },
  { value: 'refresh', label: '🔄 Atualização' },
  { value: 'info', label: 'ℹ️ Informação' },
  { value: 'warning', label: '⚠️ Alerta' },
]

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
  const router = useRouter()

  const isEditing = mode === 'edit'

  const defaultIncludedItems = [
    'Acesso vitalício ao conteúdo',
    'Certificado de conclusão',
    'Material complementar',
    'Avaliações por módulo',
    'Atualizações futuras',
    'Suporte especializado',
    'Plataforma online 24h',
    'Acesso via computador e celular',
    'Esquemas de estudo personalizados'
  ]

  // Inicializar estado
  const initializeState = () => {
    const defaultData = initialData || basicCourseSchema

    let currentFeatures = defaultData.features || {}
    if (Array.isArray(currentFeatures)) {
      // Migração: se features era array, vira o campo 'included' (legado) ou ignoramos em favor da nova estrutura
      currentFeatures = { included: currentFeatures }
    }

    const highlightsData = {
      mode: 'online',
      duration: '40h',
      hasCertificate: true,
      mecRecognition: false,
      mandatoryAssessment: true,
      lifetimeAccess: true,
      complementaryMaterial: true,
      updatesIncluded: true,
      studentSupport: true,
      level: 'all',
      examType: 'module',
      tcc: 'optional',
      ...currentFeatures.highlights
    }

    // Recovery of missing logic from previous context
    const allSections = defaultData.sections || []
    // Tratamento de seções (migração legado)
    let processedSections = allSections.map((s: any) => {
      if (!s.type) {
        const titleLower = s.title?.toLowerCase() || ''
        if (titleLower.includes('sobre')) return { ...s, type: 'sobre' } // Detecta Sobre legado
        if (titleLower.includes('justificativa')) return { ...s, type: 'justificativa' }
        if (titleLower.includes('objetivo')) return { ...s, type: 'objetivos' }
        if (titleLower.includes('metodologia')) return { ...s, type: 'metodologia' }
        if (titleLower.includes('conteúdo') || titleLower.includes('programático')) return { ...s, type: 'conteudo' }
        if (titleLower.includes('docente') || titleLower.includes('professor')) return { ...s, type: 'docentes' }
        if (titleLower.includes('público')) return { ...s, type: 'publico-alvo' }
        if (titleLower.includes('cronograma')) return { ...s, type: 'cronograma' }
        if (titleLower.includes('certifica')) return { ...s, type: 'certificacao' }
        return { ...s, type: 'custom' }
      }
      return s
    })

    // Se estiver criando ou se não houver seção 'sobre', podemos sugerir uma?
    // O StandardSectionEditor já lida com 'adicionar' se não existir.
    // Mas para garantir compatibilidade, se houver 'description' no root e NÃO houver section 'sobre',
    // talvez fosse ideal criar uma section sobre? 
    // O usuário disse: "o sobre ja é pra ser a primeira seção dentre as opções pra ativar ou nao".
    // Então deixamos quieto. Se tiver lá, aparece. Se não, o usuário ativa.

    return {
      ...defaultData,
      description: defaultData.priceInfo?.heroDescription || defaultData.description || '',
      sections: processedSections,
      features: currentFeatures,
      highlights: highlightsData,
      customHeroTags: currentFeatures.customHeroTags || [],
      includedItems: currentFeatures.includedItems || {},
      customIncludedItems: currentFeatures.customIncludedItems || [],
      tagsOrder: currentFeatures.tagsOrder || [],
      includesOrder: currentFeatures.includesOrder || []
    }
  }

  const [formData, setFormData] = useState(initializeState())

  useEffect(() => {
    if (initialData && isEditing) {
      setFormData(initializeState())
    }
  }, [initialData, isEditing])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    startTransition(async () => {
      try {
        // Reindexar ordens
        const finalSections = (formData.sections || []).map((s: any, idx: number) => ({
          ...s,
          order: idx + 1
        }))

        // Calculate effective orders (ensuring all items are present)
        const PREDEFINED_SPECS = [
          { id: 'modality' }, { id: 'hours' }, { id: 'level' }, { id: 'examType' }, { id: 'tcc' },
          { id: 'hasCertificate' }, { id: 'mecRecognition' }, { id: 'lifetimeAccess' },
          { id: 'studentSupport' }, { id: 'complementaryMaterial' }, { id: 'updatesIncluded' }
        ]
        const PREDEFINED_INCLUDES = [
          'lifetimeAccess', 'certificate', 'complementaryMaterial', 'moduleAssessments',
          'futureUpdates', 'specializedSupport', 'platform24h', 'multiDevice', 'studySchemes'
        ]

        const currentTagsOrder = formData.tagsOrder || []
        const tagsOrder = [...currentTagsOrder]
        PREDEFINED_SPECS.forEach(p => { if (!tagsOrder.includes(p.id)) tagsOrder.push(p.id) })
          ; (formData.customHeroTags || []).forEach((c: any) => { if (c.id && !tagsOrder.includes(c.id)) tagsOrder.push(c.id) })

        const currentIncludesOrder = formData.includesOrder || []
        const includesOrder = [...currentIncludesOrder]
        PREDEFINED_INCLUDES.forEach(id => { if (!includesOrder.includes(id)) includesOrder.push(id) })
          ; (formData.customIncludedItems || []).forEach((c: { id?: string }) => { if (c.id && !includesOrder.includes(c.id)) includesOrder.push(c.id) })

        const finalFeatures = {
          highlights: formData.highlights,
          customHeroTags: formData.customHeroTags || [],
          includedItems: formData.includedItems || {},
          customIncludedItems: formData.customIncludedItems || [],
          includesOrder: includesOrder,
          tagsOrder: tagsOrder,
        }

        const submitData = {
          ...formData,
          sections: finalSections,
          features: finalFeatures
        }

        // ... (rest same)

        let result

        if (isEditing) {
          result = await updateCourse(initialData.id, submitData)
        } else {
          result = await createCourse(submitData)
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

  const [activeTab, setActiveTab] = useState('hero')

  const tabs = [
    { id: 'hero', label: 'Topo & Básico', icon: LayoutDashboard },
    { id: 'pricing', label: 'Venda', icon: DollarSign },
    { id: 'options', label: 'Opções', icon: Settings },
    { id: 'structure', label: 'Conteúdo & Seções', icon: List },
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

  // ... (handlers keep same)

  return (
    <form onSubmit={handleSubmit} className="space-y-8">

      {/* Tab Navigation */}
      <div className="flex items-center gap-2 p-1 bg-gray-100/80 rounded-xl border border-gray-200 mb-8 overflow-x-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon
          const isActive = activeTab === tab.id
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`
                flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all whitespace-nowrap
                ${isActive
                  ? 'bg-white text-wine-dark shadow-sm border border-gray-200'
                  : 'text-gray-500 hover:text-gray-700 hover:bg-white/50'
                }
              `}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-wine-dark' : 'text-gray-400'}`} />
              {tab.label}
            </button>
          )
        })}
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 lg:p-8">
        {/* HERO TAB */}
        {activeTab === 'hero' && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <LayoutDashboard className="w-5 h-5 text-gray-400" />
                    Informações Principais
                  </h3>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="title">Título do Curso <span className="text-red-500">*</span></Label>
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
                      <Label htmlFor="slug">Slug (URL) <span className="text-red-500">*</span></Label>
                      <Input
                        id="slug"
                        value={formData.slug}
                        onChange={(e) => setFormData((prev: any) => ({ ...prev, slug: e.target.value }))}
                        placeholder="curso-exemplo"
                        disabled={isPending}
                        required
                      />
                      <p className="text-xs text-gray-500">URL: /cursos/{formData.slug || '...'}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="courseType">Tipo</Label>
                        <select
                          id="courseType"
                          value={formData.courseType}
                          onChange={(e) => setFormData((prev: any) => ({ ...prev, courseType: e.target.value }))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white"
                          disabled={isPending}
                        >
                          <option value="livre">Livre</option>
                          <option value="tecnico">Técnico</option>
                          <option value="superior">Superior</option>
                          <option value="pos">Pós-graduação</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="level">Nível</Label>
                        <select
                          id="level"
                          value={formData.level || 'iniciante'}
                          onChange={(e) => setFormData((prev: any) => ({ ...prev, level: e.target.value }))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white"
                          disabled={isPending}
                        >
                          <option value="iniciante">Iniciante</option>
                          <option value="intermediario">Intermediário</option>
                          <option value="avancado">Avançado</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="category">Categoria</Label>
                      <Input
                        id="category"
                        value={formData.category || ''}
                        onChange={(e) => setFormData((prev: any) => ({ ...prev, category: e.target.value }))}
                        placeholder="Ex: Direito, Tecnologia..."
                        disabled={isPending}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <ImageIcon className="w-5 h-5 text-gray-400" />
                    Imagem de Capa
                  </h3>
                  <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                    <ImageUpload
                      value={formData.bannerCard}
                      onChange={(url) => setFormData((prev: any) => ({ ...prev, bannerCard: url }))}
                      placeholder="Banner Principal (800x600px)"
                      folder="courses"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* PRICING TAB - Apenas Venda */}
        {activeTab === 'pricing' && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2">
            <div className="max-w-2xl">
              <h3 className="text-lg font-bold text-gray-900 border-b pb-2 mb-6">Informações de Venda</h3>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="space-y-2">
                  <Label htmlFor="price">Preço (R$)</Label>
                  <Input
                    id="price"
                    type="number"
                    step="0.01"
                    value={formData.priceInfo?.price || '0'}
                    onChange={(e) => setFormData((prev: any) => ({
                      ...prev,
                      priceInfo: { ...prev.priceInfo, price: e.target.value }
                    }))}
                    className="text-lg font-semibold text-green-700"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="workloadHours">Horas (Exibição)</Label>
                  <Input
                    id="workloadHours"
                    value={formData.workloadHours}
                    onChange={(e) => setFormData((prev: any) => ({ ...prev, workloadHours: e.target.value }))}
                    placeholder="40"
                  />
                </div>
              </div>

              <div className="bg-orange-50 p-4 rounded-xl border border-orange-100 space-y-3 mb-6">
                <h4 className="font-bold text-orange-800 text-sm uppercase flex items-center gap-2">
                  <Award className="w-4 h-4" />
                  Cupom & Checkout Externo
                </h4>
                <div className="space-y-2">
                  <Label htmlFor="paymentUrl">Link de Pagamento (Asaas/Hotmart)</Label>
                  <Input
                    id="paymentUrl"
                    type="url"
                    value={formData.priceInfo?.paymentUrl || ''}
                    onChange={(e) => setFormData((prev: any) => ({
                      ...prev,
                      priceInfo: { ...prev.priceInfo, paymentUrl: e.target.value }
                    }))}
                    placeholder="https://..."
                    className="bg-white"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="couponCode">Cupom de Desconto (Opcional)</Label>
                  <Input
                    id="couponCode"
                    value={formData.priceInfo?.couponCode || ''}
                    onChange={(e) => setFormData((prev: any) => ({
                      ...prev,
                      priceInfo: { ...prev.priceInfo, couponCode: e.target.value }
                    }))}
                    placeholder="Ex: IADAP10"
                    className="bg-white border-dashed border-orange-300"
                  />
                  <p className="text-xs text-orange-700">Se preenchido, aparecerá um card de destaque.</p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="couponLink">Link com Desconto</Label>
                  <Input
                    id="couponLink"
                    value={formData.priceInfo?.couponLink || ''}
                    onChange={(e) => setFormData((prev: any) => ({
                      ...prev,
                      priceInfo: { ...prev.priceInfo, couponLink: e.target.value }
                    }))}
                    placeholder="Link direto do checkout com desconto"
                    className="bg-white"
                  />
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 bg-blue-50 rounded-lg border border-blue-100">
                <input
                  id="isActive"
                  type="checkbox"
                  checked={formData.isActive}
                  onChange={(e) => setFormData((prev: any) => ({ ...prev, isActive: e.target.checked }))}
                  className="w-4 h-4 text-blue-600 rounded"
                />
                <Label htmlFor="isActive" className="text-blue-900 font-medium cursor-pointer">
                  Curso Ativo e Visível no Site
                </Label>
              </div>
            </div>
          </div>
        )}

        {/* OPTIONS TAB - Tags e Itens */}
        {activeTab === 'options' && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* TAGS & SPECS SECTION */}
              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                    <List className="w-5 h-5 text-gray-400" />
                    Tags & Características (Hero/Cards)
                  </h3>
                  <button
                    type="button"
                    onClick={() => {
                      const id = crypto.randomUUID()
                      const newTag = { id, label: '', icon: 'star', showInHero: true, showInCard: false, isCustom: true }
                      const newTags = [...(formData.customHeroTags || []), newTag]
                      const newOrder = [...(formData.tagsOrder || []), id]
                      setFormData((prev: any) => ({
                        ...prev,
                        customHeroTags: newTags,
                        tagsOrder: newOrder
                      }))
                    }}
                    className="text-xs bg-amber-100 text-amber-700 hover:bg-amber-200 px-3 py-1.5 rounded-lg font-bold transition-colors flex items-center gap-1"
                  >
                    + Nova Tag
                  </button>
                </div>
                <p className="text-xs text-gray-500 mb-6">
                  Configure quais informações aparecem no topo do curso (H) e no card da página inicial (C). Arraste para ordenar.
                </p>

                <div className="space-y-3">
                  {(() => {
                    const PREDEFINED_SPECS = [
                      { id: 'modality', label: '🖥️ Modalidade', type: 'select', key: 'mode', options: { online: 'Online', presencial: 'Presencial', hibrido: 'Híbrido' } },
                      { id: 'hours', label: '⏱️ Carga Horária', type: 'input', key: 'workloadHours' },
                      { id: 'level', label: '🎯 Nível', type: 'select', key: 'level', options: { all: 'Todos os níveis', beginner: 'Iniciante', intermediate: 'Intermediário', advanced: 'Avançado' } },
                      { id: 'examType', label: '📝 Avaliação', type: 'select', key: 'examType', options: { module: 'Prova por Módulo', final: 'Prova Final', none: 'Sem Prova' } },
                      { id: 'tcc', label: '🎓 TCC', type: 'select', key: 'tcc', options: { none: 'Não possui', optional: 'Opcional', mandatory: 'Obrigatório' } },
                      { id: 'hasCertificate', label: '📜 Certificado Incluso', type: 'checkbox', key: 'hasCertificate' },
                      { id: 'mecRecognition', label: '🏛️ Reconhecimento MEC', type: 'checkbox', key: 'mecRecognition' },
                      { id: 'lifetimeAccess', label: '♾️ Acesso Vitalício', type: 'checkbox', key: 'lifetimeAccess' },
                      { id: 'studentSupport', label: '💬 Suporte ao Aluno', type: 'checkbox', key: 'studentSupport' },
                      { id: 'complementaryMaterial', label: '📚 Material Complementar', type: 'checkbox', key: 'complementaryMaterial' },
                      { id: 'updatesIncluded', label: '🔄 Atualizações Incluídas', type: 'checkbox', key: 'updatesIncluded' },
                    ]

                    let currentOrder = formData.tagsOrder || []
                    const allTagsMap: Record<string, any> = {}

                    PREDEFINED_SPECS.forEach(p => {
                      allTagsMap[p.id] = {
                        ...p,
                        isPredefined: true,
                        showInHero: true,
                        showInCard: false
                      }
                      // Correctly map current states to standard fields
                      if (p.id === 'modality') {
                        allTagsMap[p.id].showInHero = formData.highlights?.showModeInHero !== false
                        allTagsMap[p.id].showInCard = formData.highlights?.showModeInCard !== false
                      } else if (p.id === 'hours') {
                        allTagsMap[p.id].showInHero = true
                        allTagsMap[p.id].showInCard = formData.highlights?.hoursInCard !== false
                      } else {
                        const heroKey = p.id === 'level' ? 'showLevelInHero' : p.id === 'examType' ? 'showExamTypeInHero' : p.id === 'tcc' ? 'showTccInHero' : p.id === 'mecRecognition' ? 'mecInHero' : p.id === 'lifetimeAccess' ? 'lifetimeInHero' : p.id === 'studentSupport' ? 'supportInHero' : p.id === 'complementaryMaterial' ? 'materialInHero' : p.id === 'updatesIncluded' ? 'updatesInHero' : p.id === 'hasCertificate' ? 'certificateInHero' : (p.id + 'InHero');
                        const cardKey = p.id === 'level' ? 'showLevelInCard' : p.id === 'examType' ? 'showExamTypeInCard' : p.id === 'tcc' ? 'showTccInCard' : p.id === 'mecRecognition' ? 'mecInCard' : p.id === 'lifetimeAccess' ? 'lifetimeInCard' : p.id === 'studentSupport' ? 'supportInCard' : p.id === 'complementaryMaterial' ? 'materialInCard' : p.id === 'updatesIncluded' ? 'updatesInCard' : p.id === 'hasCertificate' ? 'certificateInCard' : (p.id + 'InCard');

                        allTagsMap[p.id].showInHero = formData.highlights?.[heroKey] ?? (p.type === 'checkbox' ? (formData.highlights?.[p.key] === true) : true)
                        allTagsMap[p.id].showInCard = formData.highlights?.[cardKey] === true
                      }
                    })

                      ; (formData.customHeroTags || []).forEach((c: any) => {
                        const id = c.id || `custom-${c.label}`
                        allTagsMap[id] = { ...c, id, isCustom: true }
                      })

                    // Ensure tagsOrder is fully populated for both predefined and custom
                    // Use a stable base order if currentOrder is empty
                    const baseOrder = [...currentOrder]
                    PREDEFINED_SPECS.forEach(p => { if (!baseOrder.includes(p.id)) baseOrder.push(p.id) })
                    Object.keys(allTagsMap).forEach(id => {
                      if (allTagsMap[id].isCustom && !baseOrder.includes(id)) {
                        baseOrder.push(id)
                      }
                    })

                    const finalOrder = baseOrder.filter(id => allTagsMap[id])

                    return finalOrder.map((id, idx) => {
                      const tag = allTagsMap[id]
                      let isActive = true
                      if (tag.isPredefined) {
                        if (tag.type === 'checkbox') {
                          isActive = formData.highlights?.[tag.key] === true
                        } else {
                          if (tag.id === 'modality') isActive = formData.highlights?.showModeInHero !== false || formData.highlights?.showModeInCard === true
                          else if (tag.id === 'hours') isActive = formData.highlights?.hoursInHero !== false || formData.highlights?.hoursInCard === true
                          else if (tag.id === 'level') isActive = formData.highlights?.showLevelInHero === true || formData.highlights?.showLevelInCard === true
                          else if (tag.id === 'examType') isActive = formData.highlights?.showExamTypeInHero === true || formData.highlights?.showExamTypeInCard === true
                          else if (tag.id === 'tcc') isActive = formData.highlights?.showTccInHero === true || formData.highlights?.showTccInCard === true
                        }
                      }

                      return (
                        <div
                          key={id}
                          draggable
                          onDragStart={(e) => {
                            e.dataTransfer.setData('tagIdx', idx.toString())
                            e.currentTarget.classList.add('opacity-40', 'scale-[0.98]')
                          }}
                          onDragEnd={(e) => {
                            e.currentTarget.classList.remove('opacity-40', 'scale-[0.98]')
                          }}
                          onDragOver={(e) => {
                            e.preventDefault()
                            e.currentTarget.classList.add('border-amber-400', 'bg-amber-50')
                          }}
                          onDragLeave={(e) => {
                            e.currentTarget.classList.remove('border-amber-400', 'bg-amber-50')
                          }}
                          onDrop={(e) => {
                            e.preventDefault()
                            e.currentTarget.classList.remove('border-amber-400', 'bg-amber-50')
                            const fromIdx = parseInt(e.dataTransfer.getData('tagIdx'))
                            const toIdx = idx
                            if (fromIdx !== toIdx && !isNaN(fromIdx)) {
                              const newOrder = [...finalOrder]
                              const [moved] = newOrder.splice(fromIdx, 1)
                              newOrder.splice(toIdx, 0, moved)
                              setFormData((prev: any) => ({ ...prev, tagsOrder: newOrder }))
                            }
                          }}
                          className={`
                            flex flex-wrap md:flex-nowrap items-center gap-3 p-3 rounded-xl border transition-all cursor-grab active:cursor-grabbing
                            ${isActive ? 'bg-white border-gray-200' : 'bg-gray-50 border-gray-100 opacity-60'}
                          `}
                        >
                          <GripVertical className="w-4 h-4 text-gray-300 shrink-0" />

                          {tag.isPredefined ? (
                            <div className="flex-1 flex flex-wrap items-center gap-4">
                              <div className="flex items-center gap-2 min-w-[140px]">
                                {tag.type === 'checkbox' ? (
                                  <input
                                    type="checkbox"
                                    checked={formData.highlights?.[tag.key] === true}
                                    onChange={(e) => setFormData((prev: any) => ({ ...prev, highlights: { ...prev.highlights, [tag.key]: e.target.checked } }))}
                                    className="rounded text-wine-dark w-4 h-4"
                                  />
                                ) : (
                                  <input
                                    type="checkbox"
                                    checked={
                                      tag.id === 'modality' ? (formData.highlights?.showModeInHero !== false || formData.highlights?.showModeInCard === true) :
                                        tag.id === 'hours' ? (formData.highlights?.hoursInHero !== false || formData.highlights?.hoursInCard === true) :
                                          tag.id === 'level' ? (formData.highlights?.showLevelInHero === true || formData.highlights?.showLevelInCard === true) :
                                            tag.id === 'examType' ? (formData.highlights?.showExamTypeInHero === true || formData.highlights?.showExamTypeInCard === true) :
                                              tag.id === 'tcc' ? (formData.highlights?.showTccInHero === true || formData.highlights?.showTccInCard === true) :
                                                true
                                    }
                                    onChange={(e) => {
                                      const val = e.target.checked;
                                      if (tag.id === 'modality') {
                                        setFormData((prev: any) => ({ ...prev, highlights: { ...prev.highlights, showModeInHero: val, showModeInCard: val } }))
                                      } else if (tag.id === 'hours') {
                                        setFormData((prev: any) => ({ ...prev, highlights: { ...prev.highlights, hoursInHero: val, hoursInCard: val } }))
                                      } else if (tag.id === 'level') {
                                        setFormData((prev: any) => ({ ...prev, highlights: { ...prev.highlights, showLevelInHero: val, showLevelInCard: val } }))
                                      } else if (tag.id === 'examType') {
                                        setFormData((prev: any) => ({ ...prev, highlights: { ...prev.highlights, showExamTypeInHero: val, showExamTypeInCard: val } }))
                                      } else if (tag.id === 'tcc') {
                                        setFormData((prev: any) => ({ ...prev, highlights: { ...prev.highlights, showTccInHero: val, showTccInCard: val } }))
                                      }
                                    }}
                                    className="rounded text-wine-dark w-4 h-4"
                                  />
                                )}
                                <span className="text-sm font-bold text-gray-700">{tag.label}</span>
                              </div>

                              <div className="flex-1">
                                {tag.type === 'select' && (
                                  <select
                                    className="w-full p-1.5 rounded border bg-gray-50 text-xs"
                                    value={formData.highlights?.[tag.key] || Object.keys(tag.options)[0]}
                                    onChange={(e) => setFormData((prev: any) => ({ ...prev, highlights: { ...prev.highlights, [tag.key]: e.target.value } }))}
                                  >
                                    {Object.entries(tag.options).map(([k, v]: any) => <option key={k} value={k}>{v}</option>)}
                                  </select>
                                )}
                                {tag.type === 'input' && (
                                  <input
                                    type="text"
                                    className="w-full p-1.5 rounded border bg-gray-50 text-xs"
                                    value={formData[tag.key]}
                                    onChange={(e) => setFormData((prev: any) => ({ ...prev, [tag.key]: e.target.value }))}
                                    placeholder="Ex: 40"
                                  />
                                )}
                              </div>
                            </div>
                          ) : (
                            <div className="flex-1 flex items-center gap-2">
                              <select
                                value={tag.icon || 'star'}
                                onChange={(e) => {
                                  const newCustom = (formData.customHeroTags || []).map((c: any) =>
                                    (c.id || `custom-${c.label}`) === id ? { ...c, icon: e.target.value } : c
                                  )
                                  setFormData((prev: any) => ({ ...prev, customHeroTags: newCustom }))
                                }}
                                className="w-10 text-center bg-amber-50 border border-amber-100 rounded text-base py-1 cursor-pointer"
                              >
                                {COMMON_ICONS.map(icon => (
                                  <option key={icon.value} value={icon.value} title={icon.label}>{icon.label.split(' ')[0]}</option>
                                ))}
                              </select>
                              <input
                                type="text"
                                value={tag.label}
                                onChange={(e) => {
                                  const newCustom = (formData.customHeroTags || []).map((c: any) =>
                                    (c.id || `custom-${c.label}`) === id ? { ...c, label: e.target.value } : c
                                  )
                                  setFormData((prev: any) => ({ ...prev, customHeroTags: newCustom }))
                                }}
                                className="flex-1 bg-transparent text-sm border-none focus:ring-0 p-0 font-bold placeholder:text-gray-300"
                                placeholder="Nome da tag..."
                              />
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.preventDefault()
                                  e.stopPropagation()
                                  const newCustom = (formData.customHeroTags || []).filter((c: any) => (c.id || `custom-${c.label}`) !== id)
                                  const newOrder = (formData.tagsOrder || []).filter((oid: string) => oid !== id)
                                  setFormData((prev: any) => ({
                                    ...prev,
                                    customHeroTags: newCustom,
                                    tagsOrder: newOrder
                                  }))
                                }}
                                className="text-red-300 hover:text-red-500 transition-colors p-1"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          )}

                          {/* Toggles H / C */}
                          <div className="flex gap-2 shrink-0 border-l pl-3">
                            <label className="flex flex-col items-center gap-0.5 cursor-pointer" title="Exibir no Hero">
                              <span className={`text-[10px] font-bold ${tag.showInHero ? 'text-wine-dark' : 'text-gray-300'}`}>HERO</span>
                              <input
                                type="checkbox"
                                checked={!!tag.showInHero}
                                onChange={(e) => {
                                  if (tag.isPredefined) {
                                    let field = '';
                                    if (tag.id === 'modality') field = 'showModeInHero';
                                    else if (tag.id === 'hours') return;
                                    else if (tag.id === 'mecRecognition') field = 'mecInHero';
                                    else if (tag.id === 'lifetimeAccess') field = 'lifetimeInHero';
                                    else if (tag.id === 'studentSupport') field = 'supportInHero';
                                    else if (tag.id === 'complementaryMaterial') field = 'materialInHero';
                                    else if (tag.id === 'updatesIncluded') field = 'updatesInHero';
                                    else if (tag.id === 'hasCertificate') field = 'certificateInHero';
                                    else if (tag.id === 'level') field = 'showLevelInHero';
                                    else if (tag.id === 'examType') field = 'showExamTypeInHero';
                                    else if (tag.id === 'tcc') field = 'showTccInHero';
                                    else field = tag.id + 'InHero';

                                    setFormData((prev: any) => ({ ...prev, highlights: { ...prev.highlights, [field]: e.target.checked } }))
                                  } else {
                                    const newCustom = (formData.customHeroTags || []).map((c: any) =>
                                      (c.id || `custom-${c.label}`) === id ? { ...c, showInHero: e.target.checked } : c
                                    )
                                    setFormData((prev: any) => ({ ...prev, customHeroTags: newCustom }))
                                  }
                                }}
                                className="rounded text-wine-dark w-4 h-4"
                              />
                            </label>
                            <label className="flex flex-col items-center gap-0.5 cursor-pointer" title="Exibir no Card">
                              <span className={`text-[10px] font-bold ${tag.showInCard ? 'text-blue-500' : 'text-gray-300'}`}>CARD</span>
                              <input
                                type="checkbox"
                                checked={!!tag.showInCard}
                                onChange={(e) => {
                                  if (tag.isPredefined) {
                                    let field = '';
                                    if (tag.id === 'modality') field = 'showModeInCard';
                                    else if (tag.id === 'hours') field = 'hoursInCard';
                                    else if (tag.id === 'mecRecognition') field = 'mecInCard';
                                    else if (tag.id === 'lifetimeAccess') field = 'lifetimeInCard';
                                    else if (tag.id === 'studentSupport') field = 'supportInCard';
                                    else if (tag.id === 'complementaryMaterial') field = 'materialInCard';
                                    else if (tag.id === 'updatesIncluded') field = 'updatesInCard';
                                    else if (tag.id === 'hasCertificate') field = 'certificateInCard';
                                    else if (tag.id === 'level') field = 'showLevelInCard';
                                    else if (tag.id === 'examType') field = 'showExamTypeInCard';
                                    else if (tag.id === 'tcc') field = 'showTccInCard';
                                    else field = tag.id + 'InCard';

                                    setFormData((prev: any) => ({ ...prev, highlights: { ...prev.highlights, [field]: e.target.checked } }))
                                  } else {
                                    const newCustom = (formData.customHeroTags || []).map((c: any) =>
                                      (c.id || `custom-${c.label}`) === id ? { ...c, showInCard: e.target.checked } : c
                                    )
                                    setFormData((prev: any) => ({ ...prev, customHeroTags: newCustom }))
                                  }
                                }}
                                className="rounded text-blue-500 w-4 h-4"
                              />
                            </label>
                          </div>
                        </div>
                      )
                    })
                  })()}
                </div>
              </div>

              {/* INCLUDED ITEMS SECTION */}
              <div className="bg-white p-6 rounded-xl border border-gray-200">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-bold text-gray-900">O que está incluso?</h3>
                  <button
                    type="button"
                    onClick={() => {
                      const id = crypto.randomUUID()
                      const newItem = { id, text: '', icon: 'file', isCustom: true }
                      const newItems = [...(formData.customIncludedItems || []), newItem]
                      const newOrder = [...(formData.includesOrder || []), id]
                      setFormData((prev: any) => ({
                        ...prev,
                        customIncludedItems: newItems,
                        includesOrder: newOrder
                      }))
                    }}
                    className="text-xs bg-blue-50 text-blue-600 hover:bg-blue-100 px-3 py-1.5 rounded-lg font-bold transition-colors flex items-center gap-1"
                  >
                    + Novo Item
                  </button>
                </div>
                <p className="text-xs text-gray-500 mb-6">
                  Arraste os itens para definir a ordem exata na sidebar.
                </p>

                <div className="space-y-2">
                  {(() => {
                    const PREDEFINED = [
                      { id: 'lifetimeAccess', label: '♾️ Acesso vitalício ao conteúdo', icon: 'shield' },
                      { id: 'certificate', label: '🎓 Certificado de conclusão', icon: 'award' },
                      { id: 'complementaryMaterial', label: '📚 Material complementar', icon: 'file' },
                      { id: 'moduleAssessments', label: '📝 Avaliações por módulo', icon: 'check' },
                      { id: 'futureUpdates', label: '🔄 Atualizações futuras', icon: 'refresh' },
                      { id: 'specializedSupport', label: '💬 Suporte especializado', icon: 'users' },
                      { id: 'platform24h', label: '🌐 Plataforma online 24h', icon: 'monitor' },
                      { id: 'multiDevice', label: '📱 Acesso via computador e celular', icon: 'smartphone' },
                      { id: 'studySchemes', label: '🧠 Esquemas de estudo personalizados', icon: 'book' },
                    ]

                    let currentOrder = formData.includesOrder || []
                    const allPossibleItemsMap: Record<string, any> = {}
                    PREDEFINED.forEach(p => allPossibleItemsMap[p.id] = { ...p, isPredefined: true })
                      ; (formData.customIncludedItems || []).forEach((c: any) => {
                        const id = c.id || `custom-${c.text}`
                        allPossibleItemsMap[id] = { ...c, id, isCustom: true }
                      })

                    // Ensure includesOrder is fully populated
                    const baseIncludeOrder = [...currentOrder]
                    PREDEFINED.forEach(p => { if (!baseIncludeOrder.includes(p.id)) baseIncludeOrder.push(p.id) })
                    Object.keys(allPossibleItemsMap).forEach(id => {
                      if (allPossibleItemsMap[id].isCustom && !baseIncludeOrder.includes(id)) {
                        baseIncludeOrder.push(id)
                      }
                    })

                    const finalOrder = baseIncludeOrder.filter(id => allPossibleItemsMap[id])

                    return finalOrder.map((id, idx) => {
                      const item = allPossibleItemsMap[id]
                      const isEnabled = item.isPredefined
                        ? (formData.includedItems?.[id] !== false)
                        : true

                      return (
                        <div
                          key={id}
                          draggable
                          onDragStart={(e) => {
                            e.dataTransfer.setData('inclusionIdx', idx.toString())
                            e.currentTarget.classList.add('opacity-50', 'scale-[0.98]')
                          }}
                          onDragEnd={(e) => {
                            e.currentTarget.classList.remove('opacity-50', 'scale-[0.98]')
                          }}
                          onDragOver={(e) => {
                            e.preventDefault()
                            e.currentTarget.classList.add('border-blue-500', 'bg-blue-50')
                          }}
                          onDragLeave={(e) => {
                            e.currentTarget.classList.remove('border-blue-500', 'bg-blue-50')
                          }}
                          onDrop={(e) => {
                            e.preventDefault()
                            e.currentTarget.classList.remove('border-blue-500', 'bg-blue-50')
                            const fromIdx = parseInt(e.dataTransfer.getData('inclusionIdx'))
                            const toIdx = idx
                            if (fromIdx !== toIdx && !isNaN(fromIdx)) {
                              const newOrder = [...finalOrder]
                              const [moved] = newOrder.splice(fromIdx, 1)
                              newOrder.splice(toIdx, 0, moved)
                              setFormData((prev: any) => ({ ...prev, includesOrder: newOrder }))
                            }
                          }}
                          className={`
                            flex items-center gap-3 p-3 rounded-xl border transition-all cursor-grab active:cursor-grabbing
                            ${isEnabled ? 'bg-white border-gray-200' : 'bg-gray-50 border-gray-100 opacity-60'}
                          `}
                        >
                          <GripVertical className="w-4 h-4 text-gray-300 shrink-0" />

                          {item.isPredefined ? (
                            <>
                              <input
                                type="checkbox"
                                checked={isEnabled}
                                onChange={(e) => setFormData((prev: any) => ({
                                  ...prev,
                                  includedItems: { ...prev.includedItems, [id]: e.target.checked }
                                }))}
                                className="rounded text-wine-dark focus:ring-wine-dark w-4 h-4"
                              />
                              <span className="text-sm font-medium text-gray-700 flex-1">{item.label}</span>
                              <span className="text-[10px] uppercase font-bold text-gray-300 tracking-widest">Padrão</span>
                            </>
                          ) : (
                            <>
                              <select
                                value={item.icon || 'file'}
                                onChange={(e) => {
                                  const newCustom = (formData.customIncludedItems || []).map((c: any) =>
                                    (c.id || `custom-${c.text}`) === id ? { ...c, icon: e.target.value } : c
                                  )
                                  setFormData((prev: any) => ({ ...prev, customIncludedItems: newCustom }))
                                }}
                                className="w-10 text-center bg-gray-50 border border-blue-100 rounded text-base py-1 cursor-pointer"
                              >
                                {COMMON_ICONS.map(icon => (
                                  <option key={icon.value} value={icon.value} title={icon.label}>{icon.label.split(' ')[0]}</option>
                                ))}
                              </select>
                              <input
                                type="text"
                                value={item.text}
                                onChange={(e) => {
                                  const newCustom = (formData.customIncludedItems || []).map((c: any) =>
                                    (c.id || `custom-${c.text}`) === id ? { ...c, text: e.target.value } : c
                                  )
                                  setFormData((prev: any) => ({ ...prev, customIncludedItems: newCustom }))
                                }}
                                className="flex-1 bg-transparent text-sm border-none focus:ring-0 p-0 font-medium placeholder:text-gray-300"
                                placeholder="Descreva o item..."
                              />
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.preventDefault()
                                  e.stopPropagation()
                                  const newCustom = (formData.customIncludedItems || []).filter((c: any) => (c.id || `custom-${c.text}`) !== id)
                                  const newOrder = (formData.includesOrder || []).filter((oid: string) => oid !== id)
                                  setFormData((prev: any) => ({
                                    ...prev,
                                    customIncludedItems: newCustom,
                                    includesOrder: newOrder
                                  }))
                                }}
                                className="text-red-300 hover:text-red-500 transition-colors p-1"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </>
                          )}
                        </div>
                      )
                    })
                  })()}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STRUCTURE TAB */}
        {activeTab === 'structure' && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2">
            <div className="space-y-6">
              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
                <Label htmlFor="description" className="text-base font-bold text-gray-900 mb-2 block">
                  Descrição Curta (Hero)
                </Label>
                <p className="text-sm text-gray-500 mb-3">
                  Texto atrativo que aparece no topo da página para convencer o aluno a continuar lendo. Use 1-2 parágrafos curtos.
                </p>
                <textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Descreva seu curso em detalhes..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 min-h-[150px]"
                  rows={6}
                  required
                />
              </div>

              <div className="pt-4">
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <List className="w-5 h-5 text-gray-400" />
                  Módulos e Seções Adicionais
                </h3>
                <StandardSectionEditor
                  sections={formData.sections || []}
                  onChange={(sections) => setFormData(prev => ({ ...prev, sections }))}
                />
              </div>
            </div>
          </div>
        )}

        {/* Message Error */}
        {error && (
          <div className="mt-6 p-4 bg-red-50 text-red-700 rounded-lg flex items-center gap-2 border border-red-200">
            <AlertCircle className="w-5 h-5" />
            {error}
          </div>
        )}

        {/* Footer Actions */}
        <div className="flex items-center justify-end gap-3 pt-8 mt-8 border-t border-gray-100">
          <Link href="/admin/cursos">
            <Button type="button" variant="outline" disabled={isPending}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Cancelar
            </Button>
          </Link>
          <Button
            type="submit"
            disabled={isPending}
            className="bg-wine-dark hover:bg-wine-dark/90 text-white min-w-[150px]"
          >
            {isPending ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                <Save className="w-4 h-4 mr-2" />
                Salvar Curso
              </>
            )}
          </Button>
        </div>
      </div>
    </form >
  )
}