'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { ShoppingCart, X, CheckCircle, Clock, Award, Monitor, ChevronUp, Tag } from 'lucide-react'
import Link from 'next/link'

interface MobileCheckoutBarProps {
    priceInfo: {
        originalPrice?: number
        currentPrice: number
        price?: number
        currency: string
        paymentUrl?: string
        couponCode?: string
        couponLink?: string
        heroDescription?: string
    }
    features: any
    workloadHours: string | number
    courseType: string
    title: string
}

export default function MobileCheckoutBar({
    priceInfo,
    features,
    workloadHours,
    courseType,
    title
}: MobileCheckoutBarProps) {
    const [isModalOpen, setIsModalOpen] = useState(false)

    // Parse features - support new checkbox structure
    let includedItems: { icon: string; text: string }[] = []
    let highlights: any = {}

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
        highlights = features.highlights || {}

        // Nova estrutura com includedItems (checkboxes)
        const includedItemsObj = features.includedItems || {}
        const customIncludedItems = features.customIncludedItems || []

        // Adiciona itens pré-definidos que estão marcados
        Object.entries(predefinedItems).forEach(([key, item]) => {
            if (includedItemsObj[key] !== false) {
                includedItems.push(item)
            }
        })

        // Adiciona itens customizados
        if (Array.isArray(customIncludedItems)) {
            customIncludedItems.forEach((item: any) => {
                if (item.text) {
                    includedItems.push({ icon: item.icon || 'check', text: item.text })
                }
            })
        }

        // Fallback: estrutura antiga
        if (Object.keys(includedItemsObj).length === 0 && includedItems.length === 0) {
            if (Array.isArray(features.included)) {
                includedItems = features.included.map((f: any) => {
                    if (typeof f === 'string') return { icon: 'check', text: f }
                    return { icon: f.icon || 'check', text: f.text || f }
                })
            }
        }
    }

    if (!highlights.duration) highlights.duration = workloadHours
    if (!highlights.mode) highlights.mode = courseType === 'online' ? 'Online' : courseType

    const paymentLink = priceInfo?.paymentUrl || priceInfo?.couponLink || '#'
    const currentPrice = priceInfo?.currentPrice || priceInfo?.price || 0

    const formatPrice = (val: number) => {
        return new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        }).format(val)
    }

    return (
        <>
            {/* Fixed Bottom Bar - Mobile Only */}
            <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 shadow-2xl shadow-black/20 safe-area-bottom">
                <div className="flex items-center justify-between px-4 py-3 gap-4">
                    {/* Price */}
                    <div className="flex-1">
                        <p className="text-xs text-gray-500 font-medium">Investimento</p>
                        <p className="text-2xl font-bold text-gray-900 tracking-tight">
                            {currentPrice > 0 ? formatPrice(currentPrice) : 'Grátis'}
                        </p>
                    </div>

                    {/* CTA Button */}
                    <Button
                        onClick={() => setIsModalOpen(true)}
                        size="lg"
                        className="bg-green-600 hover:bg-green-700 text-white font-bold px-6 py-3 text-base shadow-lg shadow-green-200 flex items-center gap-2"
                    >
                        <ShoppingCart className="w-5 h-5" />
                        Garantir Vaga
                    </Button>
                </div>
            </div>

            {/* Modal/Drawer */}
            {isModalOpen && (
                <div className="lg:hidden fixed inset-0 z-[60]">
                    {/* Backdrop */}
                    <div
                        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                        onClick={() => setIsModalOpen(false)}
                    />

                    {/* Drawer */}
                    <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl max-h-[85vh] overflow-y-auto animate-in slide-in-from-bottom duration-300 safe-area-bottom">
                        {/* Handle */}
                        <div className="sticky top-0 bg-white pt-3 pb-2 px-4 border-b border-gray-100 z-10">
                            <div className="w-12 h-1.5 bg-gray-300 rounded-full mx-auto mb-3" />
                            <div className="flex items-center justify-between">
                                <h2 className="text-lg font-bold text-gray-900">Finalizar Compra</h2>
                                <button
                                    onClick={() => setIsModalOpen(false)}
                                    className="p-2 rounded-full hover:bg-gray-100 transition-colors"
                                >
                                    <X className="w-5 h-5 text-gray-500" />
                                </button>
                            </div>
                        </div>

                        <div className="p-4 space-y-6">
                            {/* Course Info */}
                            <div className="bg-gray-50 rounded-2xl p-4">
                                <h3 className="font-semibold text-gray-900 mb-1 line-clamp-2">{title}</h3>
                                <div className="flex flex-wrap gap-2 mt-2">
                                    <span className="inline-flex items-center gap-1 text-xs bg-white px-2 py-1 rounded-full text-gray-600 border">
                                        <Monitor className="w-3 h-3" /> {highlights.mode}
                                    </span>
                                    <span className="inline-flex items-center gap-1 text-xs bg-white px-2 py-1 rounded-full text-gray-600 border">
                                        <Clock className="w-3 h-3" /> {highlights.duration}
                                    </span>
                                    <span className="inline-flex items-center gap-1 text-xs bg-white px-2 py-1 rounded-full text-gray-600 border">
                                        <Award className="w-3 h-3" /> Certificado
                                    </span>
                                </div>
                            </div>

                            {/* Coupon Banner */}
                            {priceInfo.couponCode && (
                                <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-xl p-4 flex items-center gap-3">
                                    <div className="p-2 bg-green-100 rounded-lg">
                                        <Tag className="w-5 h-5 text-green-600" />
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-sm font-bold text-green-800">Cupom aplicado!</p>
                                        <p className="text-xs text-green-700">Código: {priceInfo.couponCode}</p>
                                    </div>
                                </div>
                            )}

                            {/* Price Summary */}
                            <div className="bg-wine-dark/5 rounded-2xl p-4 space-y-3">
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-gray-600">Investimento Total</span>
                                    {priceInfo.originalPrice && priceInfo.originalPrice > currentPrice && (
                                        <span className="text-gray-400 line-through text-xs">
                                            {formatPrice(priceInfo.originalPrice)}
                                        </span>
                                    )}
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-gray-900 font-medium">Valor Final</span>
                                    <span className="text-3xl font-bold text-wine-dark">
                                        {currentPrice > 0 ? formatPrice(currentPrice) : 'Grátis'}
                                    </span>
                                </div>
                            </div>

                            {/* What's Included */}
                            {includedItems.length > 0 && (
                                <div>
                                    <h4 className="text-sm font-bold text-gray-900 mb-3 uppercase tracking-wider">
                                        O que está incluso
                                    </h4>
                                    <ul className="space-y-2">
                                        {includedItems.slice(0, 5).map((feature, idx) => (
                                            <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                                                <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                                                <span>{feature.text}</span>
                                            </li>
                                        ))}
                                        {includedItems.length > 5 && (
                                            <li className="text-xs text-gray-400 pl-6">
                                                + {includedItems.length - 5} outros benefícios
                                            </li>
                                        )}
                                    </ul>
                                </div>
                            )}

                            {/* Final CTA */}
                            <div className="space-y-3 pt-2">
                                <Link
                                    href={paymentLink}
                                    target="_blank"
                                    className="block w-full h-14 text-lg font-bold uppercase tracking-wide bg-green-600 hover:bg-green-700 text-white shadow-lg rounded-lg text-center leading-[3.5rem]"
                                >
                                    Finalizar Compra
                                </Link>

                                <div className="flex justify-center gap-4 text-xs text-gray-500">
                                    <span className="flex items-center gap-1">
                                        <CheckCircle className="w-3 h-3 text-green-500" /> Compra Segura
                                    </span>
                                    <span className="flex items-center gap-1">
                                        <CheckCircle className="w-3 h-3 text-green-500" /> Acesso Imediato
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Spacer to prevent content from being hidden behind fixed bar */}
            <div className="lg:hidden h-20" />
        </>
    )
}
