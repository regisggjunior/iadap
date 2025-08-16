'use client'

import { useState, useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { Upload, X, Image as ImageIcon, AlertCircle, Check } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/utils'

interface ImageUploadProps {
  value?: string
  onChange: (url: string) => void
  onRemove?: () => void
  maxSize?: number // in MB
  acceptedFormats?: string[]
  className?: string
  placeholder?: string
  bucket?: string
  folder?: string
}

export default function ImageUpload({
  value,
  onChange,
  onRemove,
  maxSize = 5, // 5MB default
  acceptedFormats = ['image/jpeg', 'image/png', 'image/webp'],
  className,
  placeholder = "Clique ou arraste uma imagem para fazer upload",
  bucket = "images",
  folder = "courses"
}: ImageUploadProps) {
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState<string>('')
  const [preview, setPreview] = useState<string | null>(value || null)

  const uploadToLocal = async (file: File): Promise<string> => {
    const formData = new FormData()
    formData.append('file', file)
    formData.append('folder', folder)

    const response = await fetch('/api/upload', {
      method: 'POST',
      body: formData,
    })

    if (!response.ok) {
      const error = await response.text()
      throw new Error(error || 'Erro no upload')
    }

    const { url } = await response.json()
    return url
  }

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    const file = acceptedFiles[0]
    if (!file) return

    // Validações
    if (file.size > maxSize * 1024 * 1024) {
      setError(`Arquivo muito grande. Máximo ${maxSize}MB.`)
      return
    }

    if (!acceptedFormats.includes(file.type)) {
      setError(`Formato não suportado. Use: ${acceptedFormats.join(', ')}`)
      return
    }

    setError('')
    setUploading(true)
    
    try {
      // Preview local
      const reader = new FileReader()
      reader.onload = (e) => {
        setPreview(e.target?.result as string)
      }
      reader.readAsDataURL(file)

      // Upload to local storage
      const url = await uploadToLocal(file)
      onChange(url)
    } catch (err) {
      console.error('Erro no upload:', err)
      setError(err instanceof Error ? err.message : 'Erro no upload')
      setPreview(null)
    } finally {
      setUploading(false)
    }
  }, [maxSize, acceptedFormats, onChange, bucket, folder])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: acceptedFormats.reduce((acc, format) => {
      acc[format] = []
      return acc
    }, {} as Record<string, string[]>),
    multiple: false,
    disabled: uploading
  })

  const handleRemove = () => {
    setPreview(null)
    setError('')
    onRemove?.()
    onChange('')
  }

  if (preview || value) {
    return (
      <div className={cn("space-y-3", className)}>
        <div className="relative group">
          <img
            src={preview || value}
            alt="Preview"
            className="w-full h-48 object-cover rounded-lg border border-gray-200"
          />
          <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center">
            <Button
              type="button"
              size="sm"
              variant="secondary"
              onClick={handleRemove}
              className="text-white bg-red-600 hover:bg-red-700"
            >
              <X className="w-4 h-4 mr-2" />
              Remover
            </Button>
          </div>
          {uploading && (
            <div className="absolute inset-0 bg-white bg-opacity-75 flex items-center justify-center rounded-lg">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
                Enviando...
              </div>
            </div>
          )}
        </div>
        
        {!uploading && value && (
          <div className="flex items-center gap-2 text-sm text-green-600">
            <Check className="w-4 h-4" />
            Upload concluído com sucesso
          </div>
        )}
      </div>
    )
  }

  return (
    <div className={cn("space-y-3", className)}>
      <div
        {...getRootProps()}
        className={cn(
          "border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors",
          isDragActive 
            ? "border-blue-500 bg-blue-50" 
            : "border-gray-300 hover:border-gray-400",
          uploading && "cursor-not-allowed opacity-50"
        )}
      >
        <input {...getInputProps()} />
        
        <div className="space-y-4">
          <div className="flex justify-center">
            {uploading ? (
              <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
            ) : (
              <Upload className="w-8 h-8 text-gray-400" />
            )}
          </div>
          
          <div className="space-y-2">
            <p className="text-sm font-medium text-gray-900">
              {uploading ? 'Enviando imagem...' : placeholder}
            </p>
            <p className="text-xs text-gray-500">
              Formatos suportados: {acceptedFormats.map(f => f.split('/')[1]).join(', ').toUpperCase()}
            </p>
            <p className="text-xs text-gray-500">
              Tamanho máximo: {maxSize}MB
            </p>
          </div>
        </div>
      </div>

      {error && (
        <div className="flex items-center gap-2 p-3 text-sm text-red-800 bg-red-50 border border-red-200 rounded-lg">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}
    </div>
  )
}