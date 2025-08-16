import { 
  BookOpen, 
  PlayCircle, 
  FileText, 
  Users, 
  Award,
  Calendar,
  MapPin,
  Clock
} from 'lucide-react'

interface CourseModule {
  id: string
  title: string
  duration?: string
  type: 'video' | 'text' | 'quiz' | 'exercise'
  order: number
}

interface CourseSection {
  id: string
  title: string
  description?: string
  order: number
  visible?: boolean
  type?: string
  content?: string
  modules?: CourseModule[]
}

interface CourseSectionsProps {
  sections: CourseSection[]
}

const sectionIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  sobre: FileText,
  programa: BookOpen,
  metodologia: PlayCircle,
  professor: Users,
  certificacao: Award,
  cronograma: Calendar,
  local: MapPin,
  default: BookOpen
}

const moduleTypeIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  video: PlayCircle,
  text: FileText,
  quiz: Award,
  exercise: BookOpen
}

export default function CourseSections({ sections }: CourseSectionsProps) {
  if (!sections || sections.length === 0) {
    return null
  }

  // Filtrar apenas seções visíveis e ordenar
  const visibleSections = sections
    .filter(section => section.visible !== false)
    .sort((a, b) => a.order - b.order)

  if (visibleSections.length === 0) {
    return null
  }

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        {visibleSections.map((section) => {
          const IconComponent = sectionIcons[section.type || 'default'] || sectionIcons.default

          return (
            <div key={section.id} className="mb-16 last:mb-0">
              {/* Section Header */}
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <IconComponent className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                    {section.title}
                  </h2>
                  {section.description && (
                    <p className="text-gray-600 mt-1">
                      {section.description}
                    </p>
                  )}
                </div>
              </div>

              {/* Section Content */}
              {section.content && (
                <div className="prose prose-lg max-w-none mb-8">
                  <div 
                    className="text-gray-700 leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: section.content }}
                  />
                </div>
              )}

              {/* Section Modules */}
              {section.modules && section.modules.length > 0 && (
                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Conteúdo Programático
                  </h3>
                  <div className="space-y-3">
                    {section.modules
                      .sort((a, b) => a.order - b.order)
                      .map((module, index) => {
                        const ModuleIcon = moduleTypeIcons[module.type] || moduleTypeIcons.video

                        return (
                          <div 
                            key={module.id}
                            className="flex items-center gap-3 bg-white p-4 rounded-lg shadow-sm"
                          >
                            <div className="flex-shrink-0 w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center">
                              <ModuleIcon className="w-4 h-4 text-blue-600" />
                            </div>
                            <div className="flex-grow">
                              <h4 className="font-medium text-gray-900">
                                {index + 1}. {module.title}
                              </h4>
                            </div>
                            {module.duration && (
                              <div className="flex items-center gap-1 text-sm text-gray-500">
                                <Clock className="w-4 h-4" />
                                {module.duration}
                              </div>
                            )}
                          </div>
                        )
                      })}
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}