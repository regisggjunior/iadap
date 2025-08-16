import { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface StatsCardProps {
  title: string
  value: string | number
  description?: string
  icon: LucideIcon
  trend?: {
    value: number
    type: 'increase' | 'decrease' | 'neutral'
  }
  color?: 'blue' | 'green' | 'yellow' | 'red' | 'purple' | 'indigo'
  className?: string
}

const colorVariants = {
  blue: {
    background: 'bg-blue-50 border-blue-200',
    icon: 'text-blue-600 bg-blue-100',
    text: 'text-blue-900',
    trend: 'text-blue-600'
  },
  green: {
    background: 'bg-green-50 border-green-200',
    icon: 'text-green-600 bg-green-100',
    text: 'text-green-900',
    trend: 'text-green-600'
  },
  yellow: {
    background: 'bg-yellow-50 border-yellow-200',
    icon: 'text-yellow-600 bg-yellow-100',
    text: 'text-yellow-900',
    trend: 'text-yellow-600'
  },
  red: {
    background: 'bg-red-50 border-red-200',
    icon: 'text-red-600 bg-red-100',
    text: 'text-red-900',
    trend: 'text-red-600'
  },
  purple: {
    background: 'bg-purple-50 border-purple-200',
    icon: 'text-purple-600 bg-purple-100',
    text: 'text-purple-900',
    trend: 'text-purple-600'
  },
  indigo: {
    background: 'bg-indigo-50 border-indigo-200',
    icon: 'text-indigo-600 bg-indigo-100',
    text: 'text-indigo-900',
    trend: 'text-indigo-600'
  }
}

export default function StatsCard({
  title,
  value,
  description,
  icon: Icon,
  trend,
  color = 'blue',
  className
}: StatsCardProps) {
  const variants = colorVariants[color]

  return (
    <div className={cn(
      "p-6 border rounded-xl transition-all duration-200 hover:shadow-md",
      variants.background,
      className
    )}>
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-3">
            <div className={cn(
              "p-2 rounded-lg",
              variants.icon
            )}>
              <Icon className="w-5 h-5" />
            </div>
            <h3 className={cn(
              "text-sm font-medium",
              variants.text
            )}>
              {title}
            </h3>
          </div>

          <div className="space-y-1">
            <div className="text-2xl font-bold text-gray-900">
              {typeof value === 'number' ? value.toLocaleString() : value}
            </div>
            
            {description && (
              <p className="text-sm text-gray-600">
                {description}
              </p>
            )}
            
            {trend && (
              <div className="flex items-center gap-1 text-xs">
                <span className={cn(
                  "font-medium",
                  trend.type === 'increase' ? 'text-green-600' :
                  trend.type === 'decrease' ? 'text-red-600' :
                  'text-gray-600'
                )}>
                  {trend.type === 'increase' && '+'}
                  {trend.value}%
                </span>
                <span className="text-gray-500">
                  vs. mês anterior
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}