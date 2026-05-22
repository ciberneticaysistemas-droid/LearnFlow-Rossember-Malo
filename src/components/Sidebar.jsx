import { NavLink } from 'react-router-dom'
import { LayoutDashboard, Route, Users, History, Zap, Wifi, WifiOff } from 'lucide-react'
import { usePythia } from '../services/PythiaContext'

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/flows', icon: Route, label: 'Flujos' },
  { to: '/students', icon: Users, label: 'Estudiantes' },
  { to: '/history', icon: History, label: 'Historial' },
]

export default function Sidebar() {
  const { connected, loading } = usePythia()

  return (
    <aside className="w-64 bg-dark-800 border-r border-dark-600 flex flex-col h-screen fixed left-0 top-0">
      <div className="p-6 border-b border-dark-600">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-neon-blue to-neon-violet flex items-center justify-center">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white tracking-tight">LearnFlow</h1>
            <p className="text-xs text-gray-500">Rutas de Aprendizaje</p>
          </div>
        </div>
      </div>

      {/* Pythia Status */}
      <div className="px-4 pt-4">
        <div className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs border ${
          connected
            ? 'bg-neon-green/5 border-neon-green/20 text-neon-green'
            : 'bg-neon-pink/5 border-neon-pink/20 text-neon-pink'
        }`}>
          {loading ? (
            <>
              <div className="w-3 h-3 rounded-full bg-gray-500 animate-pulse"></div>
              <span className="text-gray-400">Conectando a Pythia...</span>
            </>
          ) : connected ? (
            <>
              <Wifi className="w-3 h-3" />
              <span>Pythia Engine conectado</span>
            </>
          ) : (
            <>
              <WifiOff className="w-3 h-3" />
              <span>Pythia desconectado</span>
            </>
          )}
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                isActive
                  ? 'bg-neon-blue/10 text-neon-blue border border-neon-blue/20'
                  : 'text-gray-400 hover:text-white hover:bg-dark-600'
              }`
            }
          >
            <Icon className="w-5 h-5" />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-dark-600">
        <div className="flex items-center gap-3 px-4 py-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-neon-violet to-neon-pink flex items-center justify-center text-xs font-bold text-white">
            JD
          </div>
          <div>
            <p className="text-sm font-medium text-white">Prof. Diaz</p>
            <p className="text-xs text-gray-500">Administrador</p>
          </div>
        </div>
      </div>
    </aside>
  )
}
