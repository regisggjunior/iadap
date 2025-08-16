import { NextRequest, NextResponse } from 'next/server'
import { uploadImage } from '@/app/admin/actions'

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const result = await uploadImage(formData)
    
    if (!result.success) {
      return NextResponse.json(
        { error: result.error },
        { status: 400 }
      )
    }
    
    return NextResponse.json({ url: result.url })
  } catch (error) {
    console.error('Upload API error:', error)
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    )
  }
}