'use client'

import { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { ChevronDown, ChevronUp, Search } from 'lucide-react'

interface Column<T> {
  key: keyof T | string
  label: string
  render?: (value: any, row: T, index: number) => ReactNode
  sortable?: boolean
  className?: string
  width?: string
}

interface DataTableProps<T> {
  data: T[]
  columns: Column<T>[]
  searchable?: boolean
  searchPlaceholder?: string
  emptyMessage?: string
  className?: string
  loading?: boolean
  onRowClick?: (row: T, index: number) => void
}

export default function DataTable<T extends Record<string, any>>({
  data,
  columns,
  searchable = false,
  searchPlaceholder = "Pesquisar...",
  emptyMessage = "Nenhum item encontrado",
  className,
  loading = false,
  onRowClick
}: DataTableProps<T>) {
  // Loading State
  if (loading) {
    return (
      <div className={cn("bg-white rounded-lg border border-gray-200", className)}>
        {searchable && (
          <div className="p-4 border-b border-gray-200">
            <div className="h-10 bg-gray-200 rounded animate-pulse" />
          </div>
        )}
        <div className="p-4">
          <div className="space-y-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="h-12 bg-gray-100 rounded animate-pulse" />
            ))}
          </div>
        </div>
      </div>
    )
  }

  // Empty State
  if (!data || data.length === 0) {
    return (
      <div className={cn("bg-white rounded-lg border border-gray-200", className)}>
        {searchable && (
          <div className="p-4 border-b border-gray-200">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder={searchPlaceholder}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                disabled
              />
            </div>
          </div>
        )}
        <div className="p-12 text-center text-gray-500">
          <div className="text-lg font-medium mb-2">{emptyMessage}</div>
          <p className="text-sm">Não há dados para exibir no momento.</p>
        </div>
      </div>
    )
  }

  return (
    <div className={cn("bg-white rounded-lg border border-gray-200 overflow-hidden", className)}>
      {/* Search */}
      {searchable && (
        <div className="p-4 border-b border-gray-200">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder={searchPlaceholder}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </div>
      )}

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          {/* Header */}
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              {columns.map((column, index) => (
                <th
                  key={`header-${index}`}
                  className={cn(
                    "px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider",
                    column.className
                  )}
                  style={{ width: column.width }}
                >
                  <div className="flex items-center gap-2">
                    {column.label}
                    {column.sortable && (
                      <button className="text-gray-400 hover:text-gray-600">
                        <ChevronDown className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>

          {/* Body */}
          <tbody className="bg-white divide-y divide-gray-200">
            {data.map((row, rowIndex) => (
              <tr
                key={`row-${rowIndex}`}
                className={cn(
                  "hover:bg-gray-50 transition-colors",
                  onRowClick && "cursor-pointer"
                )}
                onClick={() => onRowClick?.(row, rowIndex)}
              >
                {columns.map((column, colIndex) => {
                  const key = column.key as string
                  const value = key.includes('.') 
                    ? key.split('.').reduce((obj, k) => obj?.[k], row)
                    : row[key]

                  return (
                    <td
                      key={`cell-${rowIndex}-${colIndex}`}
                      className={cn(
                        "px-6 py-4 whitespace-nowrap text-sm",
                        column.className
                      )}
                    >
                      {column.render ? column.render(value, row, rowIndex) : (
                        <span className="text-gray-900">
                          {value?.toString() || '-'}
                        </span>
                      )}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}