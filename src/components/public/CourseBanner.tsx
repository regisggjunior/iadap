import { Badge } from '@/components/ui/Badge'

interface CourseBannerProps {
  title: string
  courseType: string
  workloadHours: number
  bannerHeader?: string | null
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

export default function CourseBanner({
  title,
  courseType,
  workloadHours,
  bannerHeader
}: CourseBannerProps) {
  return (
    <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white py-20 lg:py-28 overflow-hidden">
      {/* Background Image */}
      {bannerHeader && (
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30"
          style={{ backgroundImage: `url(${bannerHeader})` }}
        />
      )}
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40" />
      
      {/* Content */}
      <div className="relative container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge and Hours */}
          <div className="flex items-center justify-center gap-4 mb-6 flex-wrap">
            <Badge 
              variant={courseTypeBadgeVariant[courseType] || 'default'}
              className="text-sm px-3 py-1"
            >
              {courseTypeLabels[courseType] || courseType}
            </Badge>
            <span className="text-blue-100 text-sm font-medium">
              {workloadHours} horas de conteúdo
            </span>
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            {title}
          </h1>

          {/* Call to Action Hint */}
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Desenvolva suas habilidades com nosso curso completo e certificado
          </p>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-white/10 rounded-full blur-xl animate-pulse" />
      <div className="absolute bottom-20 right-10 w-32 h-32 bg-white/5 rounded-full blur-xl animate-pulse delay-1000" />
      <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-white/5 rounded-full blur-xl animate-pulse delay-500" />
    </section>
  )
}