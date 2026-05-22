import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import * as pythia from './pythia'

const PythiaContext = createContext(null)

export function PythiaProvider({ children }) {
  const [connected, setConnected] = useState(false)
  const [loading, setLoading] = useState(true)
  const [workflows, setWorkflows] = useState([])
  const [stats, setStats] = useState(null)
  const [history, setHistory] = useState({ items: [], total: 0 })
  const [error, setError] = useState(null)

  const checkConnection = useCallback(async () => {
    try {
      const result = await pythia.checkConnection()
      setConnected(result.connected)
      setError(null)
      return result.connected
    } catch {
      setConnected(false)
      return false
    }
  }, [])

  const loadWorkflows = useCallback(async () => {
    try {
      const wfs = await pythia.getWorkflows()
      setWorkflows(wfs)
      return wfs
    } catch (e) {
      setError(e.message)
      return []
    }
  }, [])

  const loadStats = useCallback(async () => {
    try {
      const s = await pythia.getStats()
      setStats(s)
      return s
    } catch {
      return null
    }
  }, [])

  const loadHistory = useCallback(async (limit = 50) => {
    try {
      const h = await pythia.getHistory(limit)
      setHistory(h)
      return h
    } catch {
      return { items: [], total: 0 }
    }
  }, [])

  const refreshAll = useCallback(async () => {
    setLoading(true)
    const isConnected = await checkConnection()
    if (isConnected) {
      await Promise.all([loadWorkflows(), loadStats(), loadHistory()])
    }
    setLoading(false)
  }, [checkConnection, loadWorkflows, loadStats, loadHistory])

  useEffect(() => {
    refreshAll()
    const interval = setInterval(refreshAll, 30000)
    return () => clearInterval(interval)
  }, [refreshAll])

  const executeFlow = useCallback(async (workflowName, inputData) => {
    try {
      const result = await pythia.executeWorkflow(workflowName, inputData)
      await Promise.all([loadStats(), loadHistory()])
      return result
    } catch (e) {
      setError(e.message)
      throw e
    }
  }, [loadStats, loadHistory])

  return (
    <PythiaContext.Provider value={{
      connected, loading, workflows, stats, history, error,
      executeFlow, refreshAll, loadHistory, loadStats,
      triggerExamSubmitted: pythia.triggerExamSubmitted,
      triggerInactivityAlert: pythia.triggerInactivityAlert,
      triggerMilestoneReached: pythia.triggerMilestoneReached,
      triggerAdvancedContent: pythia.triggerAdvancedContent,
    }}>
      {children}
    </PythiaContext.Provider>
  )
}

export function usePythia() {
  const ctx = useContext(PythiaContext)
  if (!ctx) throw new Error('usePythia must be used within PythiaProvider')
  return ctx
}
