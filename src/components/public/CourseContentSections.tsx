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
    Layout,
    HelpCircle,
    ChevronDown,
    GraduationCap,
    Star,
    Trophy,
    Target,
    Rocket,
    Lightbulb,
    MessageCircle,
    Heart,
    Flame,
    Gift,
    DollarSign,
    Globe,
    Lock,
    Brain,
    TrendingUp,
    Headphones,
    Mic,
    Folder,
    Video,
    Download,
    RefreshCw,
    Info,
    AlertTriangle,
    Clock,
    Smartphone,
    Monitor,
    CheckCircle,
    ShieldCheck,
    Scroll,
} from 'lucide-react'

interface CourseSection {
    id: string
    title: string
    description?: string
    order: number
    visible?: boolean
    type?: string
    icon?: string
    content?: string
    defaultExpanded?: boolean
}

interface CourseContentSectionsProps {
    sections: CourseSection[]
}

const sectionIcons: Record<string, React.ComponentType<{ className?: string; size?: number }>> = {
    // Seções padrão
    sobre: FileText,
    objetivos: Award,
    justificativa: HelpCircle,
    metodologia: Layout,
    'publico-alvo': Users,
    programa: BookOpen,
    conteudo: PlayCircle,
    professor: GraduationCap,
    certificacao: Award,
    cronograma: Calendar,
    local: MapPin,
    // Ícones personalizados
    star: Star,
    award: Award,
    trophy: Trophy,
    medal: Award,
    certificate: Scroll,
    file: FileText,
    book: BookOpen,
    notebook: FileText,
    pen: FileText,
    folder: Folder,
    video: Video,
    play: PlayCircle,
    headphones: Headphones,
    mic: Mic,
    users: Users,
    user: Users,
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
    infinity: RefreshCw,
    hourglass: Clock,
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
    refresh: RefreshCw,
    info: Info,
    warning: AlertTriangle,
    // Default
    default: BookOpen
}

const sectionColors: Record<string, { bg: string; text: string; hover: string }> = {
    sobre: { bg: 'bg-wine-dark/10', text: 'text-wine-dark', hover: 'group-hover:bg-wine-dark group-hover:text-white' },
    objetivos: { bg: 'bg-amber-50', text: 'text-amber-600', hover: 'group-hover:bg-amber-600 group-hover:text-white' },
    justificativa: { bg: 'bg-purple-50', text: 'text-purple-600', hover: 'group-hover:bg-purple-600 group-hover:text-white' },
    metodologia: { bg: 'bg-blue-50', text: 'text-blue-600', hover: 'group-hover:bg-blue-600 group-hover:text-white' },
    programa: { bg: 'bg-green-50', text: 'text-green-600', hover: 'group-hover:bg-green-600 group-hover:text-white' },
    conteudo: { bg: 'bg-indigo-50', text: 'text-indigo-600', hover: 'group-hover:bg-indigo-600 group-hover:text-white' },
    professor: { bg: 'bg-rose-50', text: 'text-rose-600', hover: 'group-hover:bg-rose-600 group-hover:text-white' },
    certificacao: { bg: 'bg-teal-50', text: 'text-teal-600', hover: 'group-hover:bg-teal-600 group-hover:text-white' },
    custom: { bg: 'bg-violet-50', text: 'text-violet-600', hover: 'group-hover:bg-violet-600 group-hover:text-white' },
    default: { bg: 'bg-gray-100', text: 'text-gray-600', hover: 'group-hover:bg-gray-600 group-hover:text-white' },
}

function AccordionSection({ section, defaultOpen = false }: { section: CourseSection; defaultOpen?: boolean }) {
    const [isOpen, setIsOpen] = useState(defaultOpen)

    const sectionType = section.type || 'default'
    // Para seções custom, usa o ícone personalizado se existir
    const iconKey = section.icon || sectionType
    const IconComponent = sectionIcons[iconKey] || sectionIcons[sectionType] || sectionIcons.default
    const colors = sectionColors[sectionType] || sectionColors.default

    // Skip sections already shown separately (Sobre, Aprendizado)
    if (sectionType === 'sobre' || sectionType === 'aprendizado') {
        return null
    }

    // Skip invisible sections
    if (section.visible === false) {
        return null
    }

    return (
        <div className="border border-gray-200 rounded-xl bg-white shadow-sm overflow-hidden transition-all data-[state=open]:border-wine-dark/20">
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="w-full px-4 py-4 hover:bg-gray-50 transition-colors group flex items-center justify-between"
            >
                <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg transition-colors ${colors.bg} ${colors.text} ${colors.hover}`}>
                        <IconComponent size={20} />
                    </div>
                    <div className="text-left">
                        <span className="font-bold text-gray-900 text-lg block">{section.title}</span>
                        {section.description && (
                            <span className="text-sm text-gray-500 font-normal">{section.description}</span>
                        )}
                    </div>
                </div>
                <ChevronDown
                    className={`text-gray-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                    size={20}
                />
            </button>

            {/* Content */}
            <div
                className={`transition-all duration-300 ease-in-out overflow-hidden ${isOpen ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'
                    }`}
            >
                <div className="pt-2 pb-6 px-6 pl-16">
                    {section.content && (
                        <div
                            className="prose prose-lg max-w-none text-gray-600 leading-relaxed"
                            dangerouslySetInnerHTML={{ __html: section.content }}
                        />
                    )}
                </div>
            </div>
        </div>
    )
}

export default function CourseContentSections({ sections }: CourseContentSectionsProps) {
    // Sort sections by order
    const sortedSections = [...sections].sort((a, b) => (a.order || 0) - (b.order || 0))

    // Filter out Sobre and Aprendizado (shown separately with special styling)
    const accordionSections = sortedSections.filter(
        s => s.type !== 'sobre' && s.type !== 'aprendizado' && s.visible !== false
    )

    if (accordionSections.length === 0) {
        return null
    }

    return (
        <div className="space-y-3">
            <div className="space-y-3">
                {accordionSections.map((section, idx) => (
                    <AccordionSection
                        key={section.id || idx}
                        section={section}
                        defaultOpen={section.defaultExpanded === true}
                    />
                ))}
            </div>
        </div>
    )
}
