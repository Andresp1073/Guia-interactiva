export type SmartLetter = {
  key: 'S' | 'M' | 'A' | 'R' | 'T'
  word: string
  detail: string
}

export type Objective = {
  id: string
  number: string
  title: string
  objective: string
  accent: {
    gradient: string
    text: string
    soft: string
    border: string
  }
  letters: SmartLetter[]
}

export const objectives: Objective[] = [
  {
    id: 'o1',
    number: '01',
    title: 'Lectura técnica',
    objective:
      'Dominar la estructura metodológica de artículos científicos sobre algoritmos de clasificación en IA, analizando 2 papers semanales mediante lectura crítica y apuntes estructurados durante 4 semanas para fundamentar el marco teórico del Proyecto Integrador.',
    accent: {
      gradient: 'from-royal to-tech',
      text: 'text-royal',
      soft: 'bg-royal/10',
      border: 'border-royal/20',
    },
    letters: [
      {
        key: 'S',
        word: 'Específico',
        detail:
          'Dominar la estructura metodológica de artículos sobre algoritmos de clasificación en IA, no "leer más" en general.',
      },
      {
        key: 'M',
        word: 'Medible',
        detail:
          '2 papers semanales con lectura crítica y apuntes estructurados: un total de 8 fuentes en 4 semanas.',
      },
      {
        key: 'A',
        word: 'Alcanzable',
        detail:
          'Se apoya en los bloques de lunes y jueves y en el laboratorio de lectura de esta guía.',
      },
      {
        key: 'R',
        word: 'Relevante',
        detail:
          'Fundamenta directamente el marco teórico del Proyecto Integrador de Ingeniería en IA y Ciencia de Datos.',
      },
      {
        key: 'T',
        word: 'Temporal',
        detail: 'Plazo definido de 4 semanas, con dos lecturas por semana.',
      },
    ],
  },
  {
    id: 'o2',
    number: '02',
    title: 'Gestión del tiempo',
    objective:
      'Dedicar 4.5 horas semanales (bloques de 90 min: martes, jueves y sábados) al estudio autónomo de Python y bases de datos, completando el 100% de ejercicios prácticos antes de cada asesoría.',
    accent: {
      gradient: 'from-tech to-emerald',
      text: 'text-teal-700',
      soft: 'bg-emerald/10',
      border: 'border-emerald/25',
    },
    letters: [
      {
        key: 'S',
        word: 'Específico',
        detail:
          'Estudio autónomo de Python y bases de datos, con ejercicios prácticos concretos.',
      },
      {
        key: 'M',
        word: 'Medible',
        detail:
          '4.5 horas semanales en bloques de 90 minutos (martes, jueves y sábado) y 100% de ejercicios completados.',
      },
      {
        key: 'A',
        word: 'Alcanzable',
        detail:
          'Bloques cortos y distribuidos que se compatibilizan con las demás entregas del semestre.',
      },
      {
        key: 'R',
        word: 'Relevante',
        detail:
          'Las competencias técnicas son el núcleo del sistema inteligente que analizará datos académicos.',
      },
      {
        key: 'T',
        word: 'Temporal',
        detail:
          'Cada bloque se cumple antes de la asesoría correspondiente; el ciclo se repite semanalmente.',
      },
    ],
  },
  {
    id: 'o3',
    number: '03',
    title: 'Síntesis académica',
    objective:
      'Elaborar 1 ficha de síntesis (paráfrasis + resumen analítico) por fuente consultada en Google Docs, redactando el estado del arte del Proyecto Integrador sin plagio al finalizar el corte.',
    accent: {
      gradient: 'from-amber to-royal',
      text: 'text-amber-700',
      soft: 'bg-amber/10',
      border: 'border-amber/30',
    },
    letters: [
      {
        key: 'S',
        word: 'Específico',
        detail:
          'Una ficha de síntesis por fuente consultada, compuesta por paráfrasis y resumen analítico.',
      },
      {
        key: 'M',
        word: 'Medible',
        detail:
          '1 ficha por fuente, almacenada en Google Docs, con cita APA y redacción propia verificable.',
      },
      {
        key: 'A',
        word: 'Alcanzable',
        detail:
          'Se produce con el flujo de 4 pasos del laboratorio y el bloque de redacción del sábado.',
      },
      {
        key: 'R',
        word: 'Relevante',
        detail:
          'Permite redactar el estado del arte del Proyecto Integrador sin plagio y con trazabilidad de fuentes.',
      },
      {
        key: 'T',
        word: 'Temporal',
        detail: 'Al finalizar el corte, con avance acumulado semana a semana.',
      },
    ],
  },
]

export type PlanningRow = {
  id: string
  day: string
  time: string
  activity: string
  technique: string
  tools: string[]
  goal: string
  dot: string
}

export const planningRows: PlanningRow[] = [
  {
    id: 'lun',
    day: 'Lunes',
    time: '4:00 – 5:30 PM',
    activity: 'Búsqueda y prelectura de artículos sobre IA educativa',
    technique: 'Lectura exploratoria',
    tools: ['Google Scholar'],
    goal: 'Objetivo 1',
    dot: 'bg-royal',
  },
  {
    id: 'mar',
    day: 'Martes',
    time: '6:00 – 7:30 PM',
    activity: 'Práctica de código Python / datasets',
    technique: 'Aprendizaje práctico',
    tools: ['Google Colab'],
    goal: 'Objetivo 2',
    dot: 'bg-tech',
  },
  {
    id: 'jue',
    day: 'Jueves',
    time: '4:00 – 5:30 PM',
    activity: 'Lectura crítica profunda y apuntes colaborativos',
    technique: 'Método Cornell',
    tools: ['Miro', 'Google Slides'],
    goal: 'Objetivos 1 y 3',
    dot: 'bg-emerald',
  },
  {
    id: 'sab',
    day: 'Sábado',
    time: '9:00 – 11:00 AM',
    activity: 'Redacción de paráfrasis, resúmenes y monitoreo en equipo',
    technique: 'Google Docs + Checklist',
    tools: ['Google Docs', 'Checklist'],
    goal: 'Objetivos 2 y 3',
    dot: 'bg-amber',
  },
]

export const studyDays = ['Todos', 'Lunes', 'Martes', 'Jueves', 'Sábado']

export type QuizQuestion = {
  id: number
  kind: 'Selección múltiple' | 'Falso / verdadero'
  question: string
  options: string[]
  correct: number
  explanation: string
}

export const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    kind: 'Selección múltiple',
    question: '¿Qué porcentaje de precisión alcanzó el modelo de clasificación del estudio?',
    options: ['78.45%', '91.67%', '84.20%', '97.10%'],
    correct: 1,
    explanation:
      'El artículo reporta una precisión del 91.67%, validada estadísticamente mediante ANOVA. Es una de las métricas clave para valorar la confiabilidad del modelo.',
  },
  {
    id: 2,
    kind: 'Selección múltiple',
    question: '¿Qué software y algoritmo se emplearon para construir los clasificadores?',
    options: [
      'Python y Random Forest',
      'Weka y el árbol de decisión J48',
      'R y regresión logística',
      'SPSS y K-means',
    ],
    correct: 1,
    explanation:
      'Los autores trabajaron con un dataset .arff procesado en Weka y clasificadores bayesianos J48, un árbol de decisión ampliamente usado en minería de datos educativa.',
  },
  {
    id: 3,
    kind: 'Selección múltiple',
    question:
      'Según los hallazgos, cuando el exceso de confianza del docente (F4d) supera el valor 4, el rendimiento tiende a…',
    options: ['Subir al nivel A', 'Mantenerse igual', 'Bajar al nivel D', 'No tener relación alguna'],
    correct: 2,
    explanation:
      'Es el hallazgo contraintuitivo del paper: un exceso de confianza docente (F4d > 4) se asocia con la caída del rendimiento al nivel D. El equilibrio importa más que la intensidad.',
  },
  {
    id: 4,
    kind: 'Falso / verdadero',
    question:
      'Los factores materiales de la institución resultaron más determinantes que los factores humanos.',
    options: ['Verdadero', 'Falso'],
    correct: 1,
    explanation:
      'Falso. La tesis central es que la dedicación de docentes y estudiantes pesa más que los recursos materiales: los factores humanos superan a los materiales.',
  },
]

export type ChecklistItem = { id: string; label: string }
export type ChecklistGroup = { id: string; title: string; tag: string; items: ChecklistItem[] }

export const smartChecklist: ChecklistGroup[] = [
  {
    id: 'g1',
    title: 'Objetivo 1 · Lectura técnica',
    tag: 'O1',
    items: [
      { id: 'o1-1', label: 'Leí 2 artículos científicos con lectura crítica esta semana.' },
      { id: 'o1-2', label: 'Registré apuntes Cornell de cada lectura en Miro / Google Slides.' },
      { id: 'o1-3', label: 'Identifiqué metodología, muestra y hallazgo clave de cada paper.' },
    ],
  },
  {
    id: 'g2',
    title: 'Objetivo 2 · Gestión del tiempo',
    tag: 'O2',
    items: [
      { id: 'o2-1', label: 'Completé los 3 bloques de 90 minutos (martes, jueves y sábado).' },
      { id: 'o2-2', label: 'Resolví el 100% de los ejercicios de Python antes de la asesoría.' },
      { id: 'o2-3', label: 'Practiqué con al menos un dataset real en Google Colab.' },
    ],
  },
  {
    id: 'g3',
    title: 'Objetivo 3 · Síntesis académica',
    tag: 'O3',
    items: [
      { id: 'o3-1', label: 'Elaboré 1 ficha de síntesis por fuente consultada.' },
      { id: 'o3-2', label: 'Redacté la paráfrasis y el resumen analítico sin copiar fragmentos.' },
      { id: 'o3-3', label: 'Avancé en el estado del arte del Proyecto Integrador en Google Docs.' },
    ],
  },
]

export const adjustmentChecklist: ChecklistGroup[] = [
  {
    id: 'a1',
    title: 'Plan de ajuste · Estadística y ML',
    tag: 'Ajuste',
    items: [
      {
        id: 'aj-1',
        label: 'Crear 3 entradas nuevas en el glosario colaborativo de estadística y ML.',
      },
      {
        id: 'aj-2',
        label: 'Reservar 45 minutos del bloque del martes para nivelación estadística.',
      },
      {
        id: 'aj-3',
        label: 'Resolver un ejercicio de ANOVA con los datos del artículo y contrastarlo en equipo.',
      },
      {
        id: 'aj-4',
        label: 'Documentar las dudas matemáticas antes de cada asesoría.',
      },
    ],
  },
]

export type AiPrompt = { id: string; title: string; tag: string; prompt: string }

export const aiPrompts: AiPrompt[] = [
  {
    id: 'p1',
    title: 'Estructura de la guía interactiva',
    tag: 'Gemini · estructuración',
    prompt:
      'Actúa como un docente universitario experto en autorregulación del aprendizaje. Diseña la estructura de una guía interactiva para la asignatura FISH I: Técnicas de Aprendizaje Autónomo, organizada en tres fases (planificación, ejecución y monitoreo, autoevaluación y ajuste), conectada con un Proyecto Integrador de Ingeniería en Inteligencia Artificial y Ciencia de Datos.',
  },
  {
    id: 'p2',
    title: 'Objetivos SMART vinculados al proyecto',
    tag: 'Gemini · redacción',
    prompt:
      'Redacta tres objetivos SMART para estudiantes de primer semestre que deben leer dos artículos científicos por semana, practicar Python y bases de datos, y redactar el estado del arte de un Proyecto Integrador. Cada objetivo debe incluir criterio medible, plazo y vínculo explícito con el proyecto.',
  },
  {
    id: 'p3',
    title: 'Matriz semanal de estudio',
    tag: 'Gemini · planificación',
    prompt:
      'Propón una matriz semanal de estudio de aproximadamente 6 horas que combine lectura exploratoria, práctica de código, apuntes Cornell y redacción académica, indicando día, hora, técnica, herramienta digital y objetivo SMART asociado.',
  },
]

export type AiAdjustment = {
  id: string
  title: string
  before: string
  after: string
  justification: string
  source: string
}

export const aiAdjustments: AiAdjustment[] = [
  {
    id: 'a1',
    title: 'Contextualización',
    before: 'Objetivos genéricos del tipo "mejorar los hábitos de estudio".',
    after:
      'Metas vinculadas al Proyecto Integrador de Unicauca, con entregables medibles y herramientas concretas.',
    justification:
      'Los objetivos iniciales no cumplían los criterios M y T: no indicaban evidencia ni plazo. Se reescribieron con entregables verificables (papers, fichas, ejercicios) y un horizonte de cuatro semanas.',
    source: 'Doran (1981) · criterios SMART',
  },
  {
    id: 'a2',
    title: 'Rigor metodológico',
    before: 'La IA sugería redactar el resumen antes de la lectura crítica.',
    after:
      'Se reordenó el flujo: Lectura crítica → Apuntes Cornell → Paráfrasis → Resumen analítico.',
    justification:
      'El orden propuesto invertía la relación entre comprensión y producción escrita. Se corrigió para que cada producto se apoye en la evidencia de la etapa anterior y no en una lectura superficial.',
    source: 'Pauk y Owens (2013) · toma de apuntes',
  },
  {
    id: 'a3',
    title: 'Contrastación científica',
    before: 'Afirmaciones sobre autorregulación sin respaldo teórico explícito.',
    after:
      'Validación teórica con Zimmerman (2002) y aplicación real sobre Castrillón et al. (2020).',
    justification:
      'Se verificó cada afirmación con la fuente primaria y con la literatura de autorregulación; además, se añadieron citas APA para que cualquier lector pueda rastrear el origen de los datos.',
    source: 'Castrillón et al. (2020) · Zimmerman (2002)',
  },
]
