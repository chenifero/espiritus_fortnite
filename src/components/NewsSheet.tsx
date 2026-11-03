import { Anchor, ListCollapse, Sparkles } from 'lucide-react'
import type { ReactNode } from 'react'
import { OnboardingSheet } from './OnboardingSheet'

/**
 * Novedades de la última actualización. Al publicar otra, cambia NEWS_ID en
 * useNews.ts para que vuelva a salir a todo el mundo.
 */
export function NewsSheet({ onClose }: { onClose: () => void }) {
  return (
    <OnboardingSheet
      title="Novedades"
      subtitle="Lo que ha llegado a SpiritDex el 3 de noviembre."
      primaryLabel="¡A coleccionar!"
      onClose={onClose}
    >
      <Item icon={Anchor} title="Minitemporada pirata">
        12 espíritus nuevos de «Treasure Hunters» y su variante Afortunado.
      </Item>
      <Item icon={Sparkles} title="Más en el C7 T4">
        Miel, Sauce de un deseo y la variante Quack en cinco espíritus.
      </Item>
      <Item icon={ListCollapse} title="Temporadas plegables">
        Toca el título de una temporada para plegarla. Las nuevas salen siempre arriba.
      </Item>
    </OnboardingSheet>
  )
}

function Item({
  icon: Icon,
  title,
  children,
}: {
  icon: typeof Anchor
  title: string
  children: ReactNode
}) {
  return (
    <div className="flex gap-3 border-b border-edge py-3.5 last:border-b-0">
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-edge-lit bg-slab text-ash">
        <Icon size={17} strokeWidth={2.25} />
      </span>
      <div className="min-w-0 pt-0.5">
        <h3 className="font-display text-[0.95rem] font-extrabold" style={{ fontStretch: '112%' }}>
          {title}
        </h3>
        <p className="mt-0.5 text-[0.85rem] leading-snug text-ash">{children}</p>
      </div>
    </div>
  )
}
