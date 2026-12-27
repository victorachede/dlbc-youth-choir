import { getDb, type ChoirEvent } from '@/lib/db'
import { SITE_URL } from '@/lib/site'

const stamp = (d: Date) => d.toISOString().replace(/[-:]|\.\d{3}/g, '')
const text = (s: string) => s.replace(/\\/g, '\\\\').replace(/[;,]/g, '\\$&').replace(/\r?\n/g, '\\n')

/** The event as a calendar file a phone can open, with a reminder an hour before. */
export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const db = getDb()
  const rows = db ? ((await db`select id, name, location, starts_at from events where id::text = ${id}`) as ChoirEvent[]) : []
  if (!rows[0]) return new Response('Event not found.', { status: 404 })
  const e = rows[0]
  const start = new Date(e.starts_at)
  // Events have no end time, so two hours is assumed.
  const end = new Date(start.getTime() + 2 * 3600_000)
  const file = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//DLBC Youth Choir Makurdi//EN', 'BEGIN:VEVENT',
    `UID:${e.id}@dlbc-youth-choir`, `DTSTAMP:${stamp(new Date())}`, `DTSTART:${stamp(start)}`, `DTEND:${stamp(end)}`,
    `SUMMARY:${text(e.name)}`, `LOCATION:${text(e.location)}`, `URL:${SITE_URL}/events`,
    'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${text(e.name)}`, 'TRIGGER:-PT1H', 'END:VALARM',
    'END:VEVENT', 'END:VCALENDAR', '',
  ].join('\r\n')
  return new Response(file, { headers: { 'Content-Type': 'text/calendar; charset=utf-8', 'Content-Disposition': 'attachment; filename="choir-event.ics"' } })
}
