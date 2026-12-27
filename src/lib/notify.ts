import { getDb } from '@/lib/db'
import { SITE_URL } from '@/lib/site'

/**
 * Tells the dashboard's admins that someone applied. Does nothing until RESEND_API_KEY is set, and never fails the
 * application: it is already saved by the time this runs. No phone numbers in the mail; those stay in the dashboard.
 */
export async function tellAdmins(a: { name: string; branch: string; voicePart: string }): Promise<void> {
  const key = process.env.RESEND_API_KEY
  const db = getDb()
  if (!key || !db) return
  try {
    const admins = (await db`select email from admins`) as { email: string }[]
    // Until a domain is verified, the sender only delivers to the Resend account's own address: one mail each, so
    // that one refused address does not stop the others.
    const sent = await Promise.all(admins.map(({ email }) =>
      fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          from: process.env.ALERT_FROM || 'DLBC Youth Choir <onboarding@resend.dev>',
          to: email,
          subject: `New choir application: ${a.name.replace(/[\r\n]+/g, ' ')}`,
          text: `${a.name} applied to join (${a.branch}, ${a.voicePart}).\n\nOpen the dashboard: ${SITE_URL}/admin`,
        }),
        signal: AbortSignal.timeout(4000),
      }),
    ))
    for (const r of sent) if (!r.ok) console.error('[notify] mail refused', r.status)
  } catch (err) {
    console.error('[notify] could not send', err instanceof Error ? err.message : err)
  }
}
