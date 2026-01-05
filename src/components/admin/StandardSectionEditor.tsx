import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { Label } from '@/components/ui/Label'
import {
    BookOpen,
    Target,
    Users,
    Award,
    Calendar,
    MapPin,
    Plus,
    Trash2,
    ChevronDown,
    ChevronUp,
    FileText,
    Star
} from 'lucide-react'

// Definição dos tipos de seção padrão
const STANDARD_SECTIONS_CONFIG = [
    { id: 'sobre', type: 'sobre', label: 'Sobre o Curso', icon: FileText, placeholder: 'Descrição detalhada do curso...' },
    { id: 'justificativa', type: 'justificativa', label: 'Justificativa', icon: BookOpen, placeholder: 'Por que este curso é importante?' },
    { id: 'objetivos', type: 'objetivos', label: 'Objetivos do Curso', icon: Target, placeholder: 'Liste os objetivos principais...' },
    { id: 'aprendizado', type: 'aprendizado', label: 'O que você vai aprender', icon: Star, placeholder: 'Liste os principais aprendizados (use checkmarks)...' },
    { id: 'metodologia', type: 'metodologia', label: 'Metodologia', icon: Users, placeholder: 'Como as aulas serão ministradas?' },
    { id: 'conteudo', type: 'conteudo', label: 'Conteúdo Programático', icon: FileText, placeholder: 'Liste os módulos e assuntos abordados...' },
    { id: 'docentes', type: 'docentes', label: 'Corpo Docente', icon: Users, placeholder: 'Quem são os professores?' },
    { id: 'certificacao', type: 'certificacao', label: 'Certificação', icon: Award, placeholder: 'Detalhes sobre o certificado...' },
    { id: 'publico-alvo', type: 'publico-alvo', label: 'Público Alvo', icon: Users, placeholder: 'Para quem é este curso?' },
    { id: 'cronograma', type: 'cronograma', label: 'Cronograma', icon: Calendar, placeholder: 'Datas e horários importantes...' },
]

interface Section {
    id: string
    title: string
    type?: string
    icon?: string
    content?: string
    modules?: any[]
    order: number
    defaultExpanded?: boolean
}

interface StandardSectionEditorProps {
    sections: Section[]
    onChange: (sections: Section[]) => void
}

export default function StandardSectionEditor({ sections, onChange }: StandardSectionEditorProps) {
    const [expandedSection, setExpandedSection] = useState<string | null>(null)

    // Filtra apenas seções padrão ou customizadas (exclui a 'sobre' que é tratada separadamente)
    // Mas espera, 'sobre' é tratada separadamente no form principal. Aqui tratamos todo o resto.

    const handleToggleSection = (type: string, defaultConfig: any) => {
        const exists = sections.find(s => s.type === type)

        if (exists) {
            // Remove
            onChange(sections.filter(s => s.type !== type))
        } else {
            // Adiciona
            const newSection: Section = {
                id: crypto.randomUUID(),
                title: defaultConfig.label,
                type: type,
                content: '',
                order: sections.length + 2 // +2 pois 1 é o Sobre
            }
            onChange([...sections, newSection])
            setExpandedSection(newSection.id)
        }
    }

    const handleUpdateSection = (id: string, updates: Partial<Section>) => {
        onChange(sections.map(s => s.id === id ? { ...s, ...updates } : s))
    }

    const handleAddCustomSection = () => {
        const id = crypto.randomUUID()
        const newSection: Section = {
            id,
            title: 'Nova Seção',
            type: 'custom',
            content: '',
            order: sections.length + 2
        }
        onChange([...sections, newSection])
        setExpandedSection(id)
    }

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {STANDARD_SECTIONS_CONFIG.map((config) => {
                    const section = sections.find(s => s.type === config.type)
                    const isActive = !!section
                    const Icon = config.icon

                    return (
                        <div
                            key={config.type}
                            className={`
                border rounded-xl p-4 transition-all duration-200
                ${isActive ? 'bg-white border-wine-dark/30 shadow-md shadow-wine-dark/5' : 'bg-gray-50 border-gray-200 hover:border-gray-300'}
              `}
                        >
                            <div className="flex items-center justify-between mb-3">
                                <div className="flex items-center gap-3">
                                    <div className={`
                    p-2 rounded-lg
                    ${isActive ? 'bg-wine-dark text-white' : 'bg-gray-200 text-gray-500'}
                  `}>
                                        <Icon className="w-5 h-5" />
                                    </div>
                                    <span className={`font-medium ${isActive ? 'text-gray-900' : 'text-gray-500'}`}>
                                        {config.label}
                                    </span>
                                </div>

                                <label className="relative inline-flex items-center cursor-pointer">
                                    <input
                                        type="checkbox"
                                        className="sr-only peer"
                                        checked={isActive}
                                        onChange={() => handleToggleSection(config.type, config)}
                                    />
                                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-wine-light/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
                                </label>
                            </div>

                            {isActive && section && (
                                <div className="mt-4 pt-4 border-t border-gray-100 animate-in fade-in slide-in-from-top-2">
                                    <div className="space-y-3">
                                        <div>
                                            <Label className="text-xs text-gray-500 mb-1">Conteúdo da Seção</Label>
                                            <textarea
                                                value={section.content || ''}
                                                onChange={(e) => handleUpdateSection(section.id, { content: e.target.value })}
                                                placeholder={config.placeholder}
                                                className="w-full text-sm p-3 rounded-lg border border-gray-200 focus:border-wine-dark focus:ring-1 focus:ring-wine-dark min-h-[100px] resize-y"
                                            />
                                        </div>

                                        {/* Opção de iniciar expandida - só para seções que vão no accordion */}
                                        {config.type !== 'sobre' && config.type !== 'aprendizado' && (
                                            <label className="flex items-center gap-2 cursor-pointer text-sm text-gray-600 hover:text-gray-900 transition-colors">
                                                <input
                                                    type="checkbox"
                                                    checked={section.defaultExpanded === true}
                                                    onChange={(e) => handleUpdateSection(section.id, { defaultExpanded: e.target.checked })}
                                                    className="rounded text-wine-dark focus:ring-wine-dark w-4 h-4"
                                                />
                                                📂 Iniciar expandida no site
                                            </label>
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>
                    )
                })}
            </div>

            {/* Lista de Seções Ativas para Ordenação com Drag & Drop */}
            {sections.length > 0 && (
                <div className="bg-gray-50 rounded-xl p-6 border border-gray-200 mt-8">
                    <h4 className="text-sm font-bold text-gray-700 uppercase tracking-wider mb-4">
                        Ordem de Exibição <span className="font-normal text-gray-400">(arraste para reordenar)</span>
                    </h4>
                    <div className="space-y-2">
                        {sections.sort((a, b) => a.order - b.order).map((section, idx) => (
                            <div
                                key={section.id}
                                draggable
                                onDragStart={(e) => {
                                    e.dataTransfer.setData('text/plain', idx.toString())
                                    e.currentTarget.classList.add('opacity-50', 'scale-95')
                                }}
                                onDragEnd={(e) => {
                                    e.currentTarget.classList.remove('opacity-50', 'scale-95')
                                }}
                                onDragOver={(e) => {
                                    e.preventDefault()
                                    e.currentTarget.classList.add('border-wine-dark', 'bg-wine-dark/5')
                                }}
                                onDragLeave={(e) => {
                                    e.currentTarget.classList.remove('border-wine-dark', 'bg-wine-dark/5')
                                }}
                                onDrop={(e) => {
                                    e.preventDefault()
                                    e.currentTarget.classList.remove('border-wine-dark', 'bg-wine-dark/5')
                                    const fromIdx = parseInt(e.dataTransfer.getData('text/plain'))
                                    const toIdx = idx
                                    if (fromIdx !== toIdx) {
                                        const sortedSections = [...sections].sort((a, b) => a.order - b.order)
                                        const movedSection = sortedSections[fromIdx]
                                        sortedSections.splice(fromIdx, 1)
                                        sortedSections.splice(toIdx, 0, movedSection)
                                        // Recalculate orders
                                        const reorderedSections = sortedSections.map((s, i) => ({ ...s, order: i + 1 }))
                                        onChange(reorderedSections)
                                    }
                                }}
                                className="flex items-center gap-3 bg-white p-3 rounded-lg border-2 border-gray-200 shadow-sm cursor-grab active:cursor-grabbing transition-all hover:shadow-md hover:border-gray-300"
                            >
                                <div className="flex items-center gap-1 text-gray-400">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                        <circle cx="9" cy="6" r="2" />
                                        <circle cx="15" cy="6" r="2" />
                                        <circle cx="9" cy="12" r="2" />
                                        <circle cx="15" cy="12" r="2" />
                                        <circle cx="9" cy="18" r="2" />
                                        <circle cx="15" cy="18" r="2" />
                                    </svg>
                                </div>
                                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-wine-dark/10 text-xs font-bold text-wine-dark">
                                    {idx + 1}
                                </span>
                                <span className="font-medium text-gray-700 flex-grow">{section.title}</span>
                                <span className="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded">
                                    {section.type || 'custom'}
                                </span>
                            </div>
                        ))}
                    </div>
                    <p className="text-xs text-gray-400 mt-3 text-center">
                        💡 Clique e arraste para mudar a ordem das seções no site
                    </p>
                </div>
            )}

            {/* Seções Customizadas */}
            <div className="pt-6 border-t border-gray-200">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-900">Seções Personalizadas</h3>
                    <Button type="button" onClick={handleAddCustomSection} variant="outline" className="text-wine-dark border-wine-dark hover:bg-wine-dark/5">
                        <Plus className="w-4 h-4 mr-2" />
                        Adicionar Seção
                    </Button>
                </div>

                <div className="space-y-4">
                    {sections.filter(s => s.type === 'custom').map(section => (
                        <div key={section.id} className="border border-gray-200 rounded-xl p-4 bg-white relative group">
                            <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                className="absolute top-2 right-2 text-red-500 hover:text-red-700 hover:bg-red-50"
                                onClick={() => onChange(sections.filter(s => s.id !== section.id))}
                            >
                                <Trash2 className="w-4 h-4" />
                            </Button>

                            <div className="space-y-4 pr-10">
                                <div className="flex gap-3">
                                    {/* Seletor de ícone */}
                                    <div className="shrink-0">
                                        <Label>Ícone</Label>
                                        <select
                                            className="w-14 mt-1 p-2 border rounded-md text-center text-lg cursor-pointer"
                                            value={section.icon || 'file'}
                                            onChange={(e) => handleUpdateSection(section.id, { icon: e.target.value })}
                                            title="Escolher ícone"
                                        >
                                            {/* Educação & Certificados */}
                                            <option value="award">🎓</option>
                                            <option value="trophy">🏆</option>
                                            <option value="medal">🏅</option>
                                            <option value="star">⭐</option>
                                            <option value="certificate">📜</option>
                                            {/* Livros & Material */}
                                            <option value="file">📚</option>
                                            <option value="book">📖</option>
                                            <option value="notebook">📓</option>
                                            <option value="pen">✏️</option>
                                            <option value="folder">📁</option>
                                            {/* Vídeo & Mídia */}
                                            <option value="video">🎥</option>
                                            <option value="play">▶️</option>
                                            <option value="headphones">🎧</option>
                                            <option value="mic">🎤</option>
                                            {/* Pessoas & Suporte */}
                                            <option value="users">👥</option>
                                            <option value="user">👤</option>
                                            <option value="chat">💬</option>
                                            <option value="mentor">🧑‍🏫</option>
                                            {/* Dispositivos */}
                                            <option value="monitor">💻</option>
                                            <option value="smartphone">📱</option>
                                            <option value="globe">🌐</option>
                                            {/* Status & Check */}
                                            <option value="check">✅</option>
                                            <option value="shield">🛡️</option>
                                            <option value="lock">🔒</option>
                                            <option value="question">❓</option>
                                            {/* Tempo & Calendário */}
                                            <option value="clock">⏱️</option>
                                            <option value="calendar">📅</option>
                                            <option value="infinity">♾️</option>
                                            <option value="hourglass">⏳</option>
                                            {/* Ação & Progresso */}
                                            <option value="target">🎯</option>
                                            <option value="rocket">🚀</option>
                                            <option value="lightbulb">💡</option>
                                            <option value="brain">🧠</option>
                                            <option value="chart">📈</option>
                                            {/* Outros */}
                                            <option value="heart">❤️</option>
                                            <option value="flame">🔥</option>
                                            <option value="gift">🎁</option>
                                            <option value="money">💰</option>
                                            <option value="download">📥</option>
                                            <option value="refresh">🔄</option>
                                            <option value="info">ℹ️</option>
                                            <option value="warning">⚠️</option>
                                        </select>
                                    </div>
                                    <div className="flex-1">
                                        <Label>Título da Seção</Label>
                                        <input
                                            className="w-full mt-1 p-2 border rounded-md"
                                            value={section.title}
                                            onChange={(e) => handleUpdateSection(section.id, { title: e.target.value })}
                                        />
                                    </div>
                                </div>
                                <div>
                                    <Label>Conteúdo HTML</Label>
                                    <textarea
                                        className="w-full mt-1 p-2 border rounded-md min-h-[100px]"
                                        value={section.content || ''}
                                        onChange={(e) => handleUpdateSection(section.id, { content: e.target.value })}
                                    />
                                </div>
                            </div>
                        </div>
                    ))}
                    {sections.filter(s => s.type === 'custom').length === 0 && (
                        <p className="text-center text-gray-500 italic py-4">Nenhuma seção personalizada criada.</p>
                    )}
                </div>
            </div>
        </div>
    )
}
