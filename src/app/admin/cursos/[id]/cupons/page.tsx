import { checkAdminRole } from '../../../actions'
import { redirect } from 'next/navigation'
import CouponForm from '@/components/admin/CouponForm'
import DataTable from '@/components/admin/DataTable'
import { ArrowLeft, Plus, Edit, Trash2, Tag, Percent } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { prisma } from '@/lib/prisma'
import { notFound } from 'next/navigation'

async function getCourse(id: string) {
  try {
    const course = await prisma.course.findUnique({
      where: { id },
      select: {
        id: true,
        title: true,
        slug: true
      }
    })

    return course
  } catch (error) {
    console.error('Error fetching course:', error)
    return null
  }
}

async function getCourseCoupons(courseId: string) {
  try {
    const coupons = await prisma.courseCoupon.findMany({
      where: { courseId },
      orderBy: { createdAt: 'desc' }
    })

    return coupons
  } catch (error) {
    console.error('Error fetching coupons:', error)
    return []
  }
}

interface CuponsPageProps {
  params: {
    id: string
  }
}

export default async function CuponsPage({ params }: CuponsPageProps) {
  const roleCheck = await checkAdminRole()
  
  if (!roleCheck.isAdmin) {
    redirect('/admin/unauthorized')
  }

  const course = await getCourse(params.id)
  
  if (!course) {
    notFound()
  }

  const coupons = await getCourseCoupons(params.id)

  const couponColumns = [
    {
      key: 'code',
      label: 'Código'
    },
    {
      key: 'description',
      label: 'Descrição'
    },
    {
      key: 'paymentLink',
      label: 'Link Pagamento'
    },
    {
      key: 'isActive',
      label: 'Status'
    },
    {
      key: 'createdAt',
      label: 'Criado em'
    }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/admin/cursos">
            <Button variant="outline" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Cupons de Desconto</h1>
            <p className="text-gray-600">
              Curso: {course.title}
            </p>
          </div>
        </div>
        <Link href={`/admin/cursos/${course.id}/editar`}>
          <Button variant="outline" size="sm">
            Editar Curso
          </Button>
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center gap-3">
            <Tag className="w-8 h-8 text-blue-600" />
            <div>
              <div className="text-2xl font-bold text-blue-900">{coupons.length}</div>
              <div className="text-sm text-blue-700">Total de Cupons</div>
            </div>
          </div>
        </div>
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <div className="flex items-center gap-3">
            <Percent className="w-8 h-8 text-green-600" />
            <div>
              <div className="text-2xl font-bold text-green-900">
                {coupons.filter(c => c.isActive).length}
              </div>
              <div className="text-sm text-green-700">Cupons Ativos</div>
            </div>
          </div>
        </div>
        <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 text-sm font-bold">
              %
            </div>
            <div>
              <div className="text-2xl font-bold text-purple-900">
                {coupons.reduce((sum, c) => sum + (c.usageCount || 0), 0)}
              </div>
              <div className="text-sm text-purple-700">Total de Usos</div>
            </div>
          </div>
        </div>
      </div>

      {/* Create Coupon Form */}
      <div className="bg-white rounded-lg border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Criar Novo Cupom</h2>
        </div>
        <div className="p-6">
          <CouponForm courseId={params.id} />
        </div>
      </div>

      {/* Coupons Table */}
      <div className="bg-white rounded-lg border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Cupons Existentes</h2>
        </div>
        <DataTable
          data={coupons}
          columns={couponColumns}
          searchable={true}
          searchPlaceholder="Pesquisar cupons..."
          emptyMessage="Nenhum cupom criado ainda"
        />
      </div>
    </div>
  )
}