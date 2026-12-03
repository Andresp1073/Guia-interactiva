import { useState } from 'react'
import { GraduationCap, Menu, X } from 'lucide-react'

const navItems = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'mapa', label: 'Menú' },
  { id: 'fase-1', label: 'Fase 1' },
  { id: 'fase-2', label: 'Fase 2' },
  { id: 'fase-3', label: 'Fase 3' },
  { id: 'ia', label: 'IA' },
  { id: 'cierre', label: 'Cierre' },
]

const steps = ['inicio', 'fase-1', 'fase-2', 'fase-3', 'ia', 'cierre']

type NavbarProps = {
  activeId: string
}

export function Navbar({ activeId }: NavbarProps) {
  const [open, setOpen] = useState(false)
  const stepIndex = steps.indexOf(activeId)
  const progress =
    activeId === 'mapa' || stepIndex <= 0
      ? 0
      : Math.round((stepIndex / (steps.length - 1)) * 100)

  return (
    <header className="sticky top-0 z-50 border-b border-navy/5 bg-white/85 backdrop-blur-xl">
      <div className="absolute inset-x-0 top-0 h-[3px] bg-navy/5">
        <div
          className="h-full bg-gradient-to-r from-tech via-royal to-emerald transition-[width] duration-150"
          style={{ width: `${progress}%` }}
          role="progressbar"
          aria-valuenow={Math.round(progress)}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Progreso de lectura"
        />
      </div>

      <div className="container-page flex h-16 items-center justify-between gap-4 pt-[3px]">
        <a href="#inicio" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-tech via-royal to-navy text-white shadow-soft">
            <GraduationCap className="h-5 w-5" />
          </span>
          <span className="leading-tight">
            <span className="block font-display text-sm font-extrabold tracking-tight text-ink">
              Autorregulación Académica
            </span>
            <span className="block text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-slate-400">
              FISH I · Unicauca
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navegación principal">
          {navItems.map((item) => {
            const active = activeId === item.id
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={active ? 'page' : undefined}
                className={`rounded-full px-3.5 py-2 text-sm font-medium transition ${
                  active
                    ? 'bg-navy text-white shadow-soft'
                    : 'text-slate-600 hover:bg-navy/5 hover:text-navy'
                }`}
              >
                {item.label}
              </a>
            )
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#mapa"
            className="hidden items-center gap-1.5 rounded-full bg-navy px-4 py-2 text-xs font-semibold text-white transition hover:bg-royal lg:inline-flex"
          >
            Iniciar recorrido
          </a>
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-navy/10 text-navy lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <div id="mobile-menu" className="border-t border-navy/5 bg-white lg:hidden">
          <nav className="container-page grid grid-cols-2 gap-2 py-4" aria-label="Navegación móvil">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setOpen(false)}
                className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                  activeId === item.id
                    ? 'bg-navy text-white'
                    : 'bg-smoke text-slate-600 hover:text-navy'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  )
}
