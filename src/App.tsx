import { Analytics } from '@vercel/analytics/react'
import { SearchX } from 'lucide-react'
import { useMemo, useState } from 'react'
import { AuthBar } from './components/AuthBar'
import { Filters, type FilterState } from './components/Filters'
import { NewsSheet } from './components/NewsSheet'
import { OnboardingInstall } from './components/OnboardingInstall'
import { OnboardingUsage } from './components/OnboardingUsage'
import { ProgressHeader } from './components/ProgressHeader'
import { SeasonSection } from './components/SeasonSection'
import { SpriteCard } from './components/SpriteCard'
import { SpriteSheet } from './components/SpriteSheet'
import { seasons, sprites } from './data/sprites'
import { ownedCards, spriteProgress, totalCards } from './lib/cards'
import { useAuth } from './lib/useAuth'
import { useCollapsedSeasons } from './lib/useCollapsedSeasons'
import { useCollection } from './lib/useCollection'
import { useNews } from './lib/useNews'
import { useOnboarding } from './lib/useOnboarding'
import { useScrollCollapse } from './lib/useScrollCollapse'

const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')

export default function App() {
  const { user } = useAuth()
  const { cards, cycle, setMany } = useCollection(user?.id ?? null)
  const onboarding = useOnboarding()
  const news = useNews()
  const collapsed = useScrollCollapse()
  const folded = useCollapsedSeasons()
  const [openId, setOpenId] = useState<string | null>(null)
  const [filters, setFilters] = useState<FilterState>({
    query: '',
    season: 'todas',
    rarity: 'todas',
    ownedFilter: 'todos',
  })

  const visible = useMemo(() => {
    const q = normalize(filters.query.trim())
    return sprites.filter((s) => {
      if (filters.season !== 'todas' && s.season !== filters.season) return false
      if (filters.rarity !== 'todas' && s.rarity !== filters.rarity) return false
      if (filters.ownedFilter !== 'todos') {
        const { started } = spriteProgress(s.id, cards)
        if (filters.ownedFilter === 'completos' && !started) return false
        if (filters.ownedFilter === 'faltan' && started) return false
      }
      if (q && !normalize(`${s.name} ${s.nameEn ?? ''}`).includes(q)) return false
      return true
    })
  }, [filters, cards])

  const grouped = useMemo(
    () =>
      seasons
        .map((season) => ({
          season,
          items: visible.filter((s) => s.season === season.id),
        }))
        .filter((g) => g.items.length > 0),
    [visible],
  )

  const open = openId ? sprites.find((s) => s.id === openId) : undefined

  return (
    <div className="min-h-dvh">
      <div className="sticky top-0 z-40" style={{ overflowAnchor: 'none' }}>
        <div
          className="grid transition-[grid-template-rows] duration-300 ease-[var(--ease-out-strong)]"
          style={{ gridTemplateRows: collapsed ? '0fr' : '1fr' }}
        >
          <div className="overflow-hidden">
            <div
              className="border-b border-edge bg-void"
              style={{ paddingTop: 'env(safe-area-inset-top, 0px)' }}
            >
              <AuthBar onHelp={onboarding.showUsage} />
            </div>
          </div>
        </div>
        <ProgressHeader sprites={sprites} collection={cards} collapsed={collapsed} />
        <div
          className="grid transition-[grid-template-rows] duration-300 ease-[var(--ease-out-strong)]"
          style={{ gridTemplateRows: collapsed ? '0fr' : '1fr' }}
        >
          <div className="overflow-hidden">
            <div className="border-b border-edge bg-void/85 backdrop-blur-xl">
              <Filters value={filters} onChange={setFilters} />
            </div>
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-5xl px-4 pb-12 pt-5">
        {grouped.length === 0 ? (
          <EmptyState
            onReset={() =>
              setFilters({ query: '', season: 'todas', rarity: 'todas', ownedFilter: 'todos' })
            }
          />
        ) : (
          grouped.map(({ season, items }) => {
            const all = sprites.filter((s) => s.season === season.id)
            // Buscando o filtrando por temporada, plegar escondería lo que se pide.
            const locked = filters.query.trim() !== '' || filters.season === season.id
            return (
              <SeasonSection
                key={season.id}
                season={season}
                got={ownedCards(all, cards)}
                total={totalCards(all)}
                open={locked || !folded.collapsed.has(season.id)}
                locked={locked}
                onToggle={() => folded.toggle(season.id)}
              >
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                  {items.map((sprite) => (
                    <SpriteCard
                      key={sprite.id}
                      sprite={sprite}
                      cards={cards}
                      onOpen={() => setOpenId(sprite.id)}
                    />
                  ))}
                </div>
              </SeasonSection>
            )
          })
        )}
      </main>

      <footer
        className="border-t border-edge"
        style={{ paddingBottom: 'calc(1.5rem + env(safe-area-inset-bottom, 0px))' }}
      >
        <div className="mx-auto max-w-5xl px-4 pt-6 text-center text-[0.8rem] text-dust">
          <p>
            Realizado por{' '}
            <a
              href="https://iamsergio.dev/"
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-ash underline decoration-edge-lit underline-offset-4 transition-colors hover:text-chalk hover:decoration-ash"
            >
              iamsergio.dev
            </a>
          </p>
          <p className="mt-1.5 text-[0.72rem]">
            Proyecto de fans, no afiliado con Epic Games. Fortnite y los espíritus son marcas de
            Epic Games, Inc.
          </p>
        </div>
      </footer>

      {open && (
        <SpriteSheet
          sprite={open}
          cards={cards}
          onCycle={cycle}
          onSetMany={setMany}
          onClose={() => setOpenId(null)}
        />
      )}

      {onboarding.stage === 'uso' && (
        <OnboardingUsage
          primaryLabel={onboarding.installPending ? 'Siguiente' : 'Entendido, ¡a coleccionar!'}
          onClose={onboarding.closeUsage}
        />
      )}
      {onboarding.stage === 'instalar' && (
        <OnboardingInstall signedIn={Boolean(user)} onClose={onboarding.closeInstall} />
      )}
      {onboarding.stage === null && news.open && <NewsSheet onClose={news.close} />}

      <Analytics />
    </div>
  )
}

function EmptyState({ onReset }: { onReset: () => void }) {
  return (
    <div className="flex flex-col items-center py-20 text-center">
      <SearchX size={28} strokeWidth={2} className="text-dust" />
      <p className="mt-4 font-display text-lg font-extrabold">Ningún espíritu encaja</p>
      <p className="mt-1.5 max-w-xs text-[0.88rem] leading-snug text-ash">
        Prueba a quitar algún filtro o a buscar otro nombre.
      </p>
      <button
        type="button"
        onClick={onReset}
        className="mt-5 rounded-xl border border-edge-lit px-4 py-2.5 text-[0.85rem] font-semibold transition-colors hover:border-ash active:scale-[0.97]"
      >
        Quitar filtros
      </button>
    </div>
  )
}
