export const guidingQuestion =
  '¿Cómo podemos integrar las técnicas de estudio y las estrategias de autorregulación académica para fortalecer nuestro aprendizaje autónomo en contextos mediados por tecnologías digitales?'

export const guidingAnswer =
  'Se responde con un ciclo autorregulado: planificar el tiempo y los objetivos SMART, leer críticamente, tomar apuntes Cornell, parafrasear con honestidad y resumir para integrar el conocimiento. Las tecnologías digitales amplían la colaboración y el monitoreo, pero el juicio, la motivación y la metacognición siguen siendo del estudiante.'

export type WeeklyTopicId =
  | 'lectura'
  | 'apuntes'
  | 'parafrasis'
  | 'resumen'
  | 'planificacion'

export type WeeklyTopic = {
  id: WeeklyTopicId
  number: string
  title: string
  detail: string
}

export const weeklyTopics: WeeklyTopic[] = [
  {
    id: 'lectura',
    number: '01',
    title: 'Lectura crítica',
    detail: 'Extrae tesis, evidencia, supuestos y límites.',
  },
  {
    id: 'apuntes',
    number: '02',
    title: 'Toma de apuntes',
    detail: 'Organiza el conocimiento con Cornell.',
  },
  {
    id: 'parafrasis',
    number: '03',
    title: 'Paráfrasis',
    detail: 'Reformula con sentido y cita honesta.',
  },
  {
    id: 'resumen',
    number: '04',
    title: 'Resumen',
    detail: 'Sintetiza y conecta con el proyecto.',
  },
  {
    id: 'planificacion',
    number: '05',
    title: 'Planificación del tiempo y objetivos SMART',
    detail: 'Cierra el ciclo con metas y evidencia.',
  },
]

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
      { key: 'S', word: 'Específico', detail: 'Clasificación en IA.' },
      { key: 'M', word: 'Medible', detail: '2 papers/semana; 8 en 4 semanas.' },
      { key: 'A', word: 'Alcanzable', detail: 'Lunes, jueves y laboratorio.' },
      { key: 'R', word: 'Relevante', detail: 'Marco teórico del proyecto.' },
      { key: 'T', word: 'Temporal', detail: '4 semanas.' },
    ],
  },
  {
    id: 'o2',
    number: '02',
    title: 'Gestión del tiempo',
    objective:
      'Dedicar 3 horas semanales (dos bloques de 90 min: martes y jueves) al estudio autónomo de Python y bases de datos, practicando con datasets reales y completando el 100% de los ejercicios prácticos antes de cada asesoría.',
    accent: {
      gradient: 'from-tech to-emerald',
      text: 'text-teal-700',
      soft: 'bg-emerald/10',
      border: 'border-emerald/25',
    },
    letters: [
      { key: 'S', word: 'Específico', detail: 'Python, bases de datos y datasets reales.' },
      { key: 'M', word: 'Medible', detail: '3 horas semanales en dos bloques de 90 min: martes y jueves.' },
      { key: 'A', word: 'Alcanzable', detail: 'Dos bloques fijos y práctica guiada.' },
      { key: 'R', word: 'Relevante', detail: 'Competencias técnicas núcleo.' },
      { key: 'T', word: 'Temporal', detail: '100% de los ejercicios prácticos antes de cada asesoría.' },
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
      border: 'border-amber/25',
    },
    letters: [
      { key: 'S', word: 'Específico', detail: 'Ficha por fuente.' },
      { key: 'M', word: 'Medible', detail: '1 ficha con cita APA.' },
      { key: 'A', word: 'Alcanzable', detail: 'Flujo de 4 pasos.' },
      { key: 'R', word: 'Relevante', detail: 'Estado del arte sin plagio.' },
      { key: 'T', word: 'Temporal', detail: 'Al cierre del corte.' },
    ],
  },
]

export type ArticleBriefBullet = {
  id: string
  label: string
  text: string
}

export const articleBrief: ArticleBriefBullet[] = [
  {
    id: 'referencia',
    label: 'Referencia',
    text: 'Castrillón, Sarache y Ruiz-Herrera (2020), Formación Universitaria, 13(1), 93–102.',
  },
  {
    id: 'objetivo',
    label: 'Objetivo',
    text: 'Predecir el rendimiento académico de estudiantes de pregrado con técnicas de IA.',
  },
  {
    id: 'metodo',
    label: 'Método',
    text: 'Encuesta de 22 atributos en 4 factores (estudiante, familia, comunidad y universidad); Weka con el árbol de decisión J48 (C4.5); promedios clasificados en 5 categorías (A a E).',
  },
  {
    id: 'muestra',
    label: 'Muestra',
    text: '121 estudiantes de Ingeniería Industrial de una universidad pública de Colombia, calculada sobre 460.',
  },
  {
    id: 'resultado',
    label: 'Resultado',
    text: '91,67 % de aciertos.',
  },
  {
    id: 'factores',
    label: 'Factores clave',
    text: 'Pedagogía (F4g), horarios (F4f), relaciones docente-estudiante (F4d), calidad docente (F4e) y trabajo moderado (F1g).',
  },
  {
    id: 'hallazgo',
    label: 'Hallazgo',
    text: 'Un exceso de confianza en la relación docente-estudiante (F4d por encima de 4) se asocia con rendimiento D.',
  },
  {
    id: 'conclusion',
    label: 'Conclusión de los autores',
    text: 'Pesan más los factores humanos que los recursos materiales.',
  },
  {
    id: 'limites',
    label: 'Límites',
    text: 'Un solo programa y una sola universidad; el ANOVA (Tabla 6) tiene valores en 0,00 y no es informativo, por lo que solo muestra que el resultado se repitió idéntico en las 20 réplicas, no que el modelo esté validado; J48 es un árbol de decisión, aunque el artículo lo menciona junto a clasificadores bayesianos.',
  },
]

export type TechniqueStep = {
  id: string
  step: string
  title: string
}

export type CriticalReadingWork = TechniqueStep & {
  rows: { label: string; text: string }[]
}

export const criticalReadingWork: CriticalReadingWork = {
  id: 'lectura',
  step: '01',
  title: 'Lectura crítica',
  rows: [
    {
      label: 'Tesis',
      text: 'Los factores humanos (pedagogía, horarios, trato docente-estudiante) explican el rendimiento más que los recursos materiales.',
    },
    {
      label: 'Evidencia',
      text: 'Encuesta de 22 atributos a 121 estudiantes de Ingeniería Industrial; árbol J48 en Weka con 91,67 % de aciertos.',
    },
    {
      label: 'Supuestos',
      text: 'Una muestra de un solo programa permite hablar de “factores humanos” en general; los promedios A–E pueden convertirse a números (5 a 1) para correlacionarlos.',
    },
    {
      label: 'Postura crítica',
      text: 'La generalización excede la muestra; el ANOVA (Tabla 6) tiene valores en 0,00 y no es informativo; el 91,67 % se repite idéntico en las 20 réplicas, algo poco habitual que merece revisión; J48 es un árbol de decisión, no un clasificador bayesiano como sugiere el texto.',
    },
  ],
}

export type CornellWork = TechniqueStep & {
  labels: { questions: string; notes: string; summary: string }
  questions: string[]
  notes: string[]
  summary: string
}

export const cornellWork: CornellWork = {
  id: 'cornell',
  step: '02',
  title: 'Apuntes Cornell',
  labels: {
    questions: 'Preguntas clave',
    notes: 'Notas',
    summary: 'Resumen',
  },
  questions: [
    '¿Qué se quería predecir?',
    '¿Con qué método y muestra?',
    '¿Qué factores pesaron más?',
    '¿Qué tan confiable es el 91,67 %?',
  ],
  notes: [
    'Predecir el promedio académico en 5 categorías (A a E).',
    '22 atributos agrupados en 4 factores: estudiante, familia, comunidad y universidad.',
    '121 estudiantes (de 460) de Ingeniería Industrial, universidad pública.',
    'Weka + árbol J48; 91,67 % de aciertos.',
    'Factores clave: F4g pedagogía, F4f horarios, F4d relación docente, F4e calidad docente, F1g trabajo moderado.',
    'F4d por encima de 4 (exceso de confianza) se asocia con nivel D.',
    'ANOVA con ceros: no valida el modelo.',
  ],
  summary:
    'El rendimiento de la muestra se explica sobre todo por factores del aula; la fiabilidad del modelo está por demostrar.',
}

export type ParaphraseWork = TechniqueStep & {
  originalLabel: string
  originalQuote: string
  sourceLabel: string
  source: string
  paraphraseLabel: string
  paraphraseByLabel: string
  paraphrase: string
  changesLabel: string
  changes: string[]
}

export const paraphraseWork: ParaphraseWork = {
  id: 'parafrasis',
  step: '03',
  title: 'Paráfrasis',
  originalLabel: 'Texto original',
  originalQuote:
    '“Los resultados encontrados en este trabajo permiten inferir que un excelente o muy buen promedio académico depende de la dedicación y empeño que los docentes y estudiantes pongan en sus clases, más que de los mismos recursos materiales con que cuente la institución”',
  sourceLabel: 'Fuente citada',
  source: '(Castrillón et al., 2020, p. 100)',
  paraphraseLabel: 'Paráfrasis elaborada',
  paraphraseByLabel: 'Redacción propia',
  paraphrase:
    'De acuerdo con Castrillón et al. (2020), el éxito académico en la educación superior está determinado principalmente por el factor humano, específicamente el compromiso pedagógico de los profesores y la disciplina del alumnado, superando el impacto que pueda tener la infraestructura física o tecnológica de la universidad.',
  changesLabel: 'Qué cambié',
  changes: [
    'reemplacé el fragmento por una redacción propia',
    'reordené la idea: primero el factor humano y luego el material',
    'usé sinónimos como “compromiso pedagógico” y “disciplina”',
    'incluí la cita (Castrillón et al., 2020)',
  ],
}

export type AnalyticalSummaryWork = TechniqueStep & {
  paragraph: string
  originLabel: string
  chips: string[]
}

export const analyticalSummaryWork: AnalyticalSummaryWork = {
  id: 'resumen',
  step: '04',
  title: 'Resumen analítico',
  paragraph:
    'Castrillón, Sarache y Ruiz-Herrera (2020) usaron un árbol de decisión J48 en Weka para predecir el promedio (A–E) de 121 estudiantes de Ingeniería Industrial a partir de 22 atributos. El modelo acertó el 91,67 % de los casos y destacó la pedagogía, los horarios, la relación con los docentes y el trabajo moderado como factores clave; un exceso de confianza con el docente se asoció con rendimiento D. Aunque concluyen que pesan más los factores humanos que los recursos materiales, el estudio cubre un solo programa y su ANOVA no es informativo, por lo que la conclusión debe tomarse como preliminar.',
  originLabel: 'Qué viene de cada etapa',
  chips: [
    'Tesis y evidencia (lectura crítica)',
    'Datos clave (apuntes)',
    'Cautela (postura crítica)',
  ],
}

export type PlanningRow = {
  id: string
  day: string
  time: string
  activity: string
  technique: string
  tools: string
  goal: string
}

export const planningRows: PlanningRow[] = [
  { id: 'lun', day: 'Lunes', time: '4:00 - 5:30 PM', activity: 'Prelectura y lectura crítica de artículos sobre IA educativa', technique: 'Lectura crítica', tools: 'Google Scholar, Miro', goal: 'Objetivo 1' },
  { id: 'mar', day: 'Martes', time: '6:00 - 7:30 PM', activity: 'Estudio autónomo de Python y bases de datos: práctica con datasets', technique: 'Aprendizaje práctico', tools: 'Google Colab', goal: 'Objetivo 2' },
  { id: 'jue', day: 'Jueves', time: '4:00 - 5:30 PM', activity: 'Estudio autónomo de Python y bases de datos: ejercicios prácticos', technique: 'Aprendizaje práctico', tools: 'Google Colab', goal: 'Objetivo 2' },
  { id: 'sab', day: 'Sábado', time: '9:00 - 11:00 AM', activity: 'Apuntes Cornell, paráfrasis y resumen', technique: 'Cornell + escritura académica', tools: 'Google Docs, Miro', goal: 'Objetivos 1 y 3' },
  { id: 'dom', day: 'Domingo', time: '6:00 - 6:30 PM', activity: 'Revisión semanal y ajuste de metas', technique: 'Checklist SMART', tools: 'Google Sheets, Padlet', goal: 'Objetivos 1, 2 y 3' },
]

export const planningSummary = {
  studyTime: '6,5 h de estudio',
  reviewTime: '30 min de revisión',
  weeklyTotal: '7 h/semana',
  objective2:
    'Objetivo 2: 3 horas semanales en dos bloques de 90 min (martes y jueves), practicando con datasets reales y completando el 100% de los ejercicios prácticos antes de cada asesoría.',
  note: 'Si una entrega se cruza, se protege el bloque de lectura y se reduce la práctica de código a 60 min; el domingo se reprograma la semana.',
}

export type QuizQuestion = {
  id: number
  kind: 'Selección múltiple' | 'Falso / verdadero'
  question: string
  hint: string
  options: string[]
  correct: number
  explanation: string
}

export const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    kind: 'Selección múltiple',
    question: '¿Qué precisión alcanzó el modelo?',
    hint: 'Resultado',
    options: ['78,45%', '91,67%', '84,20%', '97,10%'],
    correct: 1,
    explanation:
      'El artículo reporta 91,67 % de aciertos (J48 en Weka). El ANOVA de la Tabla 6 tiene valores en 0,00 y no es informativo; solo muestra que el resultado fue idéntico en las 20 réplicas, no que el modelo esté validado.',
  },
  {
    id: 2,
    kind: 'Selección múltiple',
    question: '¿Qué software y algoritmo se usaron?',
    hint: 'Método',
    options: ['Python y Random Forest', 'Weka y el árbol J48', 'R y regresión logística', 'SPSS y K-means'],
    correct: 1,
    explanation:
      'J48 es un árbol de decisión (implementación de C4.5 en Weka). El artículo lo menciona junto a clasificadores bayesianos, pero J48 no es un clasificador bayesiano. Es un punto a señalar en la lectura crítica.',
  },
  {
    id: 3,
    kind: 'Selección múltiple',
    question: 'Si F4d supera 4, el rendimiento tiende a:',
    hint: 'Hallazgo',
    options: ['Subir al nivel A', 'Mantenerse igual', 'Bajar al nivel D', 'No tener relación'],
    correct: 2,
    explanation: 'F4d > 4 se asocia con bajar al nivel D.',
  },
  {
    id: 4,
    kind: 'Falso / verdadero',
    question: 'Los factores materiales fueron más determinantes que los humanos.',
    hint: 'Conclusión de los autores',
    options: ['Verdadero', 'Falso'],
    correct: 1,
    explanation: 'Falso: pesan más docentes y estudiantes.',
  },
]

export type ChecklistItem = { id: string; label: string }
export type ChecklistGroup = { id: string; title: string; tag: string; items: ChecklistItem[] }

export const smartChecklist: ChecklistGroup[] = [
  {
    id: 'g1',
    title: 'Objetivo 1 - Lectura técnica',
    tag: 'O1',
    items: [
      { id: 'o1-1', label: 'Leí 2 artículos.' },
      { id: 'o1-2', label: 'Apuntes Cornell de cada lectura.' },
      { id: 'o1-3', label: 'Identifiqué método, muestra y hallazgo.' },
    ],
  },
  {
    id: 'g2',
    title: 'Objetivo 2 - Gestión del tiempo',
    tag: 'O2',
    items: [
      { id: 'o2-1', label: 'Completé los dos bloques de 90 min: martes y jueves (3 horas semanales).' },
      { id: 'o2-2', label: 'Resolví el 100% de los ejercicios prácticos antes de cada asesoría.' },
      { id: 'o2-3', label: 'Practiqué con un dataset real.' },
    ],
  },
  {
    id: 'g3',
    title: 'Objetivo 3 - Síntesis académica',
    tag: 'O3',
    items: [
      { id: 'o3-1', label: 'Ficha de síntesis por fuente.' },
      { id: 'o3-2', label: 'Parafraseé sin copiar.' },
      { id: 'o3-3', label: 'Avancé el estado del arte.' },
    ],
  },
]

export const adjustmentChecklist: ChecklistGroup[] = [
  {
    id: 'a1',
    title: 'Plan de ajuste',
    tag: 'Ajuste',
    items: [
      { id: 'aj-1', label: 'Crear 3 entradas del glosario.' },
      { id: 'aj-2', label: 'Reservar 45 min para nivelación.' },
      { id: 'aj-3', label: 'Reproducir Tabla 3 y comparar.' },
    ],
  },
]

export type AiRow = {
  id: string
  tool: string
  prompt: string
  contribution: string
  modification: string
  justification: string
}

export const aiRows: AiRow[] = [
  {
    id: 'r1',
    tool: 'Gemini (Google)',
    prompt:
      'Actúa como un docente universitario experto en autorregulación del aprendizaje. Diseña la estructura de una guía interactiva para la asignatura FISH I: Técnicas de Aprendizaje Autónomo, organizada en tres fases (planificación, ejecución y monitoreo, autoevaluación y ajuste), conectada con un Proyecto Integrador de Ingeniería en Inteligencia Artificial y Ciencia de Datos.',
    contribution: 'Estructura en tres fases y organización de la guía.',
    modification: 'Se contextualizó a Unicauca y al calendario real.',
    justification: 'La propuesta era genérica; faltaban criterios M y T (Doran, 1981).',
  },
  {
    id: 'r2',
    tool: 'Gemini (Google)',
    prompt:
      'Redacta tres objetivos SMART para estudiantes de primer semestre que deben leer dos artículos científicos por semana, practicar Python y bases de datos, y redactar el estado del arte de un Proyecto Integrador. Cada objetivo debe incluir criterio medible, plazo y vínculo explícito con el proyecto.',
    contribution: 'Primera versión de los objetivos SMART.',
    modification: 'Se reescribieron con entregables y plazo de 4 semanas.',
    justification: 'Se exigió evidencia y horizonte temporal (Doran, 1981).',
  },
  {
    id: 'r3',
    tool: 'Gemini (Google)',
    prompt:
      'Propón una matriz semanal de estudio de aproximadamente 6 horas que combine lectura exploratoria, práctica de código, apuntes Cornell y redacción académica, indicando día, hora, técnica, herramienta digital y objetivo SMART asociado.',
    contribution: 'Borrador de la matriz semanal.',
    modification: 'Se ajustaron horarios, herramientas y vínculos.',
    justification: 'Se alineó con la disponibilidad y el ciclo autorregulado (Zimmerman, 2002).',
  },
  {
    id: 'r4',
    tool: 'Claude (Anthropic)',
    prompt: 'Revisa el proyecto, detecta errores de contenido y propone una simplificación para que la guía se revise en menos de 5 minutos.',
    contribution: 'Revisión, errores detectados y plan de simplificación.',
    modification: 'Se corrigieron quiz y se redujo a 5 secciones.',
    justification: 'Contrastado con las Tablas 5 y 6 (Castrillón et al., 2020).',
  },
  {
    id: 'r5',
    tool: 'OpenCode',
    prompt:
      'Actúa como asistente de desarrollo y auditoría técnica: construye la interfaz interactiva en React/Tailwind, corrige los errores lógicos en la evaluación del Mini-Quiz y verifica la coherencia interna de los objetivos SMART antes del despliegue en Vercel.',
    contribution:
      'Interfaz interactiva en React/Tailwind, corrección del Mini-Quiz y auditoría de coherencia SMART.',
    modification:
      'Se aplicaron los ajustes y se verificó la compilación y el lint antes del despliegue en Vercel.',
    justification:
      'La IA aceleró la implementación; el equipo revisó el contenido académico y validó cada cambio.',
  },
]

export type TechResource = {
  id: string
  name: string
  description: string
  url: string
  category: string
}

export const techResources: TechResource[] = [
  {
    id: 'miro',
    name: 'Miro',
    description: 'Mapa visual de los 5 temas y de las relaciones con el proyecto.',
    url: 'https://miro.com/',
    category: 'Organización visual',
  },
  {
    id: 'google-docs',
    name: 'Google Docs',
    description: 'Apuntes Cornell, paráfrasis y resumen con historial de cambios.',
    url: 'https://docs.google.com/',
    category: 'Escritura y colaboración',
  },
  {
    id: 'quizizz',
    name: 'Quizizz',
    description: 'Quiz de comprensión lectora con retroalimentación inmediata.',
    url: 'https://quizizz.com/',
    category: 'Autoevaluación',
  },
  {
    id: 'kahoot',
    name: 'Kahoot!',
    description: 'Repaso gamificado de conceptos y datos clave del artículo.',
    url: 'https://kahoot.com/',
    category: 'Autoevaluación',
  },
  {
    id: 'padlet',
    name: 'Padlet',
    description: 'Muro colaborativo para dudas, acuerdos y ajustes del equipo.',
    url: 'https://padlet.com/',
    category: 'Colaboración',
  },
  {
    id: 'doi',
    name: 'DOI del artículo',
    description: 'Acceso a Castrillón et al. (2020) para verificar citas y datos.',
    url: 'https://doi.org/10.4067/S0718-50062020000100093',
    category: 'Fuente académica',
  },
]

export type TechniqueReflection = {
  id: string
  technique: string
  verdict: string
  evidence: string
  adjustment: string
}

export const techniqueReflections: TechniqueReflection[] = [
  {
    id: 'lectura',
    technique: 'Lectura crítica',
    verdict: 'Muy efectiva',
    evidence: 'Permitió separar la tesis de la evidencia y detectar que el artículo no usa modelos bayesianos.',
    adjustment: 'Mantener las tres pasadas y registrar supuestos antes de parafrasear.',
  },
  {
    id: 'apuntes',
    technique: 'Apuntes Cornell',
    verdict: 'Efectiva',
    evidence: 'Las preguntas clave activaron el recuerdo y el resumen final redujo el material a revisar.',
    adjustment: 'Agregar una columna de dudas para llevarlas a la asesoría.',
  },
  {
    id: 'parafrasis',
    technique: 'Paráfrasis',
    verdict: 'Efectiva con cautela',
    evidence: 'Reformular con citas evitó copiar, pero exigió más tiempo del previsto.',
    adjustment: 'Reservar 20 min por fuente y contrastar la cita con el DOI.',
  },
  {
    id: 'resumen',
    technique: 'Resumen analítico',
    verdict: 'Muy efectiva',
    evidence: 'Integró tesis, datos y límites en un solo párrafo útil para el estado del arte.',
    adjustment: 'Cerrar cada resumen con una implicación para el Proyecto Integrador.',
  },
  {
    id: 'planificacion',
    technique: 'Planificación SMART',
    verdict: 'Sostenible',
    evidence: 'Los bloques de 90 min y la revisión del domingo evitaron acumular entregas.',
    adjustment: 'Proteger el bloque de lectura y reprogramar la práctica si aparece una entrega.',
  },
]

export type Reference = {
  id: string
  text: string
  url?: string
}

export const references: Reference[] = [
  {
    id: 'castrillon',
    text: 'Castrillón, O. D., Sarache, W., & Ruiz-Herrera, S. (2020). Predicción del rendimiento académico por medio de técnicas de inteligencia artificial. Formación Universitaria, 13(1), 93-102. ',
    url: 'https://doi.org/10.4067/S0718-50062020000100093',
  },
  {
    id: 'zimmerman',
    text: 'Zimmerman, B. J. (2002). Becoming a self-regulated learner: An overview. Theory Into Practice, 41(2), 64-70. ',
    url: 'https://doi.org/10.1207/s15430421tip4102_2',
  },
  {
    id: 'doran',
    text: "Doran, G. T. (1981). There's a S.M.A.R.T. way to write management's goals and objectives. Management Review, 70(11), 35-36.",
  },
  {
    id: 'pauk',
    text: 'Pauk, W., & Owens, R. J. Q. (2013). How to study in college (11th ed.). Cengage Learning.',
  },
  {
    id: 'panadero',
    text: 'Panadero, E. (2017). A review of self-regulated learning: Six models and four directions for research. Frontiers in Psychology, 8, 422. ',
    url: 'https://doi.org/10.3389/fpsyg.2017.00422',
  },
]
