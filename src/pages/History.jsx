import { Send, AlertTriangle, Heart, CheckCircle, Clock, Eye, XCircle, Wifi, RefreshCw } from 'lucide-react'
import { usePythia } from '../services/PythiaContext'
import { interventions as localInterventions } from '../data/mockData'

const typeConfig = {
  material: { icon: Send, label: 'Material Enviado', color: 'text-neon-blue', bg: 'bg-neon-blue/10' },
  alert: { icon: AlertTriangle, label: 'Alerta Generada', color: 'text-neon-pink', bg: 'bg-neon-pink/10' },
  motivational: { icon: Heart, label: 'Mensaje Motivacional', color: 'text-neon-green', bg: 'bg-neon-green/10' },
}

const statusConfig = {
  delivered: { icon: CheckCircle, label: 'Entregado', color: 'text-neon-green' },
  pending_review: { icon: Clock, label: 'Pendiente de Revision', color: 'text-neon-orange' },
  resolved: { icon: Eye, label: 'Resuelto', color: 'text-gray-400' },
}

function mapPythiaExecution(exec) {
  const isLearnFlow = exec.workflow_name?.startsWith('LearnFlow')
  let type = 'material'
  let action = exec.workflow_name
  let student = 'Estudiante'

  if (isLearnFlow) {
    const output = typeof exec.output_data === 'string' ? JSON.parse(exec.output_data || '{}') : (exec.output_data || {})
    const input = typeof exec.input_data === 'string' ? JSON.parse(exec.input_data || '{}') : (exec.input_data || {})
    student = output?.studentName || input?.body?.studentName || 'Estudiante'

    if (exec.workflow_name.includes('Inactividad')) {
      type = 'alert'
      action = output?.reengagementMessage || `Alerta de inactividad - ${output?.riskLevel || 'analisis'} - ${student}`
    } else if (exec.workflow_name.includes('Felicitacion') || exec.workflow_name.includes('Hito')) {
      type = 'motivational'
      action = output?.congratsMessage || `Felicitacion por hito alcanzado - ${student}`
    } else if (exec.workflow_name.includes('Avanzado')) {
      type = 'material'
      action = output?.project?.title ? `Contenido avanzado desbloqueado: ${output.project.title}` : `Contenido avanzado para ${student}`
    } else {
      type = 'material'
      action = output?.analysis || output?.motivationalMessage || `Material de repaso enviado a ${student}`
    }
  }

  return {
    id: exec.id,
    student,
    type,
    action,
    date: exec.started_at,
    flow: exec.workflow_name,
    status: exec.status === 'success' ? 'delivered' : 'pending_review',
    isPythia: true,
    durationMs: exec.duration_ms,
  }
}

export default function History() {
  const { connected, history, loadHistory, refreshAll } = usePythia()

  const pythiaInterventions = (history.items || [])
    .filter(e => e.workflow_name?.startsWith('LearnFlow'))
    .map(mapPythiaExecution)

  const allInterventions = [...pythiaInterventions, ...localInterventions]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Historial de Intervenciones</h1>
          <p className="text-gray-400 text-sm mt-1">Registro de acciones automatizadas enviadas a cada alumno</p>
        </div>
        <button onClick={refreshAll}
          className="flex items-center gap-2 bg-dark-700 border border-dark-500 rounded-xl px-4 py-2 text-sm text-gray-300 hover:border-neon-blue/30 transition-colors">
          <RefreshCw className="w-4 h-4" />
          Actualizar
        </button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-dark-700 border border-neon-blue/20 rounded-2xl p-4 flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-neon-blue/10 flex items-center justify-center">
            <Send className="w-5 h-5 text-neon-blue" />
          </div>
          <div>
            <p className="text-lg font-bold text-white">{allInterventions.filter(i => i.type === 'material').length}</p>
            <p className="text-xs text-gray-400">Materiales Enviados</p>
          </div>
        </div>
        <div className="bg-dark-700 border border-neon-pink/20 rounded-2xl p-4 flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-neon-pink/10 flex items-center justify-center">
            <AlertTriangle className="w-5 h-5 text-neon-pink" />
          </div>
          <div>
            <p className="text-lg font-bold text-white">{allInterventions.filter(i => i.type === 'alert').length}</p>
            <p className="text-xs text-gray-400">Alertas Generadas</p>
          </div>
        </div>
        <div className="bg-dark-700 border border-neon-green/20 rounded-2xl p-4 flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-neon-green/10 flex items-center justify-center">
            <Heart className="w-5 h-5 text-neon-green" />
          </div>
          <div>
            <p className="text-lg font-bold text-white">{allInterventions.filter(i => i.type === 'motivational').length}</p>
            <p className="text-xs text-gray-400">Mensajes Motivacionales</p>
          </div>
        </div>
        {connected && (
          <div className="bg-dark-700 border border-neon-violet/20 rounded-2xl p-4 flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-neon-violet/10 flex items-center justify-center">
              <Wifi className="w-5 h-5 text-neon-violet" />
            </div>
            <div>
              <p className="text-lg font-bold text-white">{pythiaInterventions.length}</p>
              <p className="text-xs text-gray-400">Via Pythia Engine</p>
            </div>
          </div>
        )}
      </div>

      {/* Pythia Executions */}
      {pythiaInterventions.length > 0 && (
        <div className="bg-dark-700 border border-neon-blue/20 rounded-2xl p-5">
          <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
            <Wifi className="w-4 h-4 text-neon-blue" />
            Ejecuciones Pythia en Tiempo Real
          </h3>
          <div className="space-y-1">
            {pythiaInterventions.map(intervention => {
              const type = typeConfig[intervention.type]
              const TypeIcon = type.icon
              return (
                <div key={`pythia-${intervention.id}`} className="flex gap-4 p-4 rounded-xl hover:bg-dark-600/50 transition-colors border border-dark-600">
                  <div className={`w-10 h-10 rounded-xl ${type.bg} flex items-center justify-center shrink-0`}>
                    <TypeIcon className={`w-5 h-5 ${type.color}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-medium text-white">{intervention.student}</span>
                      <span className={`text-xs ${type.color}`}>{type.label}</span>
                      <span className="text-xs bg-neon-blue/10 text-neon-blue px-2 py-0.5 rounded-full">Pythia</span>
                    </div>
                    <p className="text-sm text-gray-300 mb-1 line-clamp-2">{intervention.action}</p>
                    <div className="flex items-center gap-3 text-xs text-gray-500">
                      <span>{intervention.date}</span>
                      <span>|</span>
                      <span>{intervention.flow}</span>
                      {intervention.durationMs && <><span>|</span><span>{intervention.durationMs}ms</span></>}
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {intervention.status === 'delivered' ? (
                      <><CheckCircle className="w-4 h-4 text-neon-green" /><span className="text-xs text-neon-green">OK</span></>
                    ) : (
                      <><XCircle className="w-4 h-4 text-neon-pink" /><span className="text-xs text-neon-pink">Error</span></>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Local History */}
      <div className="bg-dark-700 border border-dark-500 rounded-2xl p-5">
        <h3 className="text-sm font-semibold text-white mb-4">Historial de Intervenciones Locales</h3>
        <div className="space-y-1">
          {localInterventions.map(intervention => {
            const type = typeConfig[intervention.type]
            const status = statusConfig[intervention.status]
            const TypeIcon = type.icon
            const StatusIcon = status.icon
            return (
              <div key={intervention.id} className="flex gap-4 p-4 rounded-xl hover:bg-dark-600/50 transition-colors">
                <div className={`w-10 h-10 rounded-xl ${type.bg} flex items-center justify-center shrink-0`}>
                  <TypeIcon className={`w-5 h-5 ${type.color}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-medium text-white">{intervention.student}</span>
                    <span className={`text-xs ${type.color}`}>{type.label}</span>
                  </div>
                  <p className="text-sm text-gray-300 mb-1">{intervention.action}</p>
                  <div className="flex items-center gap-3 text-xs text-gray-500">
                    <span>{intervention.date}</span>
                    <span>|</span>
                    <span>{intervention.flow}</span>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <StatusIcon className={`w-4 h-4 ${status.color}`} />
                  <span className={`text-xs ${status.color}`}>{status.label}</span>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
