// La llama el cron diario de vercel.json. Supabase pausa los proyectos del plan
// gratuito tras una semana sin actividad, y entonces nadie puede iniciar sesión.
//
// Usa la clave pública y RLS devuelve una lista vacía, pero la consulta llega a
// Postgres igualmente. No lleva CRON_SECRET porque no da acceso a nada que no
// se pueda consultar ya con la clave pública que viaja en la propia web.
export async function GET() {
  const url = process.env.VITE_SUPABASE_URL
  const key = process.env.VITE_SUPABASE_PUBLISHABLE_KEY

  if (!url || !key) {
    console.error('keepalive: faltan las variables de entorno de Supabase')
    return Response.json({ ok: false }, { status: 500 })
  }

  const res = await fetch(`${url}/rest/v1/collection_cards?select=user_id&limit=1`, {
    headers: { apikey: key },
    signal: AbortSignal.timeout(20_000),
  })

  if (!res.ok) {
    console.error(`keepalive: Supabase ha respondido ${res.status}`)
    return Response.json({ ok: false }, { status: 502 })
  }

  return Response.json({ ok: true })
}
