import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { ExternalLink, Tag, CreditCard } from 'lucide-react'

interface PriceInfo {
  originalPrice: number
  currentPrice: number
  currency: string
  discountPercentage?: number
  installments?: {
    available: boolean
    maxInstallments?: number
    installmentPrice?: number
  }
  promotionalText?: string
}

interface Coupon {
  id: string
  code: string
  description?: string
  paymentLink: string
  isActive: boolean
}

interface PaymentButtonsProps {
  priceInfo: PriceInfo
  defaultPaymentLink?: string | null
  coupons: Coupon[]
  courseTitle: string
}

export default function PaymentButtons({
  priceInfo,
  defaultPaymentLink,
  coupons
}: PaymentButtonsProps) {
  const formatPrice = (price: number, currency: string) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: currency === 'BRL' ? 'BRL' : 'USD',
    }).format(price)
  }

  const activeCoupons = coupons.filter(coupon => coupon.isActive)

  return (
    <section className="py-16 bg-gradient-to-br from-blue-50 to-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Garanta sua vaga agora!
            </h2>
            <p className="text-xl text-gray-600">
              Invista no seu futuro profissional com condições especiais
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            {/* Pricing Information */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Informações do Investimento
              </h3>

              {/* Price Display */}
              <div className="mb-6">
                {priceInfo.originalPrice && priceInfo.originalPrice > priceInfo.currentPrice && (
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-lg text-gray-500 line-through">
                      {formatPrice(priceInfo.originalPrice, priceInfo.currency)}
                    </span>
                    {priceInfo.discountPercentage && (
                      <Badge variant="secondary" className="bg-red-100 text-red-800">
                        -{priceInfo.discountPercentage}%
                      </Badge>
                    )}
                  </div>
                )}
                
                <div className="text-4xl font-bold text-blue-600 mb-2">
                  {formatPrice(priceInfo.currentPrice, priceInfo.currency)}
                </div>

                {priceInfo.installments?.available && (
                  <div className="text-gray-600">
                    ou {priceInfo.installments.maxInstallments}x de{' '}
                    <span className="font-semibold">
                      {formatPrice(
                        priceInfo.installments.installmentPrice || priceInfo.currentPrice / (priceInfo.installments.maxInstallments || 1),
                        priceInfo.currency
                      )}
                    </span>
                  </div>
                )}

                {priceInfo.promotionalText && (
                  <div className="mt-3 text-green-600 font-medium bg-green-50 px-3 py-2 rounded-lg">
                    🎉 {priceInfo.promotionalText}
                  </div>
                )}
              </div>

              {/* Main CTA Button */}
              {defaultPaymentLink && (
                <a
                  href={defaultPaymentLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block mb-4"
                >
                  <Button size="xl" className="w-full text-lg py-4">
                    <CreditCard className="w-5 h-5 mr-2" />
                    Inscrever-se Agora
                    <ExternalLink className="w-4 h-4 ml-2" />
                  </Button>
                </a>
              )}

              {/* Course Benefits Reminder */}
              <div className="text-sm text-gray-600 space-y-1">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  Certificado de conclusão incluído
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  Acesso vitalício ao conteúdo
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  Suporte direto com instrutores
                </div>
              </div>
            </div>

            {/* Coupons Section */}
            <div className="space-y-6">
              <div className="text-center lg:text-left">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Cupons Disponíveis
                </h3>
                <p className="text-gray-600 mb-6">
                  Aproveite nossas ofertas especiais e economize ainda mais
                </p>
              </div>

              {activeCoupons.length > 0 ? (
                <div className="space-y-4">
                  {activeCoupons.map((coupon) => (
                    <div
                      key={coupon.id}
                      className="bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200 rounded-xl p-6 hover:shadow-lg transition-shadow"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-grow">
                          <div className="flex items-center gap-2 mb-2">
                            <Tag className="w-5 h-5 text-orange-600" />
                            <span className="font-bold text-lg text-gray-900">
                              {coupon.code}
                            </span>
                          </div>
                          {coupon.description && (
                            <p className="text-gray-700 text-sm mb-4">
                              {coupon.description}
                            </p>
                          )}
                          <a
                            href={coupon.paymentLink}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <Button variant="outline" className="border-orange-300 text-orange-700 hover:bg-orange-50">
                              <ExternalLink className="w-4 h-4 mr-2" />
                              Usar este cupom
                            </Button>
                          </a>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 bg-gray-50 rounded-xl border border-gray-200">
                  <Tag className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">
                    Nenhum cupom disponível no momento.
                  </p>
                  <p className="text-gray-500 text-sm mt-1">
                    Mas você ainda pode aproveitar nossa oferta principal!
                  </p>
                </div>
              )}

              {/* Contact CTA */}
              <div className="text-center p-6 bg-blue-50 rounded-xl border border-blue-200">
                <h4 className="font-semibold text-gray-900 mb-2">
                  Dúvidas sobre o curso?
                </h4>
                <p className="text-gray-600 text-sm mb-4">
                  Fale conosco para esclarecimentos ou condições especiais
                </p>
                <Button variant="outline" className="border-blue-300 text-blue-700 hover:bg-blue-50">
                  Falar com Consultor
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}