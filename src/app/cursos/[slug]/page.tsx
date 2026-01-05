import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { prisma } from '@/lib/prisma'
import Image from 'next/image'
import Link from 'next/link'
import CourseSidebar from '@/components/public/CourseSidebar'
import MobileCheckoutBar from '@/components/public/MobileCheckoutBar'
import CourseContentSections from '@/components/public/CourseContentSections'
import { Clock, Award, Monitor, GraduationCap, BarChart, ShieldCheck, PlayCircle, Users, RefreshCw, FileText, Smartphone, Star, CheckCircle, ClipboardCheck, BookMarked, Trophy, BookOpen, Video, Play, Headphones, Mic, User, MessageCircle, Globe, Lock, HelpCircle, Calendar, CircleDot, Hourglass, Target, Rocket, Lightbulb, Brain, TrendingUp, Heart, Flame, Gift, DollarSign, Download, Info, AlertTriangle, FileEdit, Folder, Scroll } from 'lucide-react'

interface CoursePageProps {
  params: Promise<{ slug: string }>
}

async function getCourseBySlug(slug: string) {
  try {
    const course = await prisma.course.findFirst({
      where: {
        slug,
        isActive: true,
      },
      include: {
        coupons: {
          where: {
            isActive: true,
          },
          orderBy: {
            createdAt: 'desc',
          },
        },
      },
    })

    if (!course) {
      return null
    }

    return {
      ...course,
      sections: Array.isArray(course.sections) ? course.sections : [],
      features: Array.isArray(course.features) ? course.features : (course.features || {}),
    }
  } catch (error) {
    console.error('Error fetching course:', error)
    return null
  }
}

export async function generateStaticParams() {
  try {
    const courses = await prisma.course.findMany({
      where: {
        isActive: true,
      },
      select: {
        slug: true,
      },
    })

    return courses.map((course: any) => ({
      slug: course.slug,
    }))
  } catch (error) {
    console.error('Error generating static params:', error)
    return []
  }
}

export async function generateMetadata({
  params,
}: CoursePageProps): Promise<Metadata> {
  const { slug } = await params
  const course = await getCourseBySlug(slug)

  if (!course) {
    return {
      title: 'Curso não encontrado - IADAP',
      description: 'O curso que você procura não foi encontrado.',
    }
  }

  const aboutSection = course.sections.find(
    (section: any) => section.type === 'sobre' || section.title?.toLowerCase().includes('sobre')
  )

  const description = aboutSection?.content
    ? aboutSection.content.replace(/<[^>]*>/g, '').substring(0, 160) + '...'
    : `${course.title} - Curso completo de ${course.workloadHours} horas. Certificação reconhecida e conteúdo atualizado.`

  return {
    title: `${course.title} - IADAP`,
    description,
    keywords: [
      course.title,
      'curso',
      course.courseType,
      'IADAP',
      'certificação',
      'educação',
      'capacitação profissional'
    ],
    openGraph: {
      title: course.title,
      description,
      images: course.bannerCard ? [course.bannerCard] : undefined,
      type: 'article',
      url: `https://site.iadap.com.br/cursos/${course.slug}`,
      siteName: 'IADAP',
    },
    twitter: {
      card: 'summary_large_image',
      title: course.title,
      description,
      images: course.bannerCard ? [course.bannerCard] : undefined,
    },
    alternates: {
      canonical: `https://site.iadap.com.br/cursos/${course.slug}`,
    },
  }
}

// Helper to get feature icons
const FeatureIcon = ({ type, className }: { type: string, className?: string }) => {
  const icons: Record<string, any> = {
    // Especificações do Curso
    modality: Monitor,
    hours: Clock,
    certificate: Award,
    mec: GraduationCap,
    level: BarChart,
    lifetime: ShieldCheck,
    support: Users,
    updates: RefreshCw,
    material: FileText,
    mobile: Smartphone,
    exam: ClipboardCheck,
    tcc: BookMarked,
    // Ícones Comuns
    award: Award,
    trophy: Trophy,
    medal: Award,
    star: Star,
    book: BookOpen,
    notebook: FileText,
    pen: FileEdit,
    folder: Folder,
    video: Video,
    play: Play,
    headphones: Headphones,
    mic: Mic,
    users: Users,
    user: User,
    chat: MessageCircle,
    mentor: Users,
    monitor: Monitor,
    smartphone: Smartphone,
    globe: Globe,
    check: CheckCircle,
    shield: ShieldCheck,
    lock: Lock,
    question: HelpCircle,
    clock: Clock,
    calendar: Calendar,
    infinity: CircleDot,
    hourglass: Hourglass,
    refresh: RefreshCw,
    target: Target,
    rocket: Rocket,
    lightbulb: Lightbulb,
    brain: Brain,
    chart: TrendingUp,
    heart: Heart,
    flame: Flame,
    gift: Gift,
    money: DollarSign,
    download: Download,
    info: Info,
    warning: AlertTriangle,
    default: CheckCircle,
  }
  const IconComponent = icons[type] || icons.default
  return <IconComponent className={className} size={16} />
}

export default async function CoursePage({ params }: CoursePageProps) {
  const { slug } = await params
  const course = await getCourseBySlug(slug)

  if (!course) {
    notFound()
  }

  // Parse features from course data
  const courseFeatures = course.features as any || {}
  const highlights = courseFeatures.highlights || {}
  const includesList = courseFeatures.included || courseFeatures.includes || []
  const customTags = courseFeatures.customHeroTags || []

  // Build heroFeatures following tagsOrder from admin
  const tagsOrder = courseFeatures.tagsOrder || []
  const heroFeatures: { icon: string; label: string }[] = []

  // Predefined Specs Order (matching admin for consistency)
  const PREDEFINED_SPEC_IDS = [
    'modality', 'hours', 'level', 'examType', 'tcc', 'hasCertificate',
    'mecRecognition', 'lifetimeAccess', 'studentSupport', 'complementaryMaterial', 'updatesIncluded'
  ]

  // Predefined Specs Labels
  const levelLabels: Record<string, string> = { all: 'Todos os níveis', beginner: 'Iniciante', intermediate: 'Intermediário', advanced: 'Avançado' }
  const examLabels: Record<string, string> = { module: 'Prova por Módulo', final: 'Prova Final' }
  const tccLabels: Record<string, string> = { optional: 'TCC Opcional', mandatory: 'TCC Obrigatório' }

  // Map all possible tags (predefined)
  const predefinedTagsMap: Record<string, any> = {
    modality: {
      show: highlights.showModeInHero !== false,
      icon: 'modality',
      label: course.courseType === 'online' ? 'Online' : course.courseType === 'presencial' ? 'Presencial' : 'Híbrido'
    },
    hours: {
      show: highlights.hoursInHero !== false && course.workloadHours,
      icon: 'hours',
      label: `${course.workloadHours}h`
    },
    level: {
      show: highlights.showLevelInHero && highlights.level,
      icon: 'level',
      label: levelLabels[highlights.level] || highlights.level
    },
    examType: {
      show: highlights.showExamTypeInHero && highlights.examType && highlights.examType !== 'none',
      icon: 'exam',
      label: examLabels[highlights.examType] || highlights.examType
    },
    tcc: {
      show: highlights.showTccInHero && highlights.tcc && highlights.tcc !== 'none',
      icon: 'tcc',
      label: tccLabels[highlights.tcc] || highlights.tcc
    },
    hasCertificate: {
      show: highlights.certificateInHero === true || (highlights.hasCertificate && highlights.certificateInHero !== false),
      icon: 'certificate',
      label: 'Certificado'
    },
    mecRecognition: {
      show: highlights.mecInHero === true || highlights.mecRecognition,
      icon: 'mec',
      label: 'Rec. MEC'
    },
    lifetimeAccess: {
      show: highlights.lifetimeInHero !== false && highlights.lifetimeAccess !== false,
      icon: 'lifetime',
      label: 'Vitalício'
    },
    studentSupport: {
      show: highlights.supportInHero !== false && highlights.studentSupport !== false,
      icon: 'support',
      label: 'Suporte'
    },
    complementaryMaterial: {
      show: highlights.materialInHero === true || highlights.complementaryMaterial,
      icon: 'material',
      label: 'Material'
    },
    updatesIncluded: {
      show: highlights.updatesInHero === true || highlights.updatesIncluded,
      icon: 'updates',
      label: 'Atualizações'
    }
  }

  // Create custom tags map for easy lookup
  const customTagsMap: Record<string, any> = {}
  if (Array.isArray(customTags)) {
    customTags.forEach((tag: any) => {
      const id = tag.id || `custom-${tag.label}`
      customTagsMap[id] = tag
    })
  }

  // Final Order processing
  const displayedIds = new Set<string>()

  // 1. Process tags in explicit order
  tagsOrder.forEach((id: string) => {
    if (predefinedTagsMap[id]) {
      const tag = predefinedTagsMap[id]
      if (tag.show) heroFeatures.push({ icon: tag.icon, label: tag.label })
      displayedIds.add(id)
    } else if (customTagsMap[id]) {
      const tag = customTagsMap[id]
      if (tag.showInHero !== false) heroFeatures.push({ icon: tag.icon || 'default', label: tag.label })
      displayedIds.add(id)
    }
  })

  // 2. Add remaining predefined tags that might not be in order (fallback using fixed order)
  PREDEFINED_SPEC_IDS.forEach(id => {
    if (!displayedIds.has(id)) {
      const tag = predefinedTagsMap[id]
      if (tag && tag.show) heroFeatures.push({ icon: tag.icon, label: tag.label })
    }
  })

  // 3. Add remaining custom tags
  if (Array.isArray(customTags)) {
    customTags.forEach((tag: any) => {
      const id = tag.id || `custom-${tag.label}`
      if (!displayedIds.has(id) && tag.showInHero !== false && tag.label) {
        heroFeatures.push({ icon: tag.icon || 'default', label: tag.label })
      }
    })
  }

  // Fallback to legacy structure
  const priceInfo = course.priceInfo as any || {}

  // Structured data for SEO
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: course.title,
    description: course.sections.find((s: any) => s.type === 'sobre')?.content?.replace(/<[^>]*>/g, '') || course.title,
    provider: {
      '@type': 'Organization',
      name: 'IADAP',
      url: 'https://site.iadap.com.br',
    },
    courseMode: course.courseType === 'online' ? 'online' : course.courseType === 'presencial' ? 'onsite' : 'blended',
    timeRequired: `PT${course.workloadHours}H`,
    offers: {
      '@type': 'Offer',
      price: priceInfo?.price || 0,
      priceCurrency: 'BRL',
      availability: 'https://schema.org/InStock',
      url: `https://site.iadap.com.br/cursos/${course.slug}`,
    },
  }

  const priceInfoForSidebar = {
    originalPrice: Number(priceInfo?.originalPrice || 0),
    currentPrice: Number(priceInfo?.price || 0),
    currency: 'BRL',
    paymentUrl: priceInfo?.paymentUrl,
    couponCode: priceInfo?.couponCode,
    couponLink: priceInfo?.couponLink,
  }

  const priceInfoForMobile = {
    ...priceInfoForSidebar,
    price: Number(priceInfo?.price || 0),
    heroDescription: priceInfo?.heroDescription
  }

  // Get "about" section content
  const aboutSection = course.sections.find((s: any) => s.type === 'sobre' || s.title?.toLowerCase().includes('sobre'))
  const aprendizadoSection = course.sections.find((s: any) => s.type === 'aprendizado' || s.title?.toLowerCase().includes('aprender'))

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* HERO SECTION */}
      <div className="bg-wine-dark text-white py-12 md:py-16 lg:py-24 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-white/20 via-transparent to-transparent"></div>

        <div className="container mx-auto px-6 lg:px-12 grid lg:grid-cols-3 gap-12 relative z-10">
          {/* Left Content */}
          <div className="lg:col-span-2 space-y-6 lg:pr-12">
            {/* Breadcrumbs */}
            <div className="flex items-center gap-2 text-white/80 text-sm font-medium mb-4">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <span>/</span>
              <Link href="/#cursos" className="hover:text-white transition-colors">Cursos</Link>
              <span>/</span>
              <span className="text-gold">{course.title}</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight">
              {course.title}
            </h1>

            <p className="text-lg md:text-xl text-white/90 leading-relaxed max-w-2xl font-light">
              {priceInfo?.heroDescription || 'Desenvolva suas habilidades com nosso curso completo e certificado.'}
            </p>

            {/* Feature Badges */}
            <div className="flex flex-wrap gap-3 pt-4">
              {/* Dynamic Hero Tags (ordered and togglable by admin) */}
              {heroFeatures.map((tag: any, idx: number) => (
                <div key={idx} className="flex items-center gap-2 text-sm font-medium bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/10 text-white">
                  <FeatureIcon type={tag.icon || 'default'} className="text-white/80" />
                  <span>{tag.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column reserved for Sticky Card */}
          <div className="hidden lg:block"></div>
        </div>
      </div>

      {/* MAIN CONTENT AREA */}
      <div className="container mx-auto px-6 lg:px-12 py-12">
        <div className="grid lg:grid-cols-3 gap-12">

          {/* Left Column: Course Details */}
          <div className="lg:col-span-2 space-y-12">

            {/* About Section */}
            {aboutSection && (
              <div className="space-y-6">
                <h2 className="text-3xl font-bold text-gray-900">Sobre o Curso</h2>
                <div
                  className="text-lg text-gray-700 leading-relaxed font-light prose prose-lg max-w-none"
                  dangerouslySetInnerHTML={{ __html: aboutSection.content || '' }}
                />
              </div>
            )}

            {/* What you'll learn */}
            {aprendizadoSection && (
              <div className="border border-gray-100 bg-gray-50/50 rounded-2xl p-8">
                <h3 className="text-xl font-bold mb-6 text-gray-900 flex items-center gap-2">
                  <Star className="text-wine-dark fill-wine-dark" size={20} />
                  O que você vai aprender
                </h3>
                <div
                  className="prose prose-lg max-w-none text-gray-700"
                  dangerouslySetInnerHTML={{ __html: aprendizadoSection.content || '' }}
                />
              </div>
            )}

            {/* Course Sections Accordion */}
            <CourseContentSections sections={course.sections || []} />

          </div>

          {/* Right Column: Sticky Sidebar */}
          <div className="lg:col-span-1 relative">
            <div className="sticky top-24 z-30">
              <div className="lg:-mt-[480px]">
                <CourseSidebar
                  priceInfo={priceInfoForSidebar}
                  features={courseFeatures}
                  workloadHours={course.workloadHours || 0}
                  courseType={course.courseType || 'online'}
                  bannerCard={course.bannerCard}
                />
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Mobile Checkout Bar */}
      <MobileCheckoutBar
        priceInfo={priceInfoForMobile}
        features={courseFeatures}
        workloadHours={course.workloadHours || 0}
        courseType={course.courseType || 'online'}
        title={course.title}
      />
    </div>
  )
}

// ISR: Revalidate on every request (debug) - mudar para 3600 em produção
export const revalidate = 0