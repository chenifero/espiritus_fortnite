import { Anchor, Infinity as InfinityIcon, Skull } from 'lucide-react'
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
      subtitle="Lo que ha llegado a SpiritDex el 10 de diciembre."
      primaryLabel="¡A coleccionar!"
      onClose={onClose}
    >
      <Item icon={InfinityIcon} title="Capítulo 8 T1">
        10 espíritus nuevos de «Infinite», cada uno con su variante Infinito. Nox trae también
        Out of Time.
      </Item>
      <Item icon={Anchor} title="Más piratas">
        Squiplash, Lil' Uzi Vert Jr., Sir Oscar el Segundo, Mini Miku y Zee se suman a la
        minitemporada.
      </Item>
      <Item icon={Skull} title="Maldito y Oro">
        Dos variantes nuevas para los espíritus piratas que ya tenían Afortunado.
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
