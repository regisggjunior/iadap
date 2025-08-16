import { Suspense } from 'react'
import { getDashboardStats, checkAdminRole } from '../actions'
import StatsCard from '@/components/admin/StatsCard'
import DataTable from '@/components/admin/DataTable'
import { 
  BookOpen, 
  Users, 
  FileText, 
  Tag, 
  TrendingUp, 
  Clock,
  Eye,
  Calendar
} from 'lucide-react'

export default async function DashboardPage() {
  const roleCheck = await checkAdminRole()
  const stats = await getDashboardStats()

  const recentActivities = [
    {
      id: 1,
      action: 'Curso criado',
      item: 'JavaScript Avançado',
      user: 'Admin',
      timestamp: '2 horas atrás'
    },
    {
      id: 2,
      action: 'Página publicada',
      item: 'Sobre Nós',
      user: 'Admin',
      timestamp: '1 dia atrás'
    },
    {
      id: 3,
      action: 'Cupom ativado',
      item: 'DESCONTO20',
      user: 'Admin',
      timestamp: '2 dias atrás'
    }
  ]

  const activityColumns = [
    {
      key: 'action',
      label: 'Ação',
    },
    {
      key: 'item',
      label: 'Item',
    },
    {
      key: 'user',
      label: 'Usuário',
    },
    {
      key: 'timestamp',
      label: 'Quando',
    }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600">
            Bem-vindo de volta, {roleCheck.profile?.name || roleCheck.user?.email}!
          </p>
        </div>
        <div className="text-sm text-gray-500">
          Última atualização: {new Date().toLocaleString('pt-BR')}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total de Cursos"
          value={stats.courses.total}
          description={`${stats.courses.active} ativos`}
          icon={BookOpen}
          color="blue"
          trend={{ value: 12, type: 'increase' }}
        />
        
        <StatsCard
          title="Cupons Ativos"
          value={stats.coupons.active}
          description={`${stats.coupons.total} no total`}
          icon={Tag}
          color="green"
          trend={{ value: 8, type: 'increase' }}
        />
        
        <StatsCard
          title="Páginas"
          value={stats.pages.published}
          description={`${stats.pages.total} criadas`}
          icon={FileText}
          color="purple"
          trend={{ value: 0, type: 'neutral' }}
        />
        
        <StatsCard
          title="Visualizações"
          value="2.4K"
          description="Este mês"
          icon={Eye}
          color="indigo"
          trend={{ value: 15, type: 'increase' }}
        />
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activities */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-gray-900">Atividade Recente</h2>
          <DataTable
            data={recentActivities}
            columns={activityColumns}
            emptyMessage="Nenhuma atividade recente"
          />
        </div>

        {/* Quick Actions */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-gray-900">Ações Rápidas</h2>
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="grid grid-cols-1 gap-4">
              <button className="flex items-center gap-3 p-4 text-left border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-colors">
                <BookOpen className="w-6 h-6 text-blue-600" />
                <div>
                  <div className="font-medium text-gray-900">Novo Curso</div>
                  <div className="text-sm text-gray-600">Criar um curso do zero</div>
                </div>
              </button>
              
              <button className="flex items-center gap-3 p-4 text-left border border-gray-200 rounded-lg hover:border-green-300 hover:bg-green-50 transition-colors">
                <FileText className="w-6 h-6 text-green-600" />
                <div>
                  <div className="font-medium text-gray-900">Nova Página</div>
                  <div className="text-sm text-gray-600">Criar página customizada</div>
                </div>
              </button>
              
              <button className="flex items-center gap-3 p-4 text-left border border-gray-200 rounded-lg hover:border-purple-300 hover:bg-purple-50 transition-colors">
                <Tag className="w-6 h-6 text-purple-600" />
                <div>
                  <div className="font-medium text-gray-900">Cupom de Desconto</div>
                  <div className="text-sm text-gray-600">Criar promoção</div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* System Status */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Status do Sistema</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <span className="text-sm text-gray-700">
              <strong>Website:</strong> Online
            </span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <span className="text-sm text-gray-700">
              <strong>Database:</strong> Conectado
            </span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <span className="text-sm text-gray-700">
              <strong>Backup:</strong> Atualizado
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}