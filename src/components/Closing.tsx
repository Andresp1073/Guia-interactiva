import {
  ArrowUpRight,
  BookMarked,
  GraduationCap,
  MessageSquareQuote,
  Quote,
  Sparkles,
  Users,
} from 'lucide-react'
import { Reveal } from './Reveal'
import { PhaseNav } from './PhaseNav'

const takeaways = [
  { id: 't1', label: 'Planificar', detail: 'Diagnóstico + SMART + tiempo' },
  { id: 't2', label: 'Ejecutar y monitorear', detail: 'Lectura, escritura y quiz' },
  { id: 't3', label: 'Evaluar y ajustar', detail: 'Evidencia + acciones' },
]

export function Closing() {
  return (
    <>
      <section id="cierre" className="relative scroll-mt-24 bg-smoke py-16 sm:py-20">
        <div className="container-page">
          <Reveal>
            <header className="max-w-3xl">
              <span className="kicker">
                <MessageSquareQuote className="h-3.5 w-3.5" />
                Cierre · Semana 2
              </span>
              <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-ink text-balance sm:text-4xl">
                Una respuesta que se practica, no solo se escribe
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
                La pregunta orientadora nos acompañó durante toda la guía. Esta es la respuesta que
                construimos como equipo, sustentada en la experiencia de la semana y en la evidencia
                consultada.
              </p>
            </header>
          </Reveal>

          <Reveal delay={80}>
            <div className="relative mt-8 overflow-hidden rounded-3xl border border-navy/10 bg-white p-6 shadow-lift sm:p-8 lg:p-10">
              <div className="absolute left-0 top-0 h-full w-1.5 bg-gradient-to-b from-tech via-royal to-emerald" />
              <Quote className="absolute right-6 top-6 h-16 w-16 text-navy/[0.05]" />
              <p className="text-[0.62rem] font-bold uppercase tracking-[0.18em] text-tech">
                Respuesta integradora
              </p>
              <div className="mt-4 space-y-4 text-sm leading-7 text-slate-700 sm:text-base sm:leading-8">
                <p>
                  Integrar las técnicas de estudio con las estrategias de autorregulación académica
                  significa convertir el aprendizaje en un ciclo deliberado: <strong>planificar</strong>{' '}
                  con objetivos SMART, <strong>ejecutar</strong> con técnicas concretas —lectura
                  crítica, apuntes Cornell, paráfrasis y resumen analítico— y{' '}
                  <strong>monitorear</strong> con instrumentos visibles (quiz, checklists, registros)
                  para autoevaluar y ajustar. En contextos mediados por tecnologías digitales, las
                  herramientas amplían el alcance, pero no sustituyen la cognición, la metacognición
                  ni la motivación del estudiante.
                </p>
                <p>
                  La evidencia de Castrillón et al. (2020) —un 91.67% de precisión al predecir el
                  rendimiento a partir de factores humanos— y el marco de Zimmerman (2002) coinciden:
                  el estudiante autorregulado no depende de la suerte ni solo de los recursos; decide,
                  supervisa y corrige. Aplicado a nuestro Proyecto Integrador{' '}
                  <em>“Sistema inteligente para analizar datos académicos de estudiantes”</em>, esto
                  implica leer con criterio, programar con propósito y documentar cada decisión para
                  construir un estado del arte propio, ético y sin plagio.
                </p>
              </div>

              <div className="mt-7 grid gap-3 border-t border-navy/5 pt-6 sm:grid-cols-3">
                {takeaways.map((item, index) => (
                  <div key={item.id} className="flex items-start gap-2.5">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-navy font-display text-[0.6rem] font-extrabold text-white">
                      {index + 1}
                    </span>
                    <div>
                      <p className="text-xs font-bold text-ink">{item.label}</p>
                      <p className="text-[0.7rem] leading-relaxed text-slate-500">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="mt-14">
            <Reveal>
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-navy/5 text-navy">
                  <BookMarked className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[0.62rem] font-bold uppercase tracking-[0.18em] text-slate-400">
                    Bibliografía
                  </p>
                  <h3 className="font-display text-xl font-extrabold text-ink">Referencias · APA 7</h3>
                </div>
              </div>
            </Reveal>

            <div className="mt-5 space-y-3">
              <Reveal>
                <article className="rounded-2xl border border-navy/10 bg-white p-5 shadow-sm">
                  <p className="hanging-indent text-sm leading-7 text-slate-600">
                    Castrillón, O. D., Sarache, W., &amp; Ruiz-Herrera, S. (2020). Predicción del
                    rendimiento académico por medio de técnicas de inteligencia artificial.{' '}
                    <em>Formación Universitaria</em>, <em>13</em>(1), 93–102.{' '}
                    <a
                      href="https://doi.org/10.4067/S0718-50062020000100093"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-underline font-medium text-royal"
                    >
                      https://doi.org/10.4067/S0718-50062020000100093
                    </a>
                  </p>
                </article>
              </Reveal>
              <Reveal delay={60}>
                <article className="rounded-2xl border border-navy/10 bg-white p-5 shadow-sm">
                  <p className="hanging-indent text-sm leading-7 text-slate-600">
                    Zimmerman, B. J. (2002). Becoming a self-regulated learner: An overview.{' '}
                    <em>Theory Into Practice</em>, <em>41</em>(2), 64–70.{' '}
                    <a
                      href="https://doi.org/10.1207/s15430421tip4102_2"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-underline font-medium text-royal"
                    >
                      https://doi.org/10.1207/s15430421tip4102_2
                    </a>
                  </p>
                </article>
              </Reveal>
              <Reveal delay={90}>
                <article className="rounded-2xl border border-navy/10 bg-white p-5 shadow-sm">
                  <p className="hanging-indent text-sm leading-7 text-slate-600">
                    Doran, G. T. (1981). There&apos;s a S.M.A.R.T. way to write management&apos;s
                    goals and objectives. <em>Management Review</em>, <em>70</em>(11), 35–36.
                  </p>
                </article>
              </Reveal>
              <Reveal delay={120}>
                <article className="rounded-2xl border border-navy/10 bg-white p-5 shadow-sm">
                  <p className="hanging-indent text-sm leading-7 text-slate-600">
                    Pauk, W., &amp; Owens, R. J. Q. (2013).{' '}
                    <em>How to study in college</em> (11th ed.). Cengage Learning.
                  </p>
                </article>
              </Reveal>
              <Reveal delay={150}>
                <article className="rounded-2xl border border-navy/10 bg-white p-5 shadow-sm">
                  <p className="hanging-indent text-sm leading-7 text-slate-600">
                    Panadero, E. (2017). A review of self-regulated learning: Six models and four
                    directions for research. <em>Frontiers in Psychology</em>, <em>8</em>, 422.{' '}
                    <a
                      href="https://doi.org/10.3389/fpsyg.2017.00422"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-underline font-medium text-royal"
                    >
                      https://doi.org/10.3389/fpsyg.2017.00422
                    </a>
                  </p>
                </article>
              </Reveal>
            </div>

            <Reveal>
              <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-tech/25 bg-tech/[0.05] p-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm leading-relaxed text-slate-600">
                  <span className="font-semibold text-ink">¿Quieres repasar el proceso?</span> Vuelve
                  al laboratorio o revisa los prompts que hicieron posible esta guía.
                </p>
                <div className="flex flex-wrap gap-2">
                  <a
                    href="#fase-2"
                    className="inline-flex items-center gap-1.5 rounded-full border border-navy/15 bg-white px-4 py-2 text-xs font-semibold text-navy transition hover:border-tech"
                  >
                    Volver al laboratorio
                  </a>
                  <a
                    href="#ia"
                    className="inline-flex items-center gap-1.5 rounded-full bg-navy px-4 py-2 text-xs font-semibold text-white transition hover:bg-royal"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    Ver transparencia IA
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal>
              <PhaseNav
                prev={{ to: 'ia', label: 'Uso crítico y responsable de la IA' }}
                className="mt-10"
              />
            </Reveal>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-ink py-10 text-white">
        <div className="container-page">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
            <div className="max-w-md">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-tech via-royal to-navy text-white">
                  <GraduationCap className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-display text-sm font-extrabold">Guía Interactiva de Autorregulación Académica</p>
                  <p className="text-[0.65rem] uppercase tracking-[0.16em] text-slate-400">
                    FISH I · Semana 2 · 2026
                  </p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-400">
                Universidad del Cauca — Programa de Ingeniería en Inteligencia Artificial y Ciencia
                de Datos. Asignatura FISH I: Técnicas de Aprendizaje Autónomo.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <p className="flex items-center gap-1.5 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-slate-400">
                  <Users className="h-3.5 w-3.5" />
                  Autores
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-200">
                  Andrés Mauricio Peña Guasca
                </p>
              </div>
              <div>
                <p className="text-[0.62rem] font-bold uppercase tracking-[0.16em] text-slate-400">
                  Proyecto Integrador
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-200">
                  Sistema inteligente para analizar datos académicos de estudiantes
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-5 text-[0.7rem] text-slate-500 sm:flex-row sm:items-center sm:justify-between">
            <p>Guía académica interactiva · Contenido elaborado por los autores.</p>
            <a
              href="#inicio"
              className="inline-flex w-fit items-center gap-1.5 font-semibold text-slate-300 transition hover:text-aqua"
            >
              Volver al inicio
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </footer>
    </>
  )
}
