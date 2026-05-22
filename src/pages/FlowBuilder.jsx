import { useState } from 'react'
import { Plus, Zap, AlertTriangle, Heart, Brain, Send, ArrowRight, Save, Play, Loader2, CheckCircle, XCircle, Wifi, WifiOff } from 'lucide-react'
import { usePythia } from '../services/PythiaContext'
import { flows as localFlows, students } from '../data/mockData'
import FlowCard from '../components/FlowCard'

const triggers = [
  { id: 'exam_submitted', label: 'Examen/Cuestionario Entregado', icon: Zap, description: 'Se activa cuando un estudiante envia sus respuestas', workflow: 'LearnFlow - Repaso por Baja Calificacion' },
  { id: 'inactivity', label: 'Inactividad del Estudiante', icon: AlertTriangle, description: 'Se activa tras 5+ dias sin actividad', workflow: 'LearnFlow - Alerta de Inactividad' },
  { id: 'milestone', label: 'Hito Alcanzado', icon: Heart, description: 'Se activa al completar un modulo con exito', workflow: 'LearnFlow - Felicitacion por Hito' },
  { id: 'advanced', label: 'Contenido Avanzado', icon: Zap, description: 'Se activa con calificacion > 90%', workflow: 'LearnFlow - Contenido Avanzado para Excelentes' },
]

const processors = [
  { id: 'adaptive_router', label: 'Enrutador Adaptativo de Contenido', icon: Brain, description: 'Selecciona recursos segun la calificacion obtenida' },
  { id: 'ai_feedback', label: 'Generador de Retroalimentacion IA', icon: Brain, description: 'Analiza respuestas y genera sugerencias personalizadas via Pythia' },
]

const actions = [
  { id: 'send_material', label: 'Envio de Material Personalizado', icon: Send, description: 'Entrega recursos dinamicos al estudiante' },
  { id: 'rescue_alert', label: 'Alerta de Rescate Docente', icon: AlertTriangle, description: 'Genera alerta roja en el panel del profesor' },
  { id: 'motivational_message', label: 'Mensaje Motivacional Automatico', icon: Heart, description: 'Envia notificacion inspiradora al estudiante' },
]

function BlockSelector({ items, selected, onSelect, color }) {
  const colorStyles = {
    blue: { activeBg: 'bg-neon-blue/20', border: 'border-neon-blue/30', text: 'text-neon-blue' },
    violet: { activeBg: 'bg-neon-violet/20', border: 'border-neon-violet/30', text: 'text-neon-violet' },
    green: { activeBg: 'bg-neon-green/20', border: 'border-neon-green/30', text: 'text-neon-green' },
  }
  const style = colorStyles[color]

  return (
    <div className="space-y-2">
      {items.map(item => {
        const Icon = item.icon
        const isSelected = selected === item.id
        return (
          <button key={item.id} onClick={() => onSelect(item.id)}
            className={`w-full flex items-center gap-3 p-3 rounded-xl border transition-all text-left ${
              isSelected ? `${style.activeBg} ${style.border} ${style.text}` : 'bg-dark-700 border-dark-500 text-gray-400 hover:border-gray-500'
            }`}>
            <Icon className="w-5 h-5 shrink-0" />
            <div>
              <p className={`text-sm font-medium ${isSelected ? style.text : 'text-white'}`}>{item.label}</p>
              <p className="text-xs text-gray-500 mt-0.5">{item.description}</p>
            </div>
          </button>
        )
      })}
    </div>
  )
}

function ExecutionPanel({ result, executing, error }) {
  if (executing) {
    return (
      <div className="bg-dark-800 border border-neon-blue/20 rounded-2xl p-5 mt-4">
        <div className="flex items-center gap-3">
          <Loader2 className="w-5 h-5 text-neon-blue animate-spin" />
          <span className="text-sm text-neon-blue">Ejecutando flujo en Pythia Engine...</span>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="bg-dark-800 border border-neon-pink/20 rounded-2xl p-5 mt-4">
        <div className="flex items-center gap-3 mb-3">
          <XCircle className="w-5 h-5 text-neon-pink" />
          <span className="text-sm font-medium text-neon-pink">Error de ejecucion</span>
        </div>
        <p className="text-sm text-gray-400">{error}</p>
      </div>
    )
  }

  if (!result) return null

  return (
    <div className="bg-dark-800 border border-neon-green/20 rounded-2xl p-5 mt-4">
      <div className="flex items-center gap-3 mb-3">
        <CheckCircle className="w-5 h-5 text-neon-green" />
        <span className="text-sm font-medium text-neon-green">Flujo ejecutado exitosamente via Pythia</span>
      </div>

      {/* Result details */}
      {result.result && (
        <div className="space-y-3 mt-3">
          {result.result.type && (
            <div className="text-xs text-gray-400">
              Tipo: <span className="text-white">{result.result.type}</span>
            </div>
          )}
          {result.result.analysis && (
            <div className="bg-dark-700 rounded-xl p-3">
              <p className="text-xs text-neon-blue font-medium mb-1">Analisis IA:</p>
              <p className="text-sm text-gray-300">{result.result.analysis}</p>
            </div>
          )}
          {result.result.motivationalMessage && (
            <div className="bg-dark-700 rounded-xl p-3">
              <p className="text-xs text-neon-green font-medium mb-1">Mensaje Motivacional:</p>
              <p className="text-sm text-gray-300">{result.result.motivationalMessage}</p>
            </div>
          )}
          {result.result.congratsMessage && (
            <div className="bg-dark-700 rounded-xl p-3">
              <p className="text-xs text-neon-green font-medium mb-1">Felicitacion:</p>
              <p className="text-sm text-gray-300">{result.result.congratsMessage}</p>
            </div>
          )}
          {result.result.resources?.length > 0 && (
            <div className="bg-dark-700 rounded-xl p-3">
              <p className="text-xs text-neon-violet font-medium mb-2">Recursos Asignados:</p>
              {result.result.resources.map((r, i) => (
                <div key={i} className="flex items-center gap-2 text-sm text-gray-300 mb-1">
                  <span className="text-neon-blue">•</span>
                  <span className="font-medium">{r.title}</span>
                  <span className="text-gray-500">({r.type})</span>
                </div>
              ))}
            </div>
          )}
          {result.result.unlockedResources?.length > 0 && (
            <div className="bg-dark-700 rounded-xl p-3">
              <p className="text-xs text-neon-violet font-medium mb-2">Contenido Desbloqueado:</p>
              {result.result.unlockedResources.map((r, i) => (
                <div key={i} className="flex items-center gap-2 text-sm text-gray-300 mb-1">
                  <span className="text-neon-green">•</span>
                  <span className="font-medium">{r.title}</span>
                </div>
              ))}
            </div>
          )}
          {result.result.actionPlan?.length > 0 && (
            <div className="bg-dark-700 rounded-xl p-3">
              <p className="text-xs text-neon-orange font-medium mb-2">Plan de Accion:</p>
              {result.result.actionPlan.map((step, i) => (
                <div key={i} className="text-sm text-gray-300 mb-1">
                  <span className="text-neon-orange font-medium">Paso {step.step || i + 1}:</span> {step.description}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Logs */}
      {result.logs?.length > 0 && (
        <details className="mt-3">
          <summary className="text-xs text-gray-500 cursor-pointer hover:text-gray-300">
            Ver logs de Pythia ({result.logs.length} entradas)
          </summary>
          <div className="mt-2 bg-dark-900 rounded-lg p-3 max-h-48 overflow-y-auto font-mono text-xs">
            {result.logs.map((log, i) => (
              <div key={i} className={`mb-1 ${
                log.type === 'error' ? 'text-neon-pink' :
                log.type === 'success' ? 'text-neon-green' :
                log.type === 'warn' ? 'text-neon-orange' :
                'text-gray-400'
              }`}>
                <span className="text-gray-600">[{log.time}]</span> {log.msg}
              </div>
            ))}
          </div>
        </details>
      )}
    </div>
  )
}

export default function FlowBuilder() {
  const { connected, workflows, triggerExamSubmitted, triggerInactivityAlert, triggerMilestoneReached, triggerAdvancedContent, refreshAll } = usePythia()
  const [showCreator, setShowCreator] = useState(false)
  const [selectedTrigger, setSelectedTrigger] = useState(null)
  const [selectedProcessor, setSelectedProcessor] = useState(null)
  const [selectedAction, setSelectedAction] = useState(null)
  const [flowName, setFlowName] = useState('')
  const [selectedStudent, setSelectedStudent] = useState(students[0])
  const [executing, setExecuting] = useState(false)
  const [execResult, setExecResult] = useState(null)
  const [execError, setExecError] = useState(null)
  const [testGrade, setTestGrade] = useState(55)

  const learnFlowWorkflows = workflows.filter(w => w.name.startsWith('LearnFlow'))
  const canSave = selectedTrigger && selectedProcessor && selectedAction && flowName
  const canExecute = connected && selectedTrigger

  async function handleExecute() {
    if (!canExecute) return
    setExecuting(true)
    setExecResult(null)
    setExecError(null)
    try {
      let result
      const student = { ...selectedStudent, grade: testGrade }
      switch (selectedTrigger) {
        case 'exam_submitted':
          result = await triggerExamSubmitted({
            name: student.name, course: student.course, grade: student.grade,
            examName: 'Evaluacion de prueba', wrongAnswers: 'Pregunta 3: Closures en JS, Pregunta 7: Promesas async/await'
          })
          break
        case 'inactivity':
          result = await triggerInactivityAlert({
            name: student.name, course: student.course,
            daysInactive: Math.max(5, Math.floor((Date.now() - new Date(student.lastActive).getTime()) / 86400000)),
            consecutiveLowGrades: student.grade < 70 ? 2 : 0,
            lastActive: student.lastActive, progress: student.progress,
          })
          break
        case 'milestone':
          result = await triggerMilestoneReached({
            name: student.name, course: student.course, grade: student.grade,
            moduleName: 'Modulo de React Avanzado', progress: student.progress,
            completedModules: Math.floor(student.progress / 10), totalModules: 10,
          })
          break
        case 'advanced':
          result = await triggerAdvancedContent({
            name: student.name, course: student.course, grade: student.grade,
            examName: 'Examen Final', topicsExcelled: 'React Hooks, State Management, API Integration',
          })
          break
      }
      setExecResult(result)
      await refreshAll()
    } catch (e) {
      setExecError(e.message)
    } finally {
      setExecuting(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Creador de Flujos</h1>
          <p className="text-gray-400 text-sm mt-1">Disena rutas de aprendizaje automatizadas con Pythia Engine</p>
        </div>
        <button onClick={() => setShowCreator(!showCreator)}
          className="flex items-center gap-2 bg-gradient-to-r from-neon-blue to-neon-violet text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:opacity-90 transition-opacity">
          <Plus className="w-4 h-4" />
          Nuevo Flujo
        </button>
      </div>

      {/* Pythia Workflows detected */}
      {connected && learnFlowWorkflows.length > 0 && (
        <div className="bg-dark-700 border border-neon-blue/20 rounded-2xl p-4">
          <div className="flex items-center gap-2 mb-3">
            <Wifi className="w-4 h-4 text-neon-blue" />
            <span className="text-sm font-medium text-white">Workflows detectados en Pythia Engine</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {learnFlowWorkflows.map((wf, i) => (
              <div key={i} className="flex items-center gap-3 bg-dark-800 border border-dark-600 rounded-xl p-3">
                <Zap className="w-4 h-4 text-neon-green" />
                <div>
                  <p className="text-sm text-white">{wf.name}</p>
                  <p className="text-xs text-gray-500">{wf.nodeCount} nodos | Trigger: {wf.triggerType} | Webhook: /{wf.webhookPath}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Flow Creator */}
      {showCreator && (
        <div className="bg-dark-700 border border-dark-500 rounded-2xl p-6">
          <div className="mb-5">
            <label className="text-sm text-gray-400 mb-2 block">Nombre del Flujo</label>
            <input type="text" value={flowName} onChange={e => setFlowName(e.target.value)}
              placeholder="Ej: Repaso automatico para calificaciones bajas"
              className="w-full bg-dark-800 border border-dark-500 rounded-xl px-4 py-3 text-white text-sm placeholder:text-gray-600 focus:outline-none focus:border-neon-blue/50" />
          </div>

          {/* Visual Path Preview */}
          <div className="flex items-center gap-3 mb-6 py-4 px-4 bg-dark-800 rounded-xl border border-dark-600">
            <div className={`px-4 py-2 rounded-lg text-xs font-medium border ${selectedTrigger ? 'bg-neon-blue/10 border-neon-blue/30 text-neon-blue' : 'bg-dark-600 border-dark-500 text-gray-500'}`}>
              {selectedTrigger ? triggers.find(t => t.id === selectedTrigger)?.label : 'Selecciona Gatillo'}
            </div>
            <ArrowRight className="w-5 h-5 text-gray-600 flow-pulse shrink-0" />
            <div className={`px-4 py-2 rounded-lg text-xs font-medium border ${selectedProcessor ? 'bg-neon-violet/10 border-neon-violet/30 text-neon-violet' : 'bg-dark-600 border-dark-500 text-gray-500'}`}>
              {selectedProcessor ? processors.find(p => p.id === selectedProcessor)?.label : 'Selecciona Procesador'}
            </div>
            <ArrowRight className="w-5 h-5 text-gray-600 flow-pulse shrink-0" />
            <div className={`px-4 py-2 rounded-lg text-xs font-medium border ${selectedAction ? 'bg-neon-green/10 border-neon-green/30 text-neon-green' : 'bg-dark-600 border-dark-500 text-gray-500'}`}>
              {selectedAction ? actions.find(a => a.id === selectedAction)?.label : 'Selecciona Accion'}
            </div>
          </div>

          {/* Block Selectors */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h4 className="text-xs uppercase tracking-wider text-neon-blue font-semibold mb-3">Gatillo (Trigger)</h4>
              <BlockSelector items={triggers} selected={selectedTrigger} onSelect={setSelectedTrigger} color="blue" />
            </div>
            <div>
              <h4 className="text-xs uppercase tracking-wider text-neon-violet font-semibold mb-3">Procesador (Logica / IA)</h4>
              <BlockSelector items={processors} selected={selectedProcessor} onSelect={setSelectedProcessor} color="violet" />
            </div>
            <div>
              <h4 className="text-xs uppercase tracking-wider text-neon-green font-semibold mb-3">Accion de Salida</h4>
              <BlockSelector items={actions} selected={selectedAction} onSelect={setSelectedAction} color="green" />
            </div>
          </div>

          {/* Test Execution Panel */}
          {connected && selectedTrigger && (
            <div className="mt-6 bg-dark-800 border border-dark-600 rounded-xl p-4">
              <h4 className="text-xs uppercase tracking-wider text-neon-orange font-semibold mb-3">Probar Flujo con Pythia</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div>
                  <label className="text-xs text-gray-400 mb-1 block">Estudiante</label>
                  <select value={selectedStudent.id} onChange={e => setSelectedStudent(students.find(s => s.id === Number(e.target.value)))}
                    className="w-full bg-dark-700 border border-dark-500 rounded-lg px-3 py-2 text-sm text-white focus:outline-none">
                    {students.map(s => <option key={s.id} value={s.id}>{s.name} ({s.course})</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs text-gray-400 mb-1 block">Calificacion de prueba: {testGrade}%</label>
                  <input type="range" min="0" max="100" value={testGrade} onChange={e => setTestGrade(Number(e.target.value))}
                    className="w-full accent-neon-blue" />
                </div>
                <div className="flex items-end">
                  <button onClick={handleExecute} disabled={executing}
                    className="flex items-center gap-2 bg-gradient-to-r from-neon-orange/80 to-neon-pink/80 text-white px-5 py-2 rounded-xl text-sm font-medium hover:opacity-90 transition-opacity disabled:opacity-50">
                    {executing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
                    Ejecutar en Pythia
                  </button>
                </div>
              </div>
            </div>
          )}

          <ExecutionPanel result={execResult} executing={executing} error={execError} />

          {/* Save Button */}
          <div className="mt-6 flex justify-end gap-3">
            <button disabled={!canSave}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-medium transition-all ${
                canSave ? 'bg-gradient-to-r from-neon-green/80 to-neon-blue/80 text-white hover:opacity-90' : 'bg-dark-600 text-gray-600 cursor-not-allowed'
              }`}>
              <Save className="w-4 h-4" />
              Guardar Flujo
            </button>
          </div>
        </div>
      )}

      {/* Existing Flows */}
      <div>
        <h3 className="text-sm font-semibold text-white mb-4">Flujos Configurados ({localFlows.length})</h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {localFlows.map(flow => <FlowCard key={flow.id} flow={flow} />)}
        </div>
      </div>
    </div>
  )
}
