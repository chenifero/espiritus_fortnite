import { useCallback, useState } from 'react'
import type { SeasonId } from '../data/sprites'

const KEY = 'espiritus:temporadas-plegadas:v1'

function load(): Set<SeasonId> {
  try {
    const raw = localStorage.getItem(KEY)
    const list = raw ? (JSON.parse(raw) as unknown) : []
    return new Set(Array.isArray(list) ? (list as SeasonId[]) : [])
  } catch {
    return new Set()
  }
}

function save(set: Set<SeasonId>) {
  try {
    localStorage.setItem(KEY, JSON.stringify([...set]))
  } catch {
    /* sin almacenamiento, el plegado dura solo esta visita */
  }
}

/**
 * Temporadas que el usuario ha plegado en el listado. Es una preferencia de
 * este navegador, no parte de la colección: no se sincroniza con la cuenta.
 * Todas empiezan desplegadas.
 */
export function useCollapsedSeasons() {
  const [collapsed, setCollapsed] = useState<Set<SeasonId>>(load)

  const toggle = useCallback((id: SeasonId) => {
    setCollapsed((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      save(next)
      return next
    })
  }, [])

  return { collapsed, toggle }
}
