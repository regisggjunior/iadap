'use client'

import { useState } from 'react'
import { Plus, Minus, GripVertical, Edit2, Save, X } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Label } from '@/components/ui/Label'
import { cn } from '@/lib/utils'

interface JsonEditorProps {
  value: any[]
  onChange: (value: any[]) => void
  title: string
  itemName: string
  fields: {
    key: string
    label: string
    type: 'text' | 'textarea' | 'number'
    required?: boolean
    placeholder?: string
  }[]
  className?: string
}

export default function JsonEditor({
  value,
  onChange,
  title,
  itemName,
  fields,
  className
}: JsonEditorProps) {
  const [editingIndex, setEditingIndex] = useState<number | null>(null)
  const [editingItem, setEditingItem] = useState<any>({})

  // Garante que value seja sempre um array para evitar erros de renderização
  const safeValue = Array.isArray(value) ? value : []

  const addItem = () => {
    const newItem = fields.reduce((acc, field) => {
      acc[field.key] = field.type === 'number' ? 0 : ''
      return acc
    }, {} as any)

    setEditingItem(newItem)
    setEditingIndex(safeValue.length)
  }

  const startEdit = (index: number) => {
    setEditingItem({ ...safeValue[index] })
    setEditingIndex(index)
  }

  const saveItem = () => {
    if (editingIndex === null) return

    const newValue = [...safeValue]
    newValue[editingIndex] = editingItem
    onChange(newValue)

    setEditingIndex(null)
    setEditingItem({})
  }

  const cancelEdit = () => {
    setEditingIndex(null)
    setEditingItem({})
  }

  const removeItem = (index: number) => {
    const newValue = safeValue.filter((_, i) => i !== index)
    onChange(newValue)
  }

  const moveItem = (fromIndex: number, toIndex: number) => {
    const newValue = [...safeValue]
    const [movedItem] = newValue.splice(fromIndex, 1)
    newValue.splice(toIndex, 0, movedItem)
    onChange(newValue)
  }

  const updateEditingItem = (key: string, newValue: any) => {
    setEditingItem(prev => ({
      ...prev,
      [key]: newValue
    }))
  }

  const renderField = (field: any, value: any, onChange: (value: any) => void) => {
    if (field.type === 'textarea') {
      return (
        <textarea
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
          placeholder={field.placeholder}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
          rows={3}
        />
      )
    }

    if (field.type === 'number') {
      return (
        <Input
          type="number"
          value={value || 0}
          onChange={(e) => onChange(Number(e.target.value))}
          placeholder={field.placeholder}
        />
      )
    }

    return (
      <Input
        type="text"
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        placeholder={field.placeholder}
      />
    )
  }

  return (
    <div className={cn("space-y-4", className)}>
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
        <Button
          type="button"
          onClick={addItem}
          size="sm"
          className="flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Adicionar {itemName}
        </Button>
      </div>

      {safeValue.length === 0 && editingIndex === null && (
        <div className="text-center p-8 text-gray-500 border-2 border-dashed border-gray-300 rounded-lg">
          <p>Nenhum {itemName.toLowerCase()} adicionado ainda.</p>
          <p className="text-sm">Clique em "Adicionar {itemName}" para começar.</p>
        </div>
      )}

      <div className="space-y-3">
        {safeValue.map((item, index) => (
          <div key={index}>
            {editingIndex === index ? (
              // Editing Mode
              <div className="p-4 border border-blue-300 bg-blue-50 rounded-lg space-y-4">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-medium text-gray-900">
                    {index < safeValue.length ? `Editar ${itemName}` : `Novo ${itemName}`}
                  </h4>
                  <div className="flex items-center gap-2">
                    <Button
                      type="button"
                      size="sm"
                      onClick={saveItem}
                      className="flex items-center gap-1"
                    >
                      <Save className="w-3 h-3" />
                      Salvar
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={cancelEdit}
                      className="flex items-center gap-1"
                    >
                      <X className="w-3 h-3" />
                      Cancelar
                    </Button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {fields.map((field) => (
                    <div key={field.key} className={field.type === 'textarea' ? 'md:col-span-2' : ''}>
                      <Label htmlFor={`${field.key}-${index}`}>
                        {field.label}
                        {field.required && <span className="text-red-500 ml-1">*</span>}
                      </Label>
                      {renderField(
                        field,
                        editingItem[field.key],
                        (value) => updateEditingItem(field.key, value)
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              // Display Mode
              <div className="p-4 border border-gray-200 rounded-lg bg-white hover:bg-gray-50 transition-colors">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <GripVertical className="w-4 h-4 text-gray-400 cursor-move" />
                      <h4 className="font-medium text-gray-900">
                        {item[fields[0].key] || `${itemName} ${index + 1}`}
                      </h4>
                    </div>
                    <div className="text-sm text-gray-600 space-y-1">
                      {fields.slice(1, 3).map((field) => (
                        <div key={field.key}>
                          <span className="font-medium">{field.label}:</span>{' '}
                          {item[field.key] || 'Não definido'}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() => startEdit(index)}
                      className="h-8 w-8 p-0"
                    >
                      <Edit2 className="w-3 h-3" />
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() => removeItem(index)}
                      className="h-8 w-8 p-0 text-red-600 hover:text-red-700 hover:bg-red-50"
                    >
                      <Minus className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}

        {/* New Item Form */}
        {editingIndex === safeValue.length && (
          <div className="p-4 border border-blue-300 bg-blue-50 rounded-lg space-y-4">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-medium text-gray-900">Novo {itemName}</h4>
              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  size="sm"
                  onClick={saveItem}
                  className="flex items-center gap-1"
                >
                  <Save className="w-3 h-3" />
                  Adicionar
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={cancelEdit}
                  className="flex items-center gap-1"
                >
                  <X className="w-3 h-3" />
                  Cancelar
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {fields.map((field) => (
                <div key={field.key} className={field.type === 'textarea' ? 'md:col-span-2' : ''}>
                  <Label htmlFor={`${field.key}-new`}>
                    {field.label}
                    {field.required && <span className="text-red-500 ml-1">*</span>}
                  </Label>
                  {renderField(
                    field,
                    editingItem[field.key],
                    (value) => updateEditingItem(field.key, value)
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}