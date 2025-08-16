'use client'

import Link from 'next/link'
import DataTable from '@/components/admin/DataTable'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { 
  Edit, 
  Eye, 
  Trash2, 
  BookOpen,
  Tag,
  Clock,
  DollarSign
} from 'lucide-react'

interface Course {
  id: string
  title: string
  slug: string
  courseType: string
  workloadHours: string
  isActive: boolean
  createdAt: string
  priceInfo: any
}

interface CoursesTableProps {
  courses: Course[]
}

export default function CoursesTable({ courses }: CoursesTableProps) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      {/* Search */}
      <div className="p-4 border-b border-gray-200">
        <div className="relative">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400">
            <path d="m21 21-4.34-4.34"></path>
            <circle cx="11" cy="11" r="8"></circle>
          </svg>
          <input
            type="text"
            placeholder="Buscar cursos..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Curso</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tipo</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Carga Horária</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ações</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {courses.map((course) => (
              <tr key={course.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-blue-600" />
                    <div>
                      <div className="font-medium text-gray-900">{course.title}</div>
                      <div className="text-xs text-gray-500">/{course.slug}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <Badge variant="outline" className="capitalize">
                    {course.courseType}
                  </Badge>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center gap-1 text-sm text-gray-600">
                    <Clock className="w-3 h-3" />
                    {course.workloadHours}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <Badge variant={course.isActive ? 'success' : 'secondary'}>
                    {course.isActive ? 'Ativo' : 'Inativo'}
                  </Badge>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center gap-2">
                    <Link href={`/cursos/${course.slug}`} target="_blank">
                      <Button size="sm" variant="outline" className="h-8 w-8 p-0">
                        <Eye className="w-3 h-3" />
                      </Button>
                    </Link>
                    <Link href={`/admin/cursos/${course.id}/editar`}>
                      <Button size="sm" variant="outline" className="h-8 w-8 p-0">
                        <Edit className="w-3 h-3" />
                      </Button>
                    </Link>
                    <Link href={`/admin/cursos/${course.id}/cupons`}>
                      <Button size="sm" variant="outline" className="h-8 w-8 p-0">
                        <Tag className="w-3 h-3" />
                      </Button>
                    </Link>
                    <Button size="sm" variant="outline" className="h-8 w-8 p-0 hover:bg-red-50 hover:border-red-200">
                      <Trash2 className="w-3 h-3 text-red-600" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}