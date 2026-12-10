import { useState } from 'react'

/** Cambia este id al publicar novedades nuevas: el aviso vuelve a salir a todos. */
const NEWS_ID = '2026-12-10'
/** A partir de este día el aviso ya no se enseña a quien no lo haya visto. */
const NEWS_UNTIL = '2026-12-24'

const KEY = 'espiritus:novedades:visto'
const KEY_USAGE = 'espiritus:onboarding:uso:v1'

function read(key: string): string | null {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

function write(key: string, value: string) {
  try {
    localStorage.setItem(key, value)
  } catch {
    /* sin almacenamiento, el aviso volverá a salir en la próxima visita */
  }
}

const today = () => new Date().toLocaleDateString('sv') // AAAA-MM-DD en hora local

/**
 * Aviso de novedades, una vez por navegador, tenga o no cuenta. A quien entra
 * por primera vez no se le enseña: para él todo es nuevo y ya ve la guía de uso.
 */
export function useNews() {
  const [open, setOpen] = useState(() => {
    if (read(KEY) === NEWS_ID) return false
    if (!read(KEY_USAGE)) {
      write(KEY, NEWS_ID)
      return false
    }
    return today() < NEWS_UNTIL
  })

  const close = () => {
    write(KEY, NEWS_ID)
    setOpen(false)
  }

  return { open, close }
}
