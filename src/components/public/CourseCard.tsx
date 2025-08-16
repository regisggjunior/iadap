import Link from 'next/link'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'

interface CourseCardProps {
  id: string
  slug: string
  title: string
  courseType: string
  workloadHours: number
  bannerCard?: string | null
  priceInfo: {
    currentPrice: number
    originalPrice?: number
    currency: string
    promotionalText?: string
  }
  features: Array<{
    title: string
    highlight?: boolean
  }>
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

export default function CourseCard({
  slug,
  title,
  courseType,
  workloadHours,
  bannerCard,
  priceInfo,
  features
}: CourseCardProps) {
  const formatPrice = (price: number, currency: string) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: currency === 'BRL' ? 'BRL' : 'USD',
    }).format(price)
  }

  const highlightedFeatures = features.filter(f => f.highlight).slice(0, 3)

  return (
    <Card className="h-full flex flex-col hover:shadow-lg transition-shadow">
      {/* Banner/Image */}
      {bannerCard && (
        <div className="aspect-video bg-gray-200 rounded-t-lg overflow-hidden">
          <img
            src={bannerCard}
            alt={title}
            className="w-full h-full object-cover"
          />
        </div>
      )}
      
      <CardHeader className="flex-none">
        <div className="flex items-start justify-between gap-2 mb-2">
          <Badge variant={courseTypeBadgeVariant[courseType] || 'default'}>
            {courseTypeLabels[courseType] || courseType}
          </Badge>
          <span className="text-sm text-gray-500">{workloadHours}h</span>
        </div>
        <CardTitle className="text-lg leading-tight">
          {title}
        </CardTitle>
      </CardHeader>

      <CardContent className="flex-grow">
        {highlightedFeatures.length > 0 && (
          <ul className="space-y-1 text-sm text-gray-600">
            {highlightedFeatures.map((feature, index) => (
              <li key={index} className="flex items-center gap-2">
                <span className="w-1 h-1 bg-blue-600 rounded-full flex-shrink-0"></span>
                {feature.title}
              </li>
            ))}
          </ul>
        )}
      </CardContent>

      <CardFooter className="flex-col gap-3 pt-0">
        {/* Preço */}
        <div className="w-full">
          {priceInfo.originalPrice && priceInfo.originalPrice > priceInfo.currentPrice && (
            <div className="text-sm text-gray-500 line-through mb-1">
              {formatPrice(priceInfo.originalPrice, priceInfo.currency)}
            </div>
          )}
          <div className="text-2xl font-bold text-blue-600">
            {formatPrice(priceInfo.currentPrice, priceInfo.currency)}
          </div>
          {priceInfo.promotionalText && (
            <div className="text-sm text-green-600 font-medium">
              {priceInfo.promotionalText}
            </div>
          )}
        </div>

        {/* CTA */}
        <Link href={`/cursos/${slug}`} className="w-full">
          <Button className="w-full" size="sm">
            Ver Detalhes
          </Button>
        </Link>
      </CardFooter>
    </Card>
  )
}