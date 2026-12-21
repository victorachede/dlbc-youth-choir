import { getDb, eventParts, type ChoirEvent } from '@/lib/db'
import EventForm from '@/components/admin/EventForm'
import DeleteEventButton from '@/components/admin/DeleteEventButton'

export const dynamic = 'force-dynamic'

export default async function AdminEventsPage() {
  const db = getDb()
  const events = db ? ((await db`select id, name, location, starts_at from events order by starts_at asc`) as ChoirEvent[]) : []
  const now = Date.now()
  return (
    <div className="flex flex-col gap-10">
      <div>
        <p className="font-display text-[11px] tracking-[0.28em] uppercase text-blue mb-2">Events</p>
        <h1 className="font-display font-bold text-3xl text-ink">Add an event</h1>
        <p className="text-[13px] text-ink-muted mt-2">It shows on the Home and Events pages within a minute.</p>
      </div>
      <EventForm />
      <div className="flex flex-col gap-2">
        {events.map((e) => {
          const p = eventParts(e.starts_at)
          const past = new Date(e.starts_at).getTime() < now
          return (
            <div key={e.id} className={`flex items-center gap-4 border border-border rounded-sm px-4 py-3 bg-surface ${past ? 'opacity-50' : ''}`}>
              <div className="text-center w-12 shrink-0">
                <span className="font-display text-xl text-blue block leading-none">{p.day}</span>
                <span className="text-[10px] tracking-[0.2em] uppercase text-ink-dim">{p.month}</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[14px] text-ink truncate">{e.name}</p>
                <p className="text-[11px] text-ink-dim truncate">{e.location} · {p.time}{past ? ' · past' : ''}</p>
              </div>
              <DeleteEventButton id={e.id} />
            </div>
          )
        })}
        {events.length === 0 && <p className="text-[13px] text-ink-dim">No events yet.</p>}
      </div>
    </div>
  )
}
