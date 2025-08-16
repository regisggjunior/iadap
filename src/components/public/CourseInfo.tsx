import { Badge } from '@/components/ui/Badge'
import { 
  Clock, 
  Calendar, 
  MapPin, 
  Users, 
  Award,
  BookOpen,
  Globe,
  Monitor
} from 'lucide-react'

interface CourseInfoProps {
  courseType: string
  workloadHours: number
  createdAt: Date
  updatedAt: Date
}

const courseTypeLabels: Record<string, string> = {
  online: 'Online',
  presencial: 'Presencial', 
  hibrido: 'Híbrido'
}

const courseTypeIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  online: Globe,
  presencial: MapPin,
  hibrido: Monitor
}

const courseTypeBadgeVariant: Record<string, 'online' | 'presencial' | 'hibrido' | 'default'> = {
  online: 'online' as const,
  presencial: 'presencial' as const,
  hibrido: 'hibrido' as const
}

export default function CourseInfo({
  courseType,
  workloadHours,
  createdAt,
  updatedAt
}: CourseInfoProps) {
  const IconComponent = courseTypeIcons[courseType] || courseTypeIcons.online

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('pt-BR', {
      year: 'numeric',
      month: 'long'
    }).format(date)
  }

  const isRecentlyUpdated = () => {
    const diffInDays = Math.floor((Date.now() - updatedAt.getTime()) / (1000 * 60 * 60 * 24))
    return diffInDays <= 30
  }

  return (
    <section className="py-12 bg-white border-b border-gray-100">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Quick Info Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
            {/* Course Type */}
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <IconComponent className="w-8 h-8 text-blue-600" />
              </div>
              <div className="space-y-1">
                <Badge 
                  variant={courseTypeBadgeVariant[courseType] || 'default'}
                  className="text-xs"
                >
                  {courseTypeLabels[courseType] || courseType}
                </Badge>
                <p className="text-sm text-gray-600">Modalidade</p>
              </div>
            </div>

            {/* Workload */}
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Clock className="w-8 h-8 text-green-600" />
              </div>
              <div className="space-y-1">
                <p className="font-bold text-lg text-gray-900">{workloadHours}h</p>
                <p className="text-sm text-gray-600">Carga Horária</p>
              </div>
            </div>

            {/* Certificate */}
            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Award className="w-8 h-8 text-yellow-600" />
              </div>
              <div className="space-y-1">
                <p className="font-bold text-lg text-gray-900">✓</p>
                <p className="text-sm text-gray-600">Certificado</p>
              </div>
            </div>

            {/* Level */}
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <BookOpen className="w-8 h-8 text-purple-600" />
              </div>
              <div className="space-y-1">
                <p className="font-bold text-lg text-gray-900">Todos</p>
                <p className="text-sm text-gray-600">Níveis</p>
              </div>
            </div>
          </div>

          {/* Additional Info */}
          <div className="bg-gray-50 rounded-xl p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Course Details */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-4">
                  Informações do Curso
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center gap-3">
                    <Calendar className="w-4 h-4 text-gray-500 flex-shrink-0" />
                    <span className="text-gray-600">
                      Disponível desde {formatDate(createdAt)}
                    </span>
                  </div>
                  
                  {isRecentlyUpdated() && (
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full flex-shrink-0"></div>
                      <span className="text-gray-600">
                        Atualizado em {formatDate(updatedAt)}
                      </span>
                      <Badge variant="secondary" className="bg-green-100 text-green-800 text-xs">
                        Novo
                      </Badge>
                    </div>
                  )}

                  <div className="flex items-center gap-3">
                    <Users className="w-4 h-4 text-gray-500 flex-shrink-0" />
                    <span className="text-gray-600">
                      Instrutores especializados
                    </span>
                  </div>
                </div>
              </div>

              {/* What You'll Get */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-4">
                  O que você receberá
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                    <span className="text-gray-700">Acesso vitalício ao conteúdo</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                    <span className="text-gray-700">Certificado de conclusão</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                    <span className="text-gray-700">Material complementar</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                    <span className="text-gray-700">Suporte especializado</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}