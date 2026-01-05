'use client'

import { useState } from 'react'
import {
  BookOpen,
  PlayCircle,
  FileText,
  Users,
  Award,
  Calendar,
  MapPin,
  Clock,
  ChevronDown,
} from 'lucide-react'

interface CourseModule {
  id: string
  title: string
  duration?: string
  type: 'video' | 'text' | 'quiz' | 'exercise'
  order: number
}

export interface CourseSection {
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
  objetivos: Award,
  justificativa: BookOpen,
  metodologia: Users,
  'publico-alvo': Users,
  programa: PlayCircle,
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

function SectionItem({ section, IconComponent }: { section: CourseSection, IconComponent: any }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="border-b border-gray-100 last:border-b-0">
      {/* Section Header */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-6 text-left group"
      >
        <div className="flex items-center gap-5">
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors ${isOpen ? 'bg-wine-dark text-white' : 'bg-wine-dark/5 text-wine-dark group-hover:bg-wine-dark/10'}`}>
            <IconComponent className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900 group-hover:text-wine-dark transition-colors">
              {section.title}
            </h2>
          </div>
        </div>
        <div className={`text-gray-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
          <ChevronDown className="w-6 h-6" />
        </div>
      </button>

      {/* Collapsible Content */}
      <div
        className={`transition-all duration-300 ease-in-out overflow-hidden ${isOpen ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'
          }`}
      >
        <div className="p-6 pt-0 border-t border-gray-50">
          {section.description && (
            <p className="text-gray-600 mt-4 text-lg font-light leading-relaxed">
              {section.description}
            </p>
          )}

          {/* Section Content HTML */}
          {section.content && (
            <div className="prose prose-lg max-w-none mt-6 text-gray-600 font-light">
              <div
                dangerouslySetInnerHTML={{ __html: section.content }}
              />
            </div>
          )}

          {/* Section Modules */}
          {section.modules && section.modules.length > 0 && (
            <div className="mt-8">
              <h3 className="text-sm font-bold text-wine-dark uppercase tracking-wider mb-4 flex items-center gap-2">
                <span className="w-8 h-px bg-wine-dark/20"></span>
                Conteúdo Programático
              </h3>

              <div className="grid gap-3">
                {section.modules
                  .sort((a, b) => a.order - b.order)
                  .map((module, index) => {
                    const ModuleIcon = moduleTypeIcons[module.type] || moduleTypeIcons.video

                    return (
                      <div
                        key={module.id}
                        className="flex items-center gap-4 bg-gray-50 p-4 rounded-xl border border-transparent hover:border-gold/30 hover:shadow-sm"
                      >
                        <span className="flex-shrink-0 w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center text-xs font-bold text-gray-400">
                          {index + 1}
                        </span>

                        <div className="flex-grow">
                          <h4 className="font-medium text-gray-700">
                            {module.title}
                          </h4>
                        </div>

                        <div className="flex items-center gap-3">
                          {module.duration && (
                            <div className="hidden sm:flex items-center gap-1.5 text-xs font-medium text-gray-400 bg-white px-2 py-1 rounded-md border border-gray-100">
                              <Clock className="w-3.5 h-3.5" />
                              {module.duration}
                            </div>
                          )}
                          <ModuleIcon className="w-5 h-5 text-gray-300" />
                        </div>
                      </div>
                    )
                  })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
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
    <section className="py-4">
      <div className="space-y-4">
        {visibleSections.map((section) => {
          const IconComponent = sectionIcons[section.type || 'default'] || sectionIcons.default
          return <SectionItem key={section.id} section={section} IconComponent={IconComponent} />
        })}
      </div>
    </section>
  )
}