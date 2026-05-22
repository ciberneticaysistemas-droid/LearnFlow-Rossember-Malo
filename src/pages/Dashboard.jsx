import { Users, UserCheck, AlertTriangle, Target, Activity, Zap, CheckCircle, Clock } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area } from 'recharts'
import StatCard from '../components/StatCard'
import FlowCard from '../components/FlowCard'
import { usePythia } from '../services/PythiaContext'
import { dashboardStats, weeklyActivity, gradeDistribution, flows as localFlows } from '../data/mockData'

export default function Dashboard() {
  const { connected, workflows, stats, history } = usePythia()

  const learnFlowWorkflows = workflows.filter(w => w.name.startsWith('LearnFlow'))
  const recentExecutions = history.items?.slice(0, 5) || []

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Centro de Control</h1>
          <p className="text-gray-400 text-sm mt-1">Rendimiento general de tus estudiantes</p>
        </div>
        <div className="flex items-center gap-3">
          {connected && stats && (
            <div className="flex items-center gap-2 bg-dark-700 border border-neon-violet/20 rounded-xl px-4 py-2">
              <Activity className="w-4 h-4 text-neon-violet" />
              <span className="text-sm text-gray-300">
                {stats.totalExecutions || 0} ejecuciones | {stats.successRate || 0}% exito
              </span>
            </div>
          )}
          <div className="flex items-center gap-2 bg-dark-700 border border-dark-500 rounded-xl px-4 py-2">
            <div className={`w-2 h-2 rounded-full ${connected ? 'bg-neon-green animate-pulse' : 'bg-neon-pink'}`}></div>
            <span className="text-sm text-gray-300">
              {connected ? `${learnFlowWorkflows.length} flujos Pythia` : 'Pythia offline'}
            </span>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Users} label="Total Estudiantes" value={dashboardStats.totalStudents} color="blue" />
        <StatCard icon={UserCheck} label="Estudiantes Activos" value={dashboardStats.activeStudents} trend="+2 esta semana" color="green" />
        <StatCard icon={AlertTriangle} label="En Riesgo" value={dashboardStats.atRiskStudents} color="pink" />
        <StatCard icon={Target} label="Tasa de Retenci\u00f3n" value={`${dashboardStats.retentionRate}%`} color="violet" />
      </div>

      {/* Pythia Engine Stats */}
      {connected && stats && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-dark-700 border border-neon-blue/20 rounded-2xl p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-neon-blue/10 flex items-center justify-center">
              <Zap className="w-5 h-5 text-neon-blue" />
            </div>
            <div>
              <p className="text-lg font-bold text-white">{stats.totalExecutions || 0}</p>
              <p className="text-xs text-gray-400">Ejecuciones Pythia</p>
            </div>
          </div>
          <div className="bg-dark-700 border border-neon-green/20 rounded-2xl p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-neon-green/10 flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-neon-green" />
            </div>
            <div>
              <p className="text-lg font-bold text-white">{stats.successRate || 0}%</p>
              <p className="text-xs text-gray-400">Tasa de Exito</p>
            </div>
          </div>
          <div className="bg-dark-700 border border-neon-violet/20 rounded-2xl p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-neon-violet/10 flex items-center justify-center">
              <Clock className="w-5 h-5 text-neon-violet" />
            </div>
            <div>
              <p className="text-lg font-bold text-white">{stats.avgDurationMs ? `${(stats.avgDurationMs / 1000).toFixed(1)}s` : '—'}</p>
              <p className="text-xs text-gray-400">Tiempo Promedio</p>
            </div>
          </div>
          <div className="bg-dark-700 border border-neon-orange/20 rounded-2xl p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-neon-orange/10 flex items-center justify-center">
              <Activity className="w-5 h-5 text-neon-orange" />
            </div>
            <div>
              <p className="text-lg font-bold text-white">{stats.generatedNodesTotal || 0}</p>
              <p className="text-xs text-gray-400">Nodos Generados IA</p>
            </div>
          </div>
        </div>
      )}

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 bg-dark-700 border border-dark-500 rounded-2xl p-5">
          <h3 className="text-sm font-semibold text-white mb-4">Actividad Semanal</h3>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={weeklyActivity}>
              <defs>
                <linearGradient id="colorActive" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00d4ff" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#00d4ff" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorSubmissions" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#2e3046" />
              <XAxis dataKey="day" stroke="#6b7280" fontSize={12} />
              <YAxis stroke="#6b7280" fontSize={12} />
              <Tooltip contentStyle={{ background: '#1a1b26', border: '1px solid #2e3046', borderRadius: '12px' }} labelStyle={{ color: '#fff' }} />
              <Area type="monotone" dataKey="active" stroke="#00d4ff" fillOpacity={1} fill="url(#colorActive)" name="Activos" />
              <Area type="monotone" dataKey="submissions" stroke="#8b5cf6" fillOpacity={1} fill="url(#colorSubmissions)" name="Entregas" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-dark-700 border border-dark-500 rounded-2xl p-5">
          <h3 className="text-sm font-semibold text-white mb-4">Distribuci\u00f3n de Calificaciones</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={gradeDistribution} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="count" nameKey="range">
                {gradeDistribution.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ background: '#1a1b26', border: '1px solid #2e3046', borderRadius: '12px' }} labelStyle={{ color: '#fff' }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-2 gap-2 mt-2">
            {gradeDistribution.map((g) => (
              <div key={g.range} className="flex items-center gap-2 text-xs">
                <div className="w-2.5 h-2.5 rounded-full" style={{ background: g.color }}></div>
                <span className="text-gray-400">{g.range}%: {g.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Pythia Executions */}
      {connected && recentExecutions.length > 0 && (
        <div className="bg-dark-700 border border-dark-500 rounded-2xl p-5">
          <h3 className="text-sm font-semibold text-white mb-4">Ejecuciones Recientes de Pythia</h3>
          <div className="space-y-2">
            {recentExecutions.map((exec, i) => (
              <div key={exec.id || i} className="flex items-center justify-between p-3 rounded-xl bg-dark-800 border border-dark-600">
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${exec.status === 'success' ? 'bg-neon-green' : 'bg-neon-pink'}`}></div>
                  <span className="text-sm text-white">{exec.workflow_name}</span>
                </div>
                <div className="flex items-center gap-4 text-xs text-gray-500">
                  <span>{exec.duration_ms}ms</span>
                  <span>{exec.started_at}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Active Flows (local) */}
      <div>
        <h3 className="text-sm font-semibold text-white mb-4">Flujos Configurados</h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {localFlows.filter(f => f.active).map(flow => (
            <FlowCard key={flow.id} flow={flow} />
          ))}
        </div>
      </div>
    </div>
  )
}
