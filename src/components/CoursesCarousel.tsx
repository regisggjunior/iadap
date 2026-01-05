'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { CourseSkeleton, LoadingDots } from '@/components/ui/Skeleton'
import { Clock, Award, Shield, Building2, MessageCircle, ArrowRight, Monitor, Tag, Trophy, BookOpen, Video, Play, Headphones, Mic, User, Globe, Lock, HelpCircle, Calendar, CircleDot, Hourglass, Target, Rocket, Lightbulb, Brain, TrendingUp, Heart, Flame, Gift, DollarSign, Download, Info, AlertTriangle, FileEdit, Folder, Scroll, GraduationCap, BarChart, CheckCircle, Star, FileText, Smartphone, RefreshCw, Users, ChevronLeft, ChevronRight } from 'lucide-react'

type CourseData = {
  id: string
  slug: string
  title: string
  courseType: string
  workloadHours: number
  bannerCard: string | null
  priceInfo: unknown
  features: unknown[]
}

interface CoursesCarouselProps {
  courses: CourseData[]
}

function ModernCourseCard({ course, index = 0 }: { course: CourseData; index?: number }) {
  // Parse price info se disponível
  const priceInfo = course.priceInfo as any
  const displayPrice = priceInfo?.price || 0

  // Parse features/highlights
  const features = course.features as any
  const highlights = features?.highlights || features || {}

  // Mapear tipo do curso para português e cores
  const courseTypeConfig = {
    'online': { label: 'Online', variant: 'default' as const, icon: BookOpen },
    'presencial': { label: 'Presencial', variant: 'success' as const, icon: Users },
    'hibrido': { label: 'Híbrido', variant: 'secondary' as const, icon: TrendingUp },
    'pos-graduacao': { label: 'Pós-Graduação', variant: 'destructive' as const, icon: Award }
  }

  const typeConfig = courseTypeConfig[course.courseType as keyof typeof courseTypeConfig] ||
    { label: course.courseType, variant: 'outline' as const, icon: BookOpen }

  // Tag Order logic (synchronized with CourseCard and Admin)
  const PREDEFINED_SPEC_IDS = [
    'modality', 'hours', 'level', 'examType', 'tcc', 'hasCertificate',
    'mecRecognition', 'lifetimeAccess', 'studentSupport', 'complementaryMaterial', 'updatesIncluded'
  ]

  const tagsOrder = features?.tagsOrder || []
  const customTags = features?.customHeroTags || []
  const cardTags: { icon: React.ReactNode; label: string }[] = []

  const predefinedMap: Record<string, { icon: React.ReactNode, label: string, show: boolean }> = {
    modality: {
      icon: <Monitor className="w-3 h-3" />,
      label: highlights.mode === 'online' ? 'Online' : highlights.mode === 'presencial' ? 'Presencial' : 'Híbrido',
      show: highlights.showModeInCard !== false
    },
    hours: {
      icon: <Clock className="w-3 h-3" />,
      label: `${course.workloadHours}h`,
      show: highlights.hoursInCard !== false && !!course.workloadHours
    },
    hasCertificate: {
      icon: <Award className="w-3 h-3" />,
      label: 'Certificado',
      show: highlights.certificateInCard !== false && highlights.hasCertificate !== false
    },
    lifetimeAccess: {
      icon: <Shield className="w-3 h-3" />,
      label: 'Vitalício',
      show: highlights.lifetimeInCard === true && highlights.lifetimeAccess !== false
    },
    mecRecognition: {
      icon: <Building2 className="w-3 h-3" />,
      label: 'Rec. MEC',
      show: highlights.mecInCard === true && highlights.mecRecognition === true
    },
    studentSupport: {
      icon: <MessageCircle className="w-3 h-3" />,
      label: 'Suporte',
      show: highlights.supportInCard === true && highlights.studentSupport !== false
    },
    level: {
      icon: <BarChart className="w-3 h-3" />,
      label: highlights.level === 'beginner' ? 'Iniciante' : highlights.level === 'intermediate' ? 'Intermediário' : highlights.level === 'advanced' ? 'Avançado' : highlights.level,
      show: highlights.showLevelInCard === true && highlights.level && highlights.level !== 'all'
    },
    examType: {
      icon: <FileText className="w-3 h-3" />,
      label: highlights.examType === 'module' ? 'Prova por Módulo' : highlights.examType === 'final' ? 'Prova Final' : highlights.examType,
      show: highlights.showExamTypeInCard === true && highlights.examType && highlights.examType !== 'none'
    },
    tcc: {
      icon: <GraduationCap className="w-3 h-3" />,
      label: highlights.tcc === 'optional' ? 'TCC Opcional' : highlights.tcc === 'mandatory' ? 'TCC Obrigatório' : highlights.tcc,
      show: highlights.showTccInCard === true && highlights.tcc && highlights.tcc !== 'none'
    },
    complementaryMaterial: { icon: <BookOpen className="w-3 h-3" />, label: 'Material', show: highlights.materialInCard === true },
    updatesIncluded: { icon: <RefreshCw className="w-3 h-3" />, label: 'Atualizações', show: highlights.updatesInCard === true },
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

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(price)
  }

  return (
    <Card
      className="group h-full flex flex-col hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden border-0 shadow-lg bg-gradient-to-br from-white to-gray-50/50"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      {/* Imagem do curso - Tamanho ideal: 800x600px */}
      <div className="relative h-56 shrink-0 overflow-hidden bg-gradient-to-br from-wine-dark to-wine-dark/80">
        {course.bannerCard ? (
          <Image
            src={course.bannerCard}
            alt={course.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className="h-full flex items-center justify-center text-white">
            <div className="text-center group-hover:scale-110 transition-transform duration-300">
              <typeConfig.icon className="w-12 h-12 mx-auto mb-2 opacity-90" />
              <div className="text-lg font-bold">IADAP</div>
              <div className="text-xs opacity-70">Curso Jurídico</div>
            </div>
          </div>
        )}

        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />

        {/* Badge do tipo */}
        <div className="absolute top-3 left-3">
          <Badge variant={typeConfig.variant} className="backdrop-blur-sm bg-white/90 text-gray-900 font-medium">
            <typeConfig.icon className="w-3 h-3 mr-1" />
            {typeConfig.label}
          </Badge>
        </div>
      </div>

      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-bold text-wine-dark group-hover:text-gold transition-colors line-clamp-2">
          {course.title}
        </CardTitle>
      </CardHeader>

      <CardContent className="pt-0 pb-3 flex-grow">
        {/* Tags dinâmicas */}
        {displayTags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {displayTags.map((tag: { icon: React.ReactNode; label: string }, idx: number) => (
              <span
                key={idx}
                className="inline-flex items-center gap-1 text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full"
              >
                {tag.icon}
                {tag.label}
              </span>
            ))}
          </div>
        )}

        {/* Preço */}
        <div className="flex items-end justify-between">
          <div>
            <div className="text-2xl font-bold text-wine-dark group-hover:text-gold transition-colors">
              {displayPrice === 0 ? 'Consulte' : formatPrice(displayPrice)}
            </div>
            {displayPrice !== 0 && (
              <div className="text-xs text-gray-500">ou 12x de {formatPrice(displayPrice / 12)}</div>
            )}
          </div>
        </div>
      </CardContent>

      <CardFooter className="pt-0">
        <Link href={`/cursos/${course.slug}`} className="w-full">
          <Button className="w-full bg-wine-dark hover:bg-gold text-white transition-all duration-300 group/btn">
            <span>Saiba mais</span>
            <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover/btn:translate-x-1" />
          </Button>
        </Link>
      </CardFooter>

      {/* Hover effect border */}
      <div className="absolute inset-0 rounded-lg border-2 border-transparent group-hover:border-gold/20 transition-colors duration-300 pointer-events-none" />
    </Card>
  )
}

export default function CoursesCarousel({ courses }: CoursesCarouselProps) {
  const [currentSlide, setCurrentSlide] = useState(0)

  // Limitar a 8 cursos para não sobrecarregar a página
  const displayCourses = courses.slice(0, 8)

  // Cursos por página responsívo: 1 mobile, 2 tablet, 3 desktop
  const getCoursesPerPage = () => {
    if (typeof window !== 'undefined') {
      if (window.innerWidth < 768) return 1 // mobile
      if (window.innerWidth < 1024) return 2 // tablet
      return 3 // desktop
    }
    return 3 // fallback server-side
  }

  const [coursesPerPage, setCoursesPerPage] = useState(3)
  const totalSlides = Math.ceil(displayCourses.length / coursesPerPage)

  // Atualizar coursesPerPage quando a tela redimensionar
  useEffect(() => {
    const updateCoursesPerPage = () => {
      setCoursesPerPage(getCoursesPerPage())
      setCurrentSlide(0) // Reset para primeiro slide
    }

    updateCoursesPerPage() // Executar uma vez no mount
    window.addEventListener('resize', updateCoursesPerPage)

    return () => window.removeEventListener('resize', updateCoursesPerPage)
  }, [])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides)
  }

  // Se não há cursos, mostra uma mensagem
  if (displayCourses.length === 0) {
    return (
      <section className="py-8 bg-beige-light">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-wine-dark mb-4">Nossos Cursos</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Em breve novos cursos serão disponibilizados. Aguarde!
            </p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="cursos" className="py-8 bg-beige-light">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{
            color: '#690f2d',
            position: 'relative',
            zIndex: 10,
            display: 'block'
          }}>
            Nossos Cursos
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto animate-slide-up" style={{ animationDelay: '0.2s' }}>
            Cursos desenvolvidos para capacitação especializada dos profissionais
            da área jurídica, com metodologia prática e conteúdo atualizado
          </p>
        </div>

        {displayCourses.length > 0 ? (
          <>
            {/* Carrossel de cursos */}
            <div className="relative mb-12">
              {/* Navegação */}
              {totalSlides > 1 && (
                <>
                  <button
                    onClick={prevSlide}
                    className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 w-12 h-12 bg-white shadow-lg rounded-full flex items-center justify-center text-wine-dark hover:bg-wine-dark hover:text-white transition-all duration-300 group"
                    aria-label="Curso anterior"
                  >
                    <ChevronLeft className="w-6 h-6 transform group-hover:-translate-x-1 transition-transform duration-300" />
                  </button>

                  <button
                    onClick={nextSlide}
                    className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 w-12 h-12 bg-white shadow-lg rounded-full flex items-center justify-center text-wine-dark hover:bg-wine-dark hover:text-white transition-all duration-300 group"
                    aria-label="Próximo curso"
                  >
                    <ChevronRight className="w-6 h-6 transform group-hover:translate-x-1 transition-transform duration-300" />
                  </button>
                </>
              )}

              {/* Carrossel responsívo */}
              <div className="overflow-hidden">
                <div
                  className="flex transition-transform duration-500 ease-out"
                  style={{
                    transform: `translateX(-${currentSlide * 100}%)`,
                  }}
                >
                  {/* Agrupar cursos em "páginas" (slides) */}
                  {Array.from({ length: totalSlides }).map((_, slideIndex) => (
                    <div
                      key={slideIndex}
                      className="flex flex-shrink-0 w-full"
                    >
                      {displayCourses
                        .slice(slideIndex * coursesPerPage, (slideIndex + 1) * coursesPerPage)
                        .map((course, index) => (
                          <div
                            key={course.id}
                            className="px-3"
                            style={{ width: `${100 / coursesPerPage}%` }}
                          >
                            <ModernCourseCard course={course} index={index} />
                          </div>
                        ))}
                    </div>
                  ))}
                </div>
              </div>

              {/* Indicadores do carrossel */}
              {totalSlides > 1 && (
                <div className="flex justify-center space-x-2 mt-8">
                  {[...Array(totalSlides)].map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentSlide(index)}
                      className={`w-3 h-3 rounded-full transition-all duration-300 ${currentSlide === index
                        ? 'bg-gold scale-125'
                        : 'bg-gray-300 hover:bg-gray-400'
                        }`}
                      aria-label={`Ir para slide ${index + 1}`}
                    />
                  ))}
                </div>
              )}
            </div>

          </>
        ) : (
          /* Estado vazio com animação */
          <div className="text-center py-16 animate-fade-scale">
            <div className="max-w-md mx-auto">
              <div className="w-24 h-24 bg-gradient-to-br from-gray-200 to-gray-300 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
                <Users className="w-12 h-12 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Novos cursos em breve
              </h3>
              <p className="text-gray-600 mb-6">
                Estamos preparando conteúdos incríveis para você.
                Cadastre-se para ser notificado quando lançarmos!
              </p>
              <Button className="modern-btn bg-wine-dark hover:bg-gold text-white">
                Quero ser notificado
              </Button>
            </div>
          </div>
        )}

      </div>
    </section>
  )
}