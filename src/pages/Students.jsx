import { Search, Play, Loader2, CheckCircle, XCircle, Zap, AlertTriangle, Heart } from 'lucide-react'
import { useState } from 'react'
import { students } from '../data/mockData'
import { usePythia } from '../services/PythiaContext'

const statusConfig = {
  active: { label: 'Activo', color: 'bg-neon-green/20 text-neon-green border-neon-green/30' },
  inactive: { label: 'Inactivo', color: 'bg-gray-500/20 text-gray-400 border-gray-500/30' },
  at_risk: { label: 'En Riesgo', color: 'bg-neon-pink/20 text-neon-pink border-neon-pink/30' },
}

function GradeBar({ grade }) {
  const color = grade >= 90 ? 'bg-neon-green' : grade >= 70 ? 'bg-neon-blue' : grade >= 50 ? 'bg-neon-orange' : 'bg-neon-pink'
  return (
    <div className="flex items-center gap-2">
      <div className="w-20 h-2 bg-dark-600 rounded-full overflow-hidden">
        <div className={`h-full ${color} rounded-full`} style={{ width: `${grade}%` }}></div>
      </div>
      <span className="text-xs text-gray-400">{grade}%</span>
    </div>
  )
}

export default function Students() {
  const { connected, triggerExamSubmitted, triggerInactivityAlert, triggerMilestoneReached, triggerAdvancedContent, refreshAll } = usePythia()
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')
  const [executingId, setExecutingId] = useState(null)
  const [executingAction, setExecutingAction] = useState(null)
  const [actionResults, setActionResults] = useState({})

  const filtered = students.filter(s => {
    const matchSearch = s.name.toLowerCase().includes(search.toLowerCase()) || s.course.toLowerCase().includes(search.toLowerCase())
    const matchFilter = filter === 'all' || s.status === filter
    return matchSearch && matchFilter
  })

  async function handleAction(student, actionType) {
    if (!connected) return
    setExecutingId(student.id)
    setExecutingAction(actionType)
    try {
      let result
      switch (actionType) {
        case 'exam':
          result = await triggerExamSubmitted({
            name: student.name, course: student.course, grade: student.grade,
            examName: 'Evaluacion Reciente',
            wrongAnswers: 'Areas con bajo rendimiento detectadas automaticamente',
          })
          break
        case 'inactivity':
          result = await triggerInactivityAlert({
            name: student.name, course: student.course,
            daysInactive: Math.max(5, Math.floor((Date.now() - new Date(student.lastActive).getTime()) / 86400000)),
            consecutiveLowGrades: student.grade < 70 ? 3 : 0,
            lastActive: student.lastActive, progress: student.progress,
          })
          break
        case 'milestone':
          result = await triggerMilestoneReached({
            name: student.name, course: student.course, grade: student.grade,
            moduleName: 'Modulo actual', progress: student.progress,
          })
          break
        case 'advanced':
          result = await triggerAdvancedContent({
            name: student.name, course: student.course, grade: student.grade,
            examName: 'Examen reciente', topicsExcelled: 'Temas principales del curso',
          })
          break
      }
      setActionResults(prev => ({ ...prev, [student.id]: { success: result?.success, action: actionType } }))
      await refreshAll()
    } catch (e) {
      setActionResults(prev => ({ ...prev, [student.id]: { success: false, error: e.message, action: actionType } }))
    } finally {
      setExecutingId(null)
      setExecutingAction(null)
    }
  }

  function getRecommendedAction(student) {
    if (student.status === 'at_risk' || student.status === 'inactive') return 'inactivity'
    if (student.grade < 70) return 'exam'
    if (student.grade >= 90) return 'advanced'
    return 'milestone'
  }

  const actionLabels = {
    exam: { label: 'Repaso', icon: Zap, color: 'text-neon-blue hover:bg-neon-blue/10' },
    inactivity: { label: 'Alerta', icon: AlertTriangle, color: 'text-neon-pink hover:bg-neon-pink/10' },
    milestone: { label: 'Felicitar', icon: Heart, color: 'text-neon-green hover:bg-neon-green/10' },
    advanced: { label: 'Avanzado', icon: Zap, color: 'text-neon-violet hover:bg-neon-violet/10' },
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Estudiantes</h1>
        <p className="text-gray-400 text-sm mt-1">Gestiona y ejecuta flujos Pythia por alumno</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <input type="text" value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Buscar por nombre o curso..."
            className="w-full bg-dark-700 border border-dark-500 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-gray-600 focus:outline-none focus:border-neon-blue/50" />
        </div>
        <div className="flex gap-2">
          {[{ key: 'all', label: 'Todos' }, { key: 'active', label: 'Activos' }, { key: 'at_risk', label: 'En Riesgo' }, { key: 'inactive', label: 'Inactivos' }].map(f => (
            <button key={f.key} onClick={() => setFilter(f.key)}
              className={`px-4 py-2 rounded-xl text-xs font-medium border transition-all ${
                filter === f.key ? 'bg-neon-blue/10 border-neon-blue/30 text-neon-blue' : 'bg-dark-700 border-dark-500 text-gray-400 hover:border-gray-400'
              }`}>
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Students Table */}
      <div className="bg-dark-700 border border-dark-500 rounded-2xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-dark-500">
              <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3">Estudiante</th>
              <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3">Curso</th>
              <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3">Progreso</th>
              <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3">Calificacion</th>
              <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3">Estado</th>
              <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3">Ultima Actividad</th>
              {connected && <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3">Pythia</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-dark-600">
            {filtered.map(student => {
              const status = statusConfig[student.status]
              const isExecuting = executingId === student.id
              const result = actionResults[student.id]
              const recommended = getRecommendedAction(student)
              const recAction = actionLabels[recommended]
              const RecIcon = recAction.icon

              return (
                <tr key={student.id} className="hover:bg-dark-600/50 transition-colors">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-neon-blue to-neon-violet flex items-center justify-center text-xs font-bold text-white">
                        {student.avatar}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-white">{student.name}</p>
                        <p className="text-xs text-gray-500">{student.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-sm text-gray-300">{student.course}</td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-2 bg-dark-500 rounded-full overflow-hidden">
                        <div className="h-full bg-neon-blue rounded-full" style={{ width: `${student.progress}%` }}></div>
                      </div>
                      <span className="text-xs text-gray-400">{student.progress}%</span>
                    </div>
                  </td>
                  <td className="px-5 py-4"><GradeBar grade={student.grade} /></td>
                  <td className="px-5 py-4">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium border ${status.color}`}>{status.label}</span>
                  </td>
                  <td className="px-5 py-4 text-sm text-gray-400">{student.lastActive}</td>
                  {connected && (
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-1">
                        {isExecuting ? (
                          <div className="flex items-center gap-1 text-neon-blue">
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span className="text-xs">Ejecutando...</span>
                          </div>
                        ) : result ? (
                          <div className="flex items-center gap-1">
                            {result.success ? (
                              <CheckCircle className="w-4 h-4 text-neon-green" />
                            ) : (
                              <XCircle className="w-4 h-4 text-neon-pink" />
                            )}
                            <button onClick={() => handleAction(student, recommended)}
                              className={`p-1.5 rounded-lg text-xs transition-colors ${recAction.color}`}
                              title={`Ejecutar: ${recAction.label}`}>
                              <RecIcon className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ) : (
                          <button onClick={() => handleAction(student, recommended)}
                            className={`flex items-center gap-1 p-1.5 rounded-lg text-xs transition-colors ${recAction.color}`}
                            title={`Ejecutar: ${recAction.label}`}>
                            <RecIcon className="w-3.5 h-3.5" />
                            <span>{recAction.label}</span>
                          </button>
                        )}
                      </div>
                    </td>
                  )}
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
