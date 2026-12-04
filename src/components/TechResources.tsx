import { ExternalLink, Link2 } from 'lucide-react'
import { techResources } from '../data/content'

export function TechResources() {
  return (
    <div className="rounded-3xl border border-navy/10 bg-white p-5 shadow-soft sm:p-6">
      <div className="flex items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-royal/10 text-royal">
          <Link2 className="h-5 w-5" />
        </span>
        <div>
          <h3 className="font-display text-lg font-bold text-ink">Herramientas TIC y fuente</h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-500">
            Enlaces funcionales para ejecutar la semana y verificar el artículo.
          </p>
        </div>
      </div>

      <div className="mt-4 grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
        {techResources.map((resource) => (
          <a
            key={resource.id}
            href={resource.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col rounded-2xl border border-navy/10 bg-smoke/40 p-3 transition hover:-translate-y-0.5 hover:border-tech/40 hover:bg-white"
          >
            <span className="flex items-start justify-between gap-2">
              <span className="font-display text-sm font-bold text-ink">{resource.name}</span>
              <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400 transition group-hover:text-tech" />
            </span>
            <span className="mt-1 text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-tech">
              {resource.category}
            </span>
            <span className="mt-1.5 text-xs leading-relaxed text-slate-600">
              {resource.description}
            </span>
          </a>
        ))}
      </div>
    </div>
  )
}
