import type { Metadata } from 'next'
import Reveal from '@/components/Reveal'
import Link from 'next/link'
import Countdown from '@/components/Countdown'
import EventActions from '@/components/EventActions'
import Page, { card, ghost } from '@/components/Page'
import { HugeiconsIcon } from '@hugeicons/react'
import { Calendar03Icon, ArrowRight02Icon } from '@hugeicons/core-free-icons'
import { getUpcomingEvents, eventParts } from '@/lib/db'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'Events',
  description:
    'Upcoming services, rehearsals, and concerts from the DLBC Youth Choir Makurdi — see what\'s next and where to be.',
}


export default async function EventsPage() {
  const events = (await getUpcomingEvents(30)).map((e) => ({ ...e, ...eventParts(e.starts_at) }))
  const [next, ...rest] = events

  return (
    <Page first="Come and" second="be there." note="Services, rehearsals and concerts. Details can change closer to the date.">
      {!next && (
        <div className={`${card} p-6`}>
          <span className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center mb-5"><HugeiconsIcon icon={Calendar03Icon} size={22} /></span>
          <p className="text-[17px] text-white/75">New dates are on the way. Check back soon.</p>
          <Link href="/live" className={`${ghost} mt-6`}>Watch live <HugeiconsIcon icon={ArrowRight02Icon} size={16} /></Link>
        </div>
      )}
      {next && (
        <Reveal>
          <div className="rounded-3xl bg-ink text-[#0A0C11] p-7 sm:p-10">
            <p className="font-display font-bold text-[5rem] leading-none">{next.day}</p>
            <p className="text-[18px] mt-1">{next.month}</p>
            <h2 className="font-display font-bold text-[28px] leading-tight mt-8">{next.name}</h2>
            <p className="text-[15px] opacity-70 mt-2">{next.location} &middot; {next.time}</p>
            <div className="mt-7"><Countdown to={new Date(next.starts_at).toISOString()} dark /></div>
            <div className="mt-6"><EventActions event={next} dark /></div>
          </div>
        </Reveal>
      )}
      <ul className="mt-3 flex flex-col gap-2.5">
        {rest.map((event, i) => (
          <li key={event.id}>
            <Reveal delay={i * 0.05}>
              <div className={`${card} p-5`}>
              <div className="flex items-center gap-5">
                <div className="text-center w-14 shrink-0">
                  <span className="font-display font-bold text-[2rem] block leading-none">{event.day}</span>
                  <span className="text-[13px] text-white/50">{event.month}</span>
                </div>
                <div className="min-w-0">
                  <h3 className="font-display font-semibold text-[17px]">{event.name}</h3>
                  <p className="text-[13px] text-white/50 mt-0.5">{event.location} &middot; {event.time}</p>
                </div>
              </div>
              <div className="mt-4"><EventActions event={event} /></div>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </Page>
  )
}
