import { ArrowRight, Play, Pause, Zap, Brain, Send, AlertTriangle, Heart } from 'lucide-react'

const triggerIcons = {
  exam_submitted: Zap,
  inactivity: AlertTriangle,
  milestone: Heart,
}

const actionIcons = {
  send_material: Send,
  rescue_alert: AlertTriangle,
  motivational_message: Heart,
}

export default function FlowCard({ flow }) {
  const TriggerIcon = triggerIcons[flow.trigger.type] || Zap
  const ActionIcon = actionIcons[flow.action.type] || Send

  return (
    <div className="bg-dark-700 border border-dark-500 rounded-2xl p-5 card-hover">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-white">{flow.name}</h3>
        <button className={`w-8 h-8 rounded-lg flex items-center justify-center ${flow.active ? 'bg-neon-green/20 text-neon-green' : 'bg-dark-500 text-gray-500'}`}>
          {flow.active ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
        </button>
      </div>

      <div className="flex items-center gap-2 mb-4">
        <div className="flex items-center gap-2 bg-neon-blue/10 border border-neon-blue/20 rounded-lg px-3 py-2 text-xs">
          <TriggerIcon className="w-3.5 h-3.5 text-neon-blue" />
          <span className="text-neon-blue font-medium">{flow.trigger.label}</span>
        </div>
        <ArrowRight className="w-4 h-4 text-gray-600 flow-pulse" />
        <div className="flex items-center gap-2 bg-neon-violet/10 border border-neon-violet/20 rounded-lg px-3 py-2 text-xs">
          <Brain className="w-3.5 h-3.5 text-neon-violet" />
          <span className="text-neon-violet font-medium">{flow.processor.label}</span>
        </div>
        <ArrowRight className="w-4 h-4 text-gray-600 flow-pulse" />
        <div className="flex items-center gap-2 bg-neon-green/10 border border-neon-green/20 rounded-lg px-3 py-2 text-xs">
          <ActionIcon className="w-3.5 h-3.5 text-neon-green" />
          <span className="text-neon-green font-medium">{flow.action.label}</span>
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-gray-500">
        <span>{flow.executions} ejecuciones</span>
        <span>Último: {flow.lastRun}</span>
      </div>
    </div>
  )
}
