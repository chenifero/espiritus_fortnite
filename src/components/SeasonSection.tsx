import { ChevronDown } from 'lucide-react'
import type { ReactNode } from 'react'
import type { Season } from '../data/sprites'

type Props = {
  season: Season
  /** Cartas conseguidas / totales de la temporada, sin filtros. */
  got: number
  total: number
  open: boolean
  /** Con búsqueda o filtro de temporada activos la sección no se puede plegar. */
  locked: boolean
  onToggle: () => void
  children: ReactNode
}

export function SeasonSection({ season, got, total, open, locked, onToggle, children }: Props) {
  const bodyId = `temporada-${season.id}`
  const done = got === total

  return (
    <section className="mb-7">
      <button
        type="button"
        onClick={onToggle}
        disabled={locked}
        aria-expanded={open}
        aria-controls={bodyId}
        className="group -mx-2 flex w-[calc(100%+1rem)] items-start gap-3 rounded-xl px-2 py-2 text-left transition-colors duration-150 hover:bg-pit disabled:cursor-default disabled:hover:bg-transparent"
      >
        <span className="min-w-0 flex-1">
          <span className="flex items-baseline gap-2.5">
            <span
              className="font-display text-[0.95rem] font-extrabold uppercase tracking-wide text-ash transition-colors duration-150 group-hover:text-chalk group-disabled:text-ash"
              style={{ fontStretch: '112%' }}
            >
              {season.name}
            </span>
            <span
              className="tabular shrink-0 text-[0.75rem] font-semibold"
              style={{ color: done ? 'var(--color-mitico)' : 'var(--color-dust)' }}
            >
              {got}/{total}
            </span>
          </span>
          <span className="mt-0.5 block max-w-prose text-[0.8rem] leading-snug text-dust">
            {season.description}
          </span>
        </span>

        {!locked && (
          <span
            aria-hidden="true"
            className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full border border-edge text-ash transition-[transform,border-color,color] duration-150 ease-[var(--ease-out-strong)] group-hover:border-edge-lit group-hover:text-chalk group-active:scale-90"
          >
            <ChevronDown
              size={16}
              strokeWidth={2.5}
              className="transition-transform duration-200 ease-[var(--ease-out-strong)] motion-reduce:transition-none"
              style={{ transform: open ? 'rotate(0deg)' : 'rotate(-90deg)' }}
            />
          </span>
        )}
        <span className="sr-only">{open ? 'Plegar temporada' : 'Desplegar temporada'}</span>
      </button>

      <div
        id={bodyId}
        inert={!open}
        className="grid transition-[grid-template-rows,opacity] duration-[260ms] ease-[var(--ease-out-strong)] motion-reduce:transition-none"
        style={{ gridTemplateRows: open ? '1fr' : '0fr', opacity: open ? 1 : 0 }}
      >
        <div className="-mx-2 min-h-0 overflow-hidden px-2">
          <div className="pb-2 pt-2">{children}</div>
        </div>
      </div>
    </section>
  )
}
