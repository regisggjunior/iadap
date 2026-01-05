'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { CheckCircle, Clock, Award, Monitor, BookOpen, Tag, ShieldCheck, FileText, Smartphone, RefreshCw, Users, PlayCircle, Star, Video, Download, Calendar, Target, Rocket, Lightbulb, MessageCircle, Heart, Flame, Gift, DollarSign, Globe, Lock, Brain, TrendingUp, Headphones, Mic, Folder, FileEdit, User, Play, Hourglass, Scroll, CircleDot, HelpCircle, Info, AlertTriangle, GraduationCap, BarChart } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

interface CourseSidebarProps {
    priceInfo: {
        originalPrice?: number
        currentPrice: number
        currency: string
        paymentUrl?: string
        couponCode?: string
        couponLink?: string
    }
    features: any
    workloadHours: string | number
    courseType: string
    defaultPaymentLink?: string
    bannerCard?: string
}

// Default includes list
const DEFAULT_INCLUDES = [
    { icon: 'shield', text: 'Acesso vitalício ao conteúdo' },
    { icon: 'award', text: 'Certificado de conclusão' },
    { icon: 'file', text: 'Material complementar' },
    { icon: 'check', text: 'Avaliações por módulo' },
    { icon: 'refresh', text: 'Atualizações futuras' },
    { icon: 'users', text: 'Suporte especializado' },
    { icon: 'monitor', text: 'Plataforma online 24h' },
    { icon: 'smartphone', text: 'Acesso via computador e celular' },
    { icon: 'book', text: 'Esquemas de estudo personalizados' },
]

const IconMap: Record<string, any> = {
    // Educação & Certificados
    shield: ShieldCheck,
    award: Award,
    trophy: Award,
    medal: Award,
    star: Star,
    certificate: Scroll,
    graduation: GraduationCap,
    // Livros & Material
    file: FileText,
    book: BookOpen,
    notebook: FileText,
    pen: FileEdit,
    folder: Folder,
    // Vídeo & Mídia
    video: Video,
    play: Play,
    headphones: Headphones,
    mic: Mic,
    // Pessoas & Suporte
    users: Users,
    user: User,
    chat: MessageCircle,
    mentor: Users,
    // Dispositivos
    monitor: Monitor,
    smartphone: Smartphone,
    globe: Globe,
    modality: Monitor,
    // Status & Check
    check: CheckCircle,
    lock: Lock,
    verified: CheckCircle,
    question: HelpCircle,
    info: Info,
    warning: AlertTriangle,
    // Tempo & Calendário
    clock: Clock,
    calendar: Calendar,
    infinity: CircleDot,
    hourglass: Hourglass,
    refresh: RefreshCw,
    // Ação & Progresso
    target: Target,
    rocket: Rocket,
    lightbulb: Lightbulb,
    brain: Brain,
    chart: TrendingUp,
    // Outros
    heart: Heart,
    flame: Flame,
    gift: Gift,
    money: DollarSign,
    download: Download,
    mec: GraduationCap,
    level: BarChart,
    default: CheckCircle,
}

export default function CourseSidebar({
    priceInfo,
    features,
    workloadHours,
    courseType,
    defaultPaymentLink,
    bannerCard
}: CourseSidebarProps) {
    const [coupon, setCoupon] = useState('')
    const [couponApplied, setCouponApplied] = useState(false)

    // Parse features/includes - support new checkbox structure
    let includesList: { icon: string; text: string }[] = []

    // Items pré-definidos (mapeamento key -> texto)
    const predefinedItems: Record<string, { icon: string; text: string }> = {
        lifetimeAccess: { icon: 'shield', text: 'Acesso vitalício ao conteúdo' },
        certificate: { icon: 'award', text: 'Certificado de conclusão' },
        complementaryMaterial: { icon: 'file', text: 'Material complementar' },
        moduleAssessments: { icon: 'check', text: 'Avaliações por módulo' },
        futureUpdates: { icon: 'refresh', text: 'Atualizações futuras' },
        specializedSupport: { icon: 'users', text: 'Suporte especializado' },
        platform24h: { icon: 'monitor', text: 'Plataforma online 24h' },
        multiDevice: { icon: 'smartphone', text: 'Acesso via computador e celular' },
        studySchemes: { icon: 'book', text: 'Esquemas de estudo personalizados' },
    }

    if (features && typeof features === 'object') {
        const includedItems = features.includedItems || {}
        const customIncludedItems = features.customIncludedItems || []
        const includesOrder = features.includesOrder || []

        // If we have an order, follow it strictly
        if (includesOrder.length > 0) {
            const allItemsMap: Record<string, { icon: string; text: string }> = {}

            // Map predefined
            Object.entries(predefinedItems).forEach(([key, item]) => {
                if (includedItems[key] !== false) allItemsMap[key] = item
            })

            // Map custom
            if (Array.isArray(customIncludedItems)) {
                customIncludedItems.forEach((c: any) => {
                    const id = c.id || `custom-${c.text}`
                    if (c.text) allItemsMap[id] = { icon: c.icon || 'file', text: c.text }
                })
            }

            // Build list in order
            includesOrder.forEach((id: string) => {
                if (allItemsMap[id]) {
                    includesList.push(allItemsMap[id])
                }
            })

            // Add any orphans that might be missing from order
            Object.keys(allItemsMap).forEach(id => {
                if (!includesOrder.includes(id)) {
                    includesList.push(allItemsMap[id])
                }
            })
        } else {
            // Fallback for old structure or missing order
            const hasNewStructure = 'includedItems' in features || 'customIncludedItems' in features

            if (hasNewStructure) {
                Object.entries(predefinedItems).forEach(([key, item]) => {
                    if (includedItems[key] !== false) includesList.push(item)
                })
            } else if (Array.isArray(features.included)) {
                includesList = features.included.map((f: any) => {
                    if (typeof f === 'string') return { icon: 'check', text: f }
                    return { icon: f.icon || 'check', text: f.text || f }
                })
            }

            if (Array.isArray(customIncludedItems)) {
                customIncludedItems.forEach((item: any) => {
                    if (item.text) includesList.push({ icon: item.icon || 'file', text: item.text })
                })
            }
        }
    }

    // Fallback final: usar defaults
    if (includesList.length === 0) {
        includesList = DEFAULT_INCLUDES
    }

    const paymentLink = priceInfo?.paymentUrl || priceInfo?.couponLink || defaultPaymentLink || '#'
    const currentPrice = priceInfo?.currentPrice || 0
    const originalPrice = priceInfo?.originalPrice || 0
    const hasDiscount = originalPrice > currentPrice && currentPrice > 0

    const formatPrice = (val: number) => {
        return new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        }).format(val)
    }

    const handleApplyCoupon = () => {
        if (coupon.trim().toUpperCase() === priceInfo.couponCode?.toUpperCase()) {
            setCouponApplied(true)
        }
    }

    return (
        <div className="hidden lg:block space-y-0">
            {/* Main Card with Shadow */}
            <div className="shadow-xl rounded-xl overflow-hidden bg-white border border-gray-200">

                {/* Preview Image Area */}
                {bannerCard && (
                    <div className="relative h-48 bg-gray-900 overflow-hidden">
                        <Image
                            src={bannerCard}
                            alt="Course Preview"
                            fill
                            className="object-cover"
                        />
                    </div>
                )}

                <div className="p-6 space-y-6">

                    {/* Price */}
                    <div className="space-y-1">
                        <div className="flex items-baseline gap-2">
                            <span className="text-4xl font-bold text-gray-900 tracking-tight">
                                {hasDiscount && (
                                    <span className="line-through text-gray-400 text-2xl mr-2">
                                        {formatPrice(originalPrice)}
                                    </span>
                                )}
                                {currentPrice > 0 ? formatPrice(currentPrice) : 'Grátis'}
                            </span>
                        </div>
                        {currentPrice > 100 && (
                            <p className="text-sm text-gray-500">
                                ou em <span className="font-medium text-gray-900">
                                    12x de {formatPrice(currentPrice / 12)}
                                </span>
                            </p>
                        )}
                    </div>

                    {/* CTA Button */}
                    <div className="space-y-3">
                        <Link
                            href={paymentLink}
                            target="_blank"
                            className="block w-full h-12 text-lg font-bold bg-green-600 hover:bg-green-700 text-white shadow-md transition-all hover:scale-[1.02] rounded-lg text-center leading-[3rem]"
                        >
                            {couponApplied ? 'Comprar com Desconto' : 'Comprar Agora'}
                        </Link>
                    </div>

                    {/* Coupon Input Area */}
                    {priceInfo.couponCode && !couponApplied && (
                        <div className="pt-2">
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    placeholder="Cupom de desconto"
                                    className="flex-1 h-9 text-sm border border-gray-300 rounded-md px-3 focus:ring-wine-dark focus:border-wine-dark"
                                    value={coupon}
                                    onChange={(e) => setCoupon(e.target.value)}
                                />
                                <Button
                                    variant="outline"
                                    size="sm"
                                    className="h-9 px-3 text-wine-dark border-wine-dark/20 hover:bg-wine-dark/5 hover:text-wine-dark transition-colors"
                                    onClick={handleApplyCoupon}
                                >
                                    Aplicar
                                </Button>
                            </div>
                            {couponApplied && (
                                <div className="mt-2 text-xs text-green-600 font-medium flex items-center gap-1">
                                    <CheckCircle size={12} /> Cupom aplicado com sucesso!
                                </div>
                            )}
                        </div>
                    )}

                    <div className="text-center text-xs text-gray-500 border-t border-gray-100 pt-4">
                        Garantia de 7 dias de devolução do dinheiro
                    </div>

                    {/* Includes List */}
                    <div className="space-y-4 pt-2">
                        <h4 className="font-bold text-sm text-gray-900 uppercase tracking-wide opacity-80">
                            O que você receberá:
                        </h4>
                        <ul className="space-y-3">
                            {includesList.map((item, i) => {
                                const IconComponent = IconMap[item.icon] || IconMap.default
                                return (
                                    <li key={i} className="flex items-start gap-3 text-sm text-gray-600 group">
                                        <div className="mt-0.5 shrink-0 text-wine-dark/70 group-hover:text-wine-dark transition-colors">
                                            <IconComponent size={16} />
                                        </div>
                                        <span className="group-hover:text-gray-900 transition-colors">{item.text}</span>
                                    </li>
                                )
                            })}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    )
}
