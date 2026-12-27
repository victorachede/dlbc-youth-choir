import { HugeiconsIcon } from '@hugeicons/react'
import { CalendarAdd01Icon } from '@hugeicons/core-free-icons'
import { SiWhatsapp } from 'react-icons/si'
import { eventParts, type ChoirEvent } from '@/lib/db'
import { SITE_URL } from '@/lib/site'

/** "Remind me" (adds it to the phone's calendar) and "Share" on WhatsApp. */
export default function EventActions({ event, dark = false }: { event: ChoirEvent; dark?: boolean }) {
  const p = eventParts(new Date(event.starts_at).toISOString())
  const message = `${event.name}\n${p.day} ${p.month}, ${p.time} at ${event.location}\n${SITE_URL}/events`
  const look = `inline-flex items-center gap-2 rounded-full border px-5 py-3 text-[14px] transition-colors ${
    dark ? 'border-[#0A0C11]/30 hover:bg-[#0A0C11]/5' : 'border-white/30 hover:bg-white/10'
  }`
  return (
    <div className="flex flex-wrap gap-2.5">
      <a href={`/events/${event.id}/calendar`} className={look}>
        <HugeiconsIcon icon={CalendarAdd01Icon} size={17} /> Remind me
      </a>
      <a href={`https://wa.me/?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer" className={look}>
        <SiWhatsapp size={15} /> Share
      </a>
    </div>
  )
}
