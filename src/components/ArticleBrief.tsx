import { BookOpen, ExternalLink } from 'lucide-react'
import { articleBrief } from '../data/content'

export function ArticleBrief() {
  return (
    <article className="overflow-hidden rounded-3xl border border-navy/10 bg-white shadow-lift">
      <header className="relative overflow-hidden bg-ink p-5 text-white sm:p-6">
        <div
          aria-hidden="true"
          className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-tech/15 blur-2xl"
        />
        <div className="relative flex items-start gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-tech/15 text-aqua">
            <BookOpen className="h-5 w-5" />
          </span>
          <div className="min-w-0">
            <p className="text-[0.62rem] font-bold uppercase tracking-[0.2em] text-aqua">
              Lectura de apoyo · Fase 2
            </p>
            <h3 className="mt-1 font-display text-xl font-bold text-balance sm:text-2xl">
              El artículo en 1 minuto
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
              Lo esencial para responder el quiz, redactado con palabras propias.
            </p>
          </div>
        </div>
      </header>

      <ul className="grid gap-3 p-5 sm:p-6 lg:grid-cols-2">
        {articleBrief.map((item) => (
          <li
            key={item.id}
            className={`flex items-start gap-2.5 rounded-2xl border border-navy/5 bg-smoke/70 p-3 ${
              item.id === 'limites' ? 'lg:col-span-2' : ''
            }`}
          >
            <span
              aria-hidden="true"
              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-tech"
            />
            <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
              <span className="font-bold text-ink">{item.label}:</span> {item.text}
            </p>
          </li>
        ))}
      </ul>

      <div className="border-t border-navy/5 bg-smoke/60 px-5 py-3 sm:px-6">
        <a
          href="https://doi.org/10.4067/S0718-50062020000100093"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-royal underline decoration-royal/25 underline-offset-4 transition hover:text-navy"
        >
          Consultar fuente primaria
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </article>
  )
}
