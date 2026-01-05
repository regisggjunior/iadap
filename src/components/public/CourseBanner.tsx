import { Badge } from '@/components/ui/Badge'
import Image from 'next/image'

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
    <section className="relative bg-wine-dark text-white py-8 lg:py-12 overflow-hidden">
      {/* Background Pattern Subtle */}
      <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(#C6A15B 1px, transparent 1px)', backgroundSize: '30px 30px' }} />

      {/* Decorative Gradients */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-wine-light/10 to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-gold/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">

          {/* Coluna Esquerda: Informações */}
          <div className="text-left space-y-6 py-4">
            <div className="flex items-center gap-4 flex-wrap">
              <Badge
                variant={courseTypeBadgeVariant[courseType] || 'default'}
                className="bg-gold/20 text-gold hover:bg-gold/30 border-gold/20 text-sm px-4 py-1.5 backdrop-blur-sm"
              >
                {courseTypeLabels[courseType] || courseType}
              </Badge>
              <span className="text-white/80 text-sm font-medium flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-gold"></span>
                {workloadHours} horas de conteúdo
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-white">
              {title}
            </h1>

            <p className="text-lg md:text-xl text-beige-light/90 font-light leading-relaxed max-w-xl">
              Desenvolva suas habilidades com nosso curso completo e certificado, ministrado por especialistas da área.
            </p>

            <div className="pt-4 flex flex-wrap gap-4">
              <div className="flex items-center gap-2 text-sm text-gold/80 bg-wine-darker/30 px-4 py-2 rounded-lg border border-gold/10">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Certificado Incluso
              </div>
              <div className="flex items-center gap-2 text-sm text-gold/80 bg-wine-darker/30 px-4 py-2 rounded-lg border border-gold/10">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Acesso Vitalício
              </div>
            </div>
          </div>

          {/* Coluna Direita: Imagem do Curso Full */}
          <div className="relative h-full min-h-[400px] w-full flex items-center justify-center">
            <div className="relative w-full h-full max-h-[500px] overflow-hidden rounded-xl">
              {bannerHeader ? (
                <Image
                  src={bannerHeader}
                  alt={title}
                  fill
                  className="object-cover object-center scale-100 transform hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-wine-light/20 text-white/20 min-h-[300px]">
                  <span className="text-lg font-medium">Sem imagem</span>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}