'use server'

import { revalidatePath, revalidateTag } from 'next/cache'
import { redirect } from 'next/navigation'
import { courseSchema, pageSchema } from '@/lib/validations'
import { couponSchema } from '@/lib/validations/course'
import bcrypt from 'bcryptjs'

interface SignInResult {
  success: boolean
  error?: string
  redirectTo?: string
}

export async function signIn(formData: FormData): Promise<SignInResult> {
  const email = formData.get('email') as string
  const password = formData.get('password') as string

  if (!email || !password) {
    return {
      success: false,
      error: 'Email e senha são obrigatórios'
    }
  }

  try {
    // Verificar credenciais diretamente no banco
    const { prisma } = await import('@/lib/prisma')
    
    const user = await prisma.user.findUnique({
      where: { email }
    })

    if (!user || !user.password) {
      return {
        success: false,
        error: 'Email ou senha incorretos'
      }
    }

    // Verificar senha com bcrypt
    const isValidPassword = await bcrypt.compare(password, user.password)
    
    if (!isValidPassword || user.role !== 'admin') {
      return {
        success: false,
        error: 'Email ou senha incorretos'
      }
    }

    // Criar sessão simples usando cookies
    const { cookies } = await import('next/headers')
    const jwt = await import('jsonwebtoken')
    
    const token = jwt.sign(
      { 
        userId: user.id,
        email: user.email, 
        role: user.role,
        exp: Math.floor(Date.now() / 1000) + (24 * 60 * 60) // 24h
      },
      process.env.NEXTAUTH_SECRET || 'iadap-jwt-secret'
    )
    
    const cookieStore = await cookies()
    cookieStore.set('iadap-session', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 24 * 60 * 60 // 24h
    })

    revalidatePath('/', 'layout')
    return {
      success: true,
      redirectTo: '/admin/dashboard'
    }
  } catch (error) {
    console.error('Erro no login:', error)
    return {
      success: false,
      error: 'Erro interno do servidor. Tente novamente.'
    }
  }
}

export async function signOut(): Promise<void> {
  try {
    revalidatePath('/', 'layout')
  } catch (error) {
    console.error('Erro no logout:', error)
  }
  
  redirect('/admin/login')
}

// Função para verificar role de admin
export async function checkAdminRole() {
  try {
    const { cookies } = await import('next/headers')
    const jwt = await import('jsonwebtoken')
    
    const cookieStore = await cookies()
    const sessionToken = cookieStore.get('iadap-session')?.value
    
    if (!sessionToken) {
      return { isAdmin: false, user: null }
    }
    
    const payload = jwt.verify(
      sessionToken, 
      process.env.NEXTAUTH_SECRET || 'iadap-jwt-secret'
    ) as any
    
    if (payload.role === 'admin') {
      return { 
        isAdmin: true, 
        user: {
          id: payload.userId,
          email: payload.email,
          role: payload.role
        }
      }
    }
    
    return { isAdmin: false, user: null }
  } catch (error) {
    console.error('Erro ao verificar role admin:', error)
    return { isAdmin: false, user: null }
  }
}

export async function getDashboardStats() {
  const { prisma } = await import('@/lib/prisma')
  
  try {
    // Verificar se é admin
    const roleCheck = await checkAdminRole()
    if (!roleCheck.isAdmin) {
      throw new Error('Acesso negado')
    }

    // Estatísticas de cursos
    const totalCourses = await prisma.course.count()
    const activeCourses = await prisma.course.count({
      where: { isActive: true }
    })

    // Estatísticas de cupons
    const totalCoupons = await prisma.courseCoupon.count()
    const activeCoupons = await prisma.courseCoupon.count({
      where: { isActive: true }
    })

    // Estatísticas de páginas
    const totalPages = await prisma.page.count()
    const publishedPages = await prisma.page.count({
      where: { isActive: true }
    })

    return {
      courses: {
        total: totalCourses || 0,
        active: activeCourses || 0,
      },
      coupons: {
        total: totalCoupons || 0,
        active: activeCoupons || 0,
      },
      pages: {
        total: totalPages || 0,
        published: publishedPages || 0,
      }
    }
  } catch (error) {
    console.error('Erro ao buscar estatísticas:', error)
    return {
      courses: { total: 0, active: 0 },
      coupons: { total: 0, active: 0 },
      pages: { total: 0, published: 0 }
    }
  }
}

// ===== COURSE CRUD ACTIONS =====

export async function createCourse(data: any) {
  const { prisma } = await import('@/lib/prisma')
  
  try {
    const roleCheck = await checkAdminRole()
    if (!roleCheck.isAdmin) {
      return { success: false, error: 'Acesso negado' }
    }

    // Processar sections para incluir description se fornecida
    let sections = data.sections || []
    if (data.description && data.description.trim()) {
      // Se há uma description no root e não há sections, criar uma section para ela
      if (sections.length === 0) {
        sections = [{
          id: '1',
          title: 'Sobre o Curso',
          content: data.description,
          order: 1
        }]
      } else {
        // Se já há sections, atualizar o content da primeira section
        sections[0] = {
          ...sections[0],
          content: data.description
        }
      }
    }

    // Dados para criar via Prisma (sem 'description' que não existe no schema)
    const courseData = {
      title: data.title || '',
      slug: data.slug || data.title?.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'novo-curso',
      courseType: data.courseType || 'online',
      workloadHours: parseInt(String(data.workloadHours || '0').replace(/\D/g, '')) || 1,
      bannerCard: data.bannerCard || '',
      isActive: data.isActive !== undefined ? data.isActive : true,
      priceInfo: {
        originalPrice: parseFloat(data.priceInfo?.price || '0') || 0,
        currentPrice: parseFloat(data.priceInfo?.price || '0') || 0,
        currency: 'BRL'
      },
      sections,
      features: data.features || []
    }

    // Inserir via Prisma
    const course = await prisma.course.create({
      data: courseData
    })

    revalidateTag('courses')
    revalidatePath('/admin/cursos')
    revalidatePath('/', 'page')
    
    return { success: true, data: course }
  } catch (error) {
    console.error('Erro na validação:', error)
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Erro na validação' 
    }
  }
}

export async function updateCourse(id: string, data: any) {
  const { prisma } = await import('@/lib/prisma')
  
  try {
    const roleCheck = await checkAdminRole()
    if (!roleCheck.isAdmin) {
      return { success: false, error: 'Acesso negado' }
    }

    // Processar sections para incluir description se fornecida
    let sections = data.sections || []
    if (data.description && data.description.trim()) {
      // Se há uma description no root e não há sections, criar uma section para ela
      if (sections.length === 0) {
        sections = [{
          id: '1',
          title: 'Sobre o Curso',
          content: data.description,
          order: 1
        }]
      } else {
        // Se já há sections, atualizar o content da primeira section
        sections[0] = {
          ...sections[0],
          content: data.description
        }
      }
    }

    // Dados para atualizar via Prisma (sem 'description' que não existe no schema)
    const courseData = {
      title: data.title || '',
      courseType: data.courseType || 'online',
      workloadHours: parseInt(String(data.workloadHours || '0').replace(/\D/g, '')) || 1,
      bannerCard: data.bannerCard || '',
      isActive: data.isActive !== undefined ? data.isActive : true,
      priceInfo: {
        originalPrice: parseFloat(data.priceInfo?.price || '0') || 0,
        currentPrice: parseFloat(data.priceInfo?.price || '0') || 0,
        currency: 'BRL'
      },
      sections,
      features: data.features || []
    }

    const course = await prisma.course.update({
      where: { id },
      data: courseData
    })

    revalidateTag('courses')
    revalidatePath('/admin/cursos')
    revalidatePath(`/cursos/${course.slug}`)
    revalidatePath('/', 'page')
    
    return { success: true, data: course }
  } catch (error) {
    console.error('Erro ao atualizar curso:', error)
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Erro ao atualizar curso' 
    }
  }
}

export async function deleteCourse(id: string) {
  const { prisma } = await import('@/lib/prisma')
  
  try {
    const roleCheck = await checkAdminRole()
    if (!roleCheck.isAdmin) {
      return { success: false, error: 'Acesso negado' }
    }

    await prisma.course.delete({
      where: { id }
    })

    revalidateTag('courses')
    revalidatePath('/admin/cursos')
    revalidatePath('/', 'page')
    
    return { success: true }
  } catch (error) {
    console.error('Erro ao deletar curso:', error)
    return { success: false, error: 'Erro ao deletar curso' }
  }
}

// ===== COUPON CRUD ACTIONS =====

export async function createCoupon(data: any) {
  const { prisma } = await import('@/lib/prisma')
  
  try {
    const roleCheck = await checkAdminRole()
    if (!roleCheck.isAdmin) {
      return { success: false, error: 'Acesso negado' }
    }

    // Validar dados com Zod
    const validatedData = couponSchema.parse(data)

    const coupon = await prisma.courseCoupon.create({
      data: validatedData
    })

    revalidatePath(`/admin/cursos/${data.courseId}/cupons`)
    
    return { success: true, data: coupon }
  } catch (error) {
    console.error('Erro na validação:', error)
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Erro na validação' 
    }
  }
}

export async function updateCoupon(id: string, data: any) {
  const { prisma } = await import('@/lib/prisma')
  
  try {
    const roleCheck = await checkAdminRole()
    if (!roleCheck.isAdmin) {
      return { success: false, error: 'Acesso negado' }
    }

    // Validar dados com Zod
    const validatedData = couponSchema.parse(data)

    const coupon = await prisma.courseCoupon.update({
      where: { id },
      data: validatedData
    })

    revalidatePath(`/admin/cursos/${coupon.courseId}/cupons`)
    
    return { success: true, data: coupon }
  } catch (error) {
    console.error('Erro na validação:', error)
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Erro na validação' 
    }
  }
}

export async function deleteCoupon(id: string) {
  const { prisma } = await import('@/lib/prisma')
  
  try {
    const roleCheck = await checkAdminRole()
    if (!roleCheck.isAdmin) {
      return { success: false, error: 'Acesso negado' }
    }

    // Get coupon first to get courseId for revalidation
    const coupon = await prisma.courseCoupon.findUnique({
      where: { id },
      select: { courseId: true }
    })

    await prisma.courseCoupon.delete({
      where: { id }
    })

    if (coupon) {
      revalidatePath(`/admin/cursos/${coupon.courseId}/cupons`)
    }
    
    return { success: true }
  } catch (error) {
    console.error('Erro ao deletar cupom:', error)
    return { success: false, error: 'Erro ao deletar cupom' }
  }
}

// ===== PAGE CRUD ACTIONS =====

export async function createPage(data: any) {
  const { prisma } = await import('@/lib/prisma')
  
  try {
    const roleCheck = await checkAdminRole()
    if (!roleCheck.isAdmin) {
      return { success: false, error: 'Acesso negado' }
    }

    // Validar dados com Zod e mapear isPublished -> isActive
    const validatedData = pageSchema.parse(data)
    const { isPublished, metaDescription, metaTitle, ...pageDataWithoutIsPublished } = validatedData
    const pageData = {
      ...pageDataWithoutIsPublished,
      isActive: isPublished || false
    }

    const page = await prisma.page.create({
      data: pageData
    })

    revalidateTag('pages')
    revalidatePath('/admin/paginas')
    if (page.isActive) {
      revalidatePath(`/${page.slug}`)
    }
    
    return { success: true, data: { ...page, isPublished: page.isActive } }
  } catch (error) {
    console.error('Erro na validação:', error)
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Erro na validação' 
    }
  }
}

export async function updatePage(id: string, data: any) {
  const { prisma } = await import('@/lib/prisma')
  
  try {
    const roleCheck = await checkAdminRole()
    if (!roleCheck.isAdmin) {
      return { success: false, error: 'Acesso negado' }
    }

    // Validar dados com Zod e mapear isPublished -> isActive
    const validatedData = pageSchema.parse(data)
    const { isPublished, metaDescription, metaTitle, ...pageDataWithoutIsPublished } = validatedData
    const pageData = {
      ...pageDataWithoutIsPublished,
      isActive: isPublished || false
    }

    const page = await prisma.page.update({
      where: { id },
      data: pageData
    })

    revalidateTag('pages')
    revalidatePath('/admin/paginas')
    revalidatePath(`/${page.slug}`)
    
    return { success: true, data: { ...page, isPublished: page.isActive } }
  } catch (error) {
    console.error('Erro na validação:', error)
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Erro na validação' 
    }
  }
}

export async function deletePage(id: string) {
  const { prisma } = await import('@/lib/prisma')
  
  try {
    const roleCheck = await checkAdminRole()
    if (!roleCheck.isAdmin) {
      return { success: false, error: 'Acesso negado' }
    }

    // Get page first to get slug for revalidation
    const page = await prisma.page.findUnique({
      where: { id },
      select: { slug: true }
    })

    await prisma.page.delete({
      where: { id }
    })

    revalidateTag('pages')
    revalidatePath('/admin/paginas')
    if (page) {
      revalidatePath(`/${page.slug}`)
    }
    
    return { success: true }
  } catch (error) {
    console.error('Erro ao deletar página:', error)
    return { success: false, error: 'Erro ao deletar página' }
  }
}

// ===== IMAGE UPLOAD =====

export async function uploadImage(formData: FormData) {
  try {
    const roleCheck = await checkAdminRole()
    if (!roleCheck.isAdmin) {
      return { success: false, error: 'Acesso negado' }
    }

    const file = formData.get('file') as File
    const folder = formData.get('folder') as string || 'courses'
    
    if (!file) {
      return { success: false, error: 'Arquivo não encontrado' }
    }

    // Generate unique filename
    const timestamp = Date.now()
    const fileExt = file.name.split('.').pop()?.toLowerCase()
    const fileName = `${timestamp}.${fileExt}`
    
    // Create absolute upload path
    const uploadDir = `/var/www/iadap/public/uploads/${folder}`
    const filePath = `${uploadDir}/${fileName}`
    
    // Ensure directory exists using shell command
    const { execSync } = require('child_process')
    execSync(`mkdir -p "${uploadDir}"`)
    
    // Convert file to buffer
    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)
    
    // Write file using shell command for reliability
    const tempFile = `/tmp/upload_${timestamp}.${fileExt}`
    require('fs').writeFileSync(tempFile, buffer)
    execSync(`cp "${tempFile}" "${filePath}"`)
    execSync(`rm "${tempFile}"`)
    
    // Verify file was written
    const fileExists = require('fs').existsSync(filePath)
    if (!fileExists) {
      return { success: false, error: 'Falha ao salvar arquivo' }
    }
    
    // Return public URL
    const publicUrl = `/uploads/${folder}/${fileName}`
    
    return { success: true, url: publicUrl }
  } catch (error) {
    console.error('Erro no upload:', error)
    return { success: false, error: `Erro interno: ${error.message}` }
  }
}

// ===== VALIDATION HELPERS =====

export async function checkSlugUnique(slug: string, type: 'course' | 'page', excludeId?: string) {
  const { prisma } = await import('@/lib/prisma')
  
  try {
    const where: any = { slug }
    if (excludeId) {
      where.id = { not: excludeId }
    }

    if (type === 'course') {
      const existing = await prisma.course.findFirst({ where })
      return !existing
    } else {
      const existing = await prisma.page.findFirst({ where })
      return !existing
    }
  } catch (error) {
    console.error('Error checking slug uniqueness:', error)
    return false
  }
}