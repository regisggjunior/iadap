import { 
  CheckCircle, 
  Star, 
  Trophy, 
  BookOpen, 
  Users, 
  Clock, 
  Award, 
  Target,
  Lightbulb,
  Shield
} from 'lucide-react'

interface Feature {
  id: string
  title: string
  description?: string
  icon?: string
  highlight?: boolean
}

interface CourseFeaturesProps {
  features: Feature[]
}

// Mapping de ícones do Lucide React
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  check: CheckCircle,
  star: Star,
  trophy: Trophy,
  book: BookOpen,
  users: Users,
  clock: Clock,
  award: Award,
  target: Target,
  lightbulb: Lightbulb,
  shield: Shield,
  default: CheckCircle
}

export default function CourseFeatures({ features }: CourseFeaturesProps) {
  if (!features || features.length === 0) {
    return null
  }

  const highlightedFeatures = features.filter(f => f.highlight)
  const regularFeatures = features.filter(f => !f.highlight)

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Por que escolher este curso?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Conheça os diferenciais que fazem deste curso a melhor escolha para sua carreira
          </p>
        </div>

        {/* Featured Benefits */}
        {highlightedFeatures.length > 0 && (
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
              Principais Diferenciais
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {highlightedFeatures.map((feature) => {
                const IconComponent = iconMap[feature.icon || 'default'] || iconMap.default
                
                return (
                  <div 
                    key={feature.id}
                    className="bg-white rounded-xl p-6 shadow-lg border border-blue-100 hover:shadow-xl transition-shadow"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0">
                        <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                          <IconComponent className="w-6 h-6 text-blue-600" />
                        </div>
                      </div>
                      <div className="flex-grow">
                        <h4 className="text-lg font-semibold text-gray-900 mb-2">
                          {feature.title}
                        </h4>
                        {feature.description && (
                          <p className="text-gray-600 text-sm">
                            {feature.description}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* Regular Features */}
        {regularFeatures.length > 0 && (
          <div>
            {highlightedFeatures.length > 0 && (
              <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
                Mais Benefícios
              </h3>
            )}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {regularFeatures.map((feature) => {
                const IconComponent = iconMap[feature.icon || 'default'] || iconMap.default
                
                return (
                  <div 
                    key={feature.id}
                    className="flex items-start gap-3 bg-white p-4 rounded-lg shadow-sm border border-gray-100"
                  >
                    <div className="flex-shrink-0">
                      <IconComponent className="w-5 h-5 text-blue-600 mt-0.5" />
                    </div>
                    <div className="flex-grow">
                      <h4 className="font-medium text-gray-900 mb-1">
                        {feature.title}
                      </h4>
                      {feature.description && (
                        <p className="text-gray-600 text-sm">
                          {feature.description}
                        </p>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}