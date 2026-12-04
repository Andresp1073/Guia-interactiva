import { ExternalLink, Link2 } from 'lucide-react'
import { techResources } from '../data/content'

export function TechResources() {
  return (
    <div className="rounded-2xl border border-navy/10 bg-white p-4 shadow-soft sm:p-5">
      <div className="flex items-center gap-2">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-royal/10 text-royal">
          <Link2 className="h-5 w-5" />
        </span>
        <h3 className="font-display text-base font-bold text-ink">Herramientas para esta semana</h3>
      </div>

      <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {techResources.map((resource) => (
          <a
            key={resource.id}
            href={resource.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex min-h-16 items-center justify-between gap-2 rounded-xl border border-navy/10 bg-smoke/40 px-3 py-2.5 transition hover:-translate-y-0.5 hover:border-tech/40 hover:bg-white"
          >
            <span className="min-w-0">
              <span className="block font-display text-sm font-bold text-ink">{resource.name}</span>
              <span className="mt-0.5 block text-xs leading-snug text-slate-500">
                {resource.description}
              </span>
            </span>
            <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-400 transition group-hover:text-tech" />
          </a>
        ))}
      </div>
    </div>
  )
}
