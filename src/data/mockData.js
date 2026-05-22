export const students = [
  { id: 1, name: 'Ana García', email: 'ana.garcia@email.com', avatar: 'AG', course: 'Desarrollo Web Full Stack', progress: 85, lastActive: '2026-05-20', status: 'active', grade: 92 },
  { id: 2, name: 'Carlos López', email: 'carlos.lopez@email.com', avatar: 'CL', course: 'Desarrollo Web Full Stack', progress: 45, lastActive: '2026-05-14', status: 'inactive', grade: 58 },
  { id: 3, name: 'María Rodríguez', email: 'maria.rod@email.com', avatar: 'MR', course: 'Diseño UX/UI', progress: 72, lastActive: '2026-05-21', status: 'active', grade: 78 },
  { id: 4, name: 'Pedro Sánchez', email: 'pedro.s@email.com', avatar: 'PS', course: 'Data Science', progress: 95, lastActive: '2026-05-21', status: 'active', grade: 96 },
  { id: 5, name: 'Laura Martínez', email: 'laura.m@email.com', avatar: 'LM', course: 'Desarrollo Web Full Stack', progress: 30, lastActive: '2026-05-10', status: 'at_risk', grade: 42 },
  { id: 6, name: 'Diego Hernández', email: 'diego.h@email.com', avatar: 'DH', course: 'Data Science', progress: 68, lastActive: '2026-05-19', status: 'active', grade: 74 },
  { id: 7, name: 'Sofía Torres', email: 'sofia.t@email.com', avatar: 'ST', course: 'Diseño UX/UI', progress: 90, lastActive: '2026-05-21', status: 'active', grade: 94 },
  { id: 8, name: 'Andrés Ruiz', email: 'andres.r@email.com', avatar: 'AR', course: 'Desarrollo Web Full Stack', progress: 55, lastActive: '2026-05-08', status: 'at_risk', grade: 61 },
]

export const courses = [
  { id: 1, name: 'Desarrollo Web Full Stack', students: 4, modules: 12, completionRate: 54 },
  { id: 2, name: 'Diseño UX/UI', students: 2, modules: 8, completionRate: 81 },
  { id: 3, name: 'Data Science', students: 2, modules: 10, completionRate: 82 },
]

export const flows = [
  {
    id: 1,
    name: 'Repaso Automático por Baja Calificación',
    active: true,
    trigger: { type: 'exam_submitted', label: 'Examen Entregado' },
    processor: { type: 'adaptive_router', label: 'Enrutador Adaptativo', condition: 'Calificación < 70%' },
    action: { type: 'send_material', label: 'Envío de Material de Repaso' },
    executions: 23,
    lastRun: '2026-05-21 09:30',
  },
  {
    id: 2,
    name: 'Alerta de Inactividad Estudiantil',
    active: true,
    trigger: { type: 'inactivity', label: 'Inactividad > 5 días' },
    processor: { type: 'ai_feedback', label: 'Generador de Retroalimentación IA' },
    action: { type: 'rescue_alert', label: 'Alerta de Rescate Docente' },
    executions: 8,
    lastRun: '2026-05-20 14:15',
  },
  {
    id: 3,
    name: 'Felicitación por Hito Alcanzado',
    active: true,
    trigger: { type: 'milestone', label: 'Hito Alcanzado' },
    processor: { type: 'ai_feedback', label: 'Generador Motivacional IA' },
    action: { type: 'motivational_message', label: 'Mensaje Motivacional' },
    executions: 15,
    lastRun: '2026-05-21 11:00',
  },
  {
    id: 4,
    name: 'Contenido Avanzado para Excelentes',
    active: false,
    trigger: { type: 'exam_submitted', label: 'Examen Entregado' },
    processor: { type: 'adaptive_router', label: 'Enrutador Adaptativo', condition: 'Calificación > 90%' },
    action: { type: 'send_material', label: 'Desbloquear Contenido Avanzado' },
    executions: 7,
    lastRun: '2026-05-19 16:45',
  },
]

export const interventions = [
  { id: 1, student: 'Carlos López', type: 'material', action: 'Enviado: PDF "Fundamentos de JavaScript" + Video tutorial arrays', date: '2026-05-20 10:30', flow: 'Repaso Automático por Baja Calificación', status: 'delivered' },
  { id: 2, student: 'Laura Martínez', type: 'alert', action: 'Alerta Roja generada - 11 días sin actividad + 3 calificaciones bajas consecutivas', date: '2026-05-20 14:15', flow: 'Alerta de Inactividad Estudiantil', status: 'pending_review' },
  { id: 3, student: 'Ana García', type: 'motivational', action: 'Mensaje enviado: "¡Felicidades Ana! Has completado el módulo de React con 92%. ¡Sigue así!"', date: '2026-05-20 09:00', flow: 'Felicitación por Hito Alcanzado', status: 'delivered' },
  { id: 4, student: 'Pedro Sánchez', type: 'material', action: 'Desbloqueado: Proyecto avanzado "ML Pipeline en Producción"', date: '2026-05-19 16:45', flow: 'Contenido Avanzado para Excelentes', status: 'delivered' },
  { id: 5, student: 'Andrés Ruiz', type: 'alert', action: 'Alerta Naranja generada - 13 días sin actividad', date: '2026-05-19 08:00', flow: 'Alerta de Inactividad Estudiantil', status: 'resolved' },
  { id: 6, student: 'Diego Hernández', type: 'material', action: 'Enviado: Ejercicios de repaso "Estadística Descriptiva"', date: '2026-05-18 11:20', flow: 'Repaso Automático por Baja Calificación', status: 'delivered' },
  { id: 7, student: 'Sofía Torres', type: 'motivational', action: 'Mensaje enviado: "¡Increíble Sofía! Módulo de Prototipado completado con 94%. Eres inspiración."', date: '2026-05-18 09:30', flow: 'Felicitación por Hito Alcanzado', status: 'delivered' },
  { id: 8, student: 'Carlos López', type: 'motivational', action: 'Mensaje de reenganche: "Carlos, tu curso te espera. ¡Cada día cuenta para alcanzar tu meta!"', date: '2026-05-17 10:00', flow: 'Alerta de Inactividad Estudiantil', status: 'delivered' },
  { id: 9, student: 'María Rodríguez', type: 'material', action: 'Enviado: Video "Principios de Diseño Visual" + Quiz interactivo', date: '2026-05-17 14:00', flow: 'Repaso Automático por Baja Calificación', status: 'delivered' },
  { id: 10, student: 'Laura Martínez', type: 'material', action: 'Enviado: PDF "HTML & CSS desde cero" + 5 ejercicios prácticos', date: '2026-05-15 09:00', flow: 'Repaso Automático por Baja Calificación', status: 'delivered' },
]

export const dashboardStats = {
  totalStudents: 8,
  activeStudents: 5,
  atRiskStudents: 2,
  inactiveStudents: 1,
  avgGrade: 74,
  flowsActive: 3,
  interventionsThisWeek: 10,
  retentionRate: 87,
}

export const weeklyActivity = [
  { day: 'Lun', active: 6, submissions: 3 },
  { day: 'Mar', active: 7, submissions: 5 },
  { day: 'Mié', active: 5, submissions: 2 },
  { day: 'Jue', active: 8, submissions: 4 },
  { day: 'Vie', active: 6, submissions: 6 },
  { day: 'Sáb', active: 3, submissions: 1 },
  { day: 'Dom', active: 2, submissions: 0 },
]

export const gradeDistribution = [
  { range: '0-50', count: 1, color: '#ff006e' },
  { range: '51-70', count: 2, color: '#ff8c00' },
  { range: '71-90', count: 3, color: '#00d4ff' },
  { range: '91-100', count: 2, color: '#39ff14' },
]
