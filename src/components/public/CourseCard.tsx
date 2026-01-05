import Link from 'next/link'
import Image from 'next/image'
import { Badge } from '@/components/ui/Badge'
import { Clock, Award, Shield, Building2, MessageCircle, ArrowRight, Monitor, Tag, Trophy, BookOpen, Video, Play, Headphones, Mic, User, Globe, Lock, HelpCircle, Calendar, CircleDot, Hourglass, Target, Rocket, Lightbulb, Brain, TrendingUp, Heart, Flame, Gift, DollarSign, Download, Info, AlertTriangle, FileEdit, Folder, Scroll, GraduationCap, BarChart, CheckCircle, Star, FileText, Smartphone, RefreshCw } from 'lucide-react'

interface CourseCardProps {
  id: string
  slug: string
  title: string
  courseType: string
  workloadHours: number
  bannerCard?: string | null
  priceInfo: {
    currentPrice: number
    originalPrice?: number
    currency: string
    promotionalText?: string
    installments?: number
  }
  features?: any // Objeto com highlights e configurações
}

const courseTypeLabels: Record<string, string> = {
  online: 'Online',
  presencial: 'Presencial',
  hibrido: 'Híbrido'
}

const courseTypeBadgeVariant: Record<string, 'online' | 'presencial' | 'hibrido' | 'default'> = {
  online: 'online' as const,
  presencial: 'presencial' as const,
  hibrido: 'hibrido' as const
}

export default function CourseCard({
  slug,
  title,
  courseType,
  workloadHours,
  bannerCard,
  priceInfo,
  features
}: CourseCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(price)
  }

  // Parse highlights para tags do card
  const highlights = features?.highlights || {}

  // Build card tags following tagsOrder and "InCard" visibility flags
  // Predefined Specs Order (matching admin and course page)
  const PREDEFINED_SPEC_IDS = [
    'modality', 'hours', 'level', 'examType', 'tcc', 'hasCertificate',
    'mecRecognition', 'lifetimeAccess', 'studentSupport', 'complementaryMaterial', 'updatesIncluded'
  ]
  const tagsOrder = features?.tagsOrder || []
  const customTags = features?.customHeroTags || []
  const cardTags: { icon: React.ReactNode; label: string }[] = []

  // Map predefined specs labels for Card
  const predefinedMap: Record<string, { icon: React.ReactNode, label: string, show: boolean }> = {
    modality: { icon: <Monitor size={12} />, label: courseTypeLabels[courseType] || courseType, show: highlights.showModeInCard !== false },
    hours: { icon: <Clock size={12} />, label: `${workloadHours}h`, show: highlights.hoursInCard !== false && !!workloadHours },
    hasCertificate: { icon: <Award size={12} />, label: 'Certificado', show: highlights.certificateInCard !== false && highlights.hasCertificate !== false },
    lifetimeAccess: { icon: <Shield size={12} />, label: 'Vitalício', show: highlights.lifetimeInCard === true && highlights.lifetimeAccess !== false },
    mecRecognition: { icon: <Building2 size={12} />, label: 'Rec. MEC', show: highlights.mecInCard === true && highlights.mecRecognition === true },
    studentSupport: { icon: <MessageCircle size={12} />, label: 'Suporte', show: highlights.supportInCard === true && highlights.studentSupport !== false },
    level: { icon: <ArrowRight size={12} />, label: highlights.level, show: highlights.showLevelInCard === true },
    examType: { icon: <ArrowRight size={12} />, label: 'Avaliação', show: highlights.showExamTypeInCard === true },
    tcc: { icon: <ArrowRight size={12} />, label: 'TCC', show: highlights.showTccInCard === true },
    complementaryMaterial: { icon: <BookOpen size={12} />, label: 'Material', show: highlights.showMaterialInCard === true },
    updatesIncluded: { icon: <RefreshCw size={12} />, label: 'Atualizações', show: highlights.showUpdatesInCard === true },
  }

  const customMap: Record<string, any> = {}
  customTags.forEach((ct: any) => {
    const id = ct.id || `custom-${ct.label}`
    customMap[id] = ct
  })

  const displayedIds = new Set<string>()

  // 1. Process Order (from admin configuration)
  tagsOrder.forEach((id: string) => {
    if (cardTags.length >= 6) return

    if (predefinedMap[id]) {
      if (predefinedMap[id].show) cardTags.push({ icon: predefinedMap[id].icon, label: predefinedMap[id].label })
      displayedIds.add(id)
    } else if (customMap[id]) {
      if (customMap[id].showInCard === true) {
        const IconComponent = ({ name }: { name: string }) => {
          const icons: Record<string, any> = {
            award: Award, trophy: Trophy, medal: Award, star: Star, certificate: Scroll, book: BookOpen, notebook: FileText, pen: FileEdit, folder: Folder, video: Video, play: Play, headphones: Headphones, mic: Mic, users: GraduationCap, user: User, chat: MessageCircle, mentor: GraduationCap, monitor: Monitor, smartphone: Smartphone, globe: Globe, check: CheckCircle, shield: Shield, lock: Lock, question: HelpCircle, clock: Clock, calendar: Calendar, infinity: CircleDot, hourglass: Hourglass, refresh: ArrowRight, target: Target, rocket: Rocket, lightbulb: Lightbulb, brain: Brain, chart: TrendingUp, heart: Heart, flame: Flame, gift: Gift, money: DollarSign, download: Download, info: Info, warning: AlertTriangle
          }
          const Icon = icons[name] || Tag
          return <Icon size={12} />
        }
        cardTags.push({ icon: <IconComponent name={customMap[id].icon} />, label: customMap[id].label })
      }
      displayedIds.add(id)
    }
  })

  // 2. Fallback for orphans (following the fixed predefined order)
  if (cardTags.length < 6) {
    PREDEFINED_SPEC_IDS.forEach(id => {
      if (cardTags.length >= 6) return
      if (!displayedIds.has(id) && predefinedMap[id] && predefinedMap[id].show) {
        cardTags.push({ icon: predefinedMap[id].icon, label: predefinedMap[id].label })
        displayedIds.add(id)
      }
    })
  }

  const displayTags = cardTags


  // Calculate installment
  const installmentValue = priceInfo.installments
    ? priceInfo.currentPrice / priceInfo.installments
    : priceInfo.currentPrice / 12

  return (
    <div className="group h-full flex flex-col bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100">
      {/* Banner with overlay badge */}
      <div className="relative aspect-[16/10] bg-gray-100 overflow-hidden">
        {bannerCard ? (
          <Image
            src={bannerCard}
            alt={title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-wine-dark to-wine-dark/80 flex items-center justify-center">
            <span className="text-white/50 text-sm">Sem imagem</span>
          </div>
        )}

        {/* Badge overlay */}
        <div className="absolute top-3 left-3">
          <Badge variant={courseTypeBadgeVariant[courseType] || 'default'} className="shadow-sm">
            {courseTypeLabels[courseType] || courseType}
          </Badge>
        </div>
      </div>

      {/* Content */}
      <div className="flex-grow p-5 flex flex-col">
        {/* Title */}
        <h3 className="text-lg font-bold text-gray-900 leading-tight mb-3 line-clamp-2 group-hover:text-wine-dark transition-colors">
          {title}
        </h3>

        {/* Tags */}
        {displayTags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {displayTags.map((tag: { icon: React.ReactNode; label: string }, idx: number) => (
              <span
                key={idx}
                className="inline-flex items-center gap-1 text-xs text-gray-500 bg-gray-50 px-2 py-1 rounded-full"
              >
                {tag.icon}
                {tag.label}
              </span>
            ))}
          </div>
        )}

        {/* Spacer */}
        <div className="flex-grow" />

        {/* Price */}
        <div className="mt-auto">
          <div className="flex items-baseline gap-2 mb-1">
            <span className="text-2xl font-bold text-wine-dark">
              {formatPrice(priceInfo.currentPrice)}
            </span>
            {priceInfo.originalPrice && priceInfo.originalPrice > priceInfo.currentPrice && (
              <span className="text-sm text-gray-400 line-through">
                {formatPrice(priceInfo.originalPrice)}
              </span>
            )}
          </div>
          <p className="text-xs text-gray-500 mb-4">
            ou 12x de {formatPrice(installmentValue)}
          </p>

          {/* CTA */}
          <Link
            href={`/cursos/${slug}`}
            className="flex items-center justify-center gap-2 w-full py-3 bg-wine-dark hover:bg-wine-dark/90 text-white font-semibold rounded-lg transition-all group-hover:gap-3"
          >
            Saiba mais
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </div>
  )
}