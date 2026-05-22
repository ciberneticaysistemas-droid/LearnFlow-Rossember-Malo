import { Routes, Route } from 'react-router-dom'
import { PythiaProvider } from './services/PythiaContext'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import FlowBuilder from './pages/FlowBuilder'
import Students from './pages/Students'
import History from './pages/History'

function App() {
  return (
    <PythiaProvider>
      <div className="flex min-h-screen bg-dark-900">
        <Sidebar />
        <main className="flex-1 ml-64 p-8">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/flows" element={<FlowBuilder />} />
            <Route path="/students" element={<Students />} />
            <Route path="/history" element={<History />} />
          </Routes>
        </main>
      </div>
    </PythiaProvider>
  )
}

export default App
