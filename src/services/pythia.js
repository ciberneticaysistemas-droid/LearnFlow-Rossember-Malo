// In dev mode, Vite proxy handles /api and /webhook -> localhost:3001
// In production, set VITE_PYTHIA_URL to your Pythia server
const PYTHIA_URL = import.meta.env.VITE_PYTHIA_URL || ''

async function pythiaFetch(endpoint, options = {}) {
  try {
    const res = await fetch(`${PYTHIA_URL}${endpoint}`, {
      headers: { 'Content-Type': 'application/json', ...options.headers },
      ...options,
    })
    if (!res.ok) throw new Error(`Pythia ${res.status}: ${res.statusText}`)
    return await res.json()
  } catch (err) {
    if (err.message.includes('fetch')) {
      throw new Error('Pythia no disponible. Asegúrate de que esté corriendo en ' + PYTHIA_URL)
    }
    throw err
  }
}

// ── Workflows ────────────────────────────────────────────────────────────────
export async function getWorkflows() {
  return pythiaFetch('/api/workflows')
}

export async function reloadWorkflows() {
  return pythiaFetch('/api/reload')
}

// ── Execute ──────────────────────────────────────────────────────────────────
export async function executeWorkflow(workflowName, inputData, sessionId = null) {
  return pythiaFetch('/api/execute', {
    method: 'POST',
    body: JSON.stringify({ workflowName, inputData, sessionId }),
  })
}

// ── Webhooks (direct execution via webhook path) ─────────────────────────────
export async function triggerWebhook(webhookPath, data) {
  return pythiaFetch(`/webhook/${webhookPath}`, {
    method: 'POST',
    body: JSON.stringify(data),
  })
}

// ── History ──────────────────────────────────────────────────────────────────
export async function getHistory(limit = 50, offset = 0) {
  return pythiaFetch(`/api/history?limit=${limit}&offset=${offset}`)
}

export async function getExecutionDetail(id) {
  return pythiaFetch(`/api/history/${id}`)
}

// ── Stats ────────────────────────────────────────────────────────────────────
export async function getStats() {
  return pythiaFetch('/api/stats')
}

// ── Config ───────────────────────────────────────────────────────────────────
export async function getConfig() {
  return pythiaFetch('/api/config')
}

// ── Generated Nodes ──────────────────────────────────────────────────────────
export async function getNodes() {
  return pythiaFetch('/api/nodes')
}

// ── Connection check ─────────────────────────────────────────────────────────
export async function checkConnection() {
  try {
    const config = await getConfig()
    return { connected: true, projectName: config.projectName }
  } catch {
    return { connected: false, projectName: null }
  }
}

// ── LearnFlow-specific flow triggers ─────────────────────────────────────────

export async function triggerExamSubmitted(studentData) {
  return executeWorkflow('LearnFlow - Repaso por Baja Calificacion', {
    body: {
      studentName: studentData.name,
      courseName: studentData.course,
      examName: studentData.examName || 'Evaluación General',
      grade: studentData.grade,
      wrongAnswers: studentData.wrongAnswers || 'No especificadas',
    },
  })
}

export async function triggerInactivityAlert(studentData) {
  return executeWorkflow('LearnFlow - Alerta de Inactividad', {
    body: {
      studentName: studentData.name,
      courseName: studentData.course,
      daysInactive: studentData.daysInactive,
      consecutiveLowGrades: studentData.consecutiveLowGrades || 0,
      lastActiveDate: studentData.lastActive,
      progress: studentData.progress,
    },
  })
}

export async function triggerMilestoneReached(studentData) {
  return executeWorkflow('LearnFlow - Felicitacion por Hito', {
    body: {
      studentName: studentData.name,
      courseName: studentData.course,
      moduleName: studentData.moduleName || 'Módulo completado',
      grade: studentData.grade,
      progress: studentData.progress,
      completedModules: studentData.completedModules || 1,
      totalModules: studentData.totalModules || 10,
    },
  })
}

export async function triggerAdvancedContent(studentData) {
  return executeWorkflow('LearnFlow - Contenido Avanzado para Excelentes', {
    body: {
      studentName: studentData.name,
      courseName: studentData.course,
      examName: studentData.examName || 'Evaluación',
      grade: studentData.grade,
      topicsExcelled: studentData.topicsExcelled || 'Temas generales del curso',
    },
  })
}
