import type { Metadata } from 'next'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import Reveal from '@/components/Reveal'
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
    <>
      <Nav />
      <main className="flex-1">

        {/* ── HERO — the next event pulled out front, data-first rather
            than atmospheric (the other heroes lean on photo/color/motion;
            this one leans on being immediately useful). ── */}
        <section className="pt-32 sm:pt-40 pb-16 sm:pb-20 border-b border-border">
          <div className="max-w-3xl mx-auto px-6 sm:px-10 text-center">
            <Reveal>
              <p className="font-display text-[11px] tracking-[0.28em] uppercase text-blue mb-4">What&apos;s Coming</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h1 className="font-display font-bold tracking-[-0.03em] leading-[0.98] text-5xl sm:text-6xl lg:text-7xl text-ink mb-10">
                Events
              </h1>
            </Reveal>

            {!next && (
              <p className="text-ink-muted text-[15px]">No events on the calendar right now. New dates are on the way, check back soon.</p>
            )}
            {next && <Reveal delay={0.1}>
              <div className="inline-flex items-center gap-6 sm:gap-8 border border-blue rounded-sm px-6 sm:px-10 py-6 sm:py-8 bg-blue-faint">
                <div className="text-center shrink-0">
                  <span className="font-display text-4xl sm:text-5xl text-blue block leading-none">{next.day}</span>
                  <span className="text-[11px] tracking-[0.2em] uppercase text-blue/70">{next.month}</span>
                </div>
                <div className="text-left border-l border-blue/25 pl-6 sm:pl-8">
                  <p className="text-[10px] tracking-[0.2em] uppercase text-ink-dim mb-1.5">Up Next</p>
                  <h2 className="font-display text-lg sm:text-xl text-ink mb-1">{next.name}</h2>
                  <p className="text-[13px] text-ink-muted">{next.location} &middot; {next.time}</p>
                </div>
              </div>
            </Reveal>}
          </div>
        </section>

        <div className="max-w-3xl mx-auto px-6 sm:px-10 pb-24 pt-16">

          {rest.length > 0 && <Reveal>
            <p className="text-[11px] tracking-[0.2em] uppercase text-ink-dim mb-6">Also Coming Up</p>
          </Reveal>}

          <div className="flex flex-col gap-3">
            {rest.map((event, i) => (
              <Reveal key={event.id} delay={i * 0.05}>
                <div className="flex items-center gap-6 border border-border rounded-sm px-6 py-6 hover:border-blue-dim transition-colors">
                  <div className="text-center shrink-0 border-r border-border pr-6">
                    <span className="font-display text-2xl text-blue block leading-none">{event.day}</span>
                    <span className="text-[10px] tracking-[0.2em] uppercase text-ink-dim">{event.month}</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display text-[16px] text-ink mb-1">{event.name}</h3>
                    <p className="text-[12.5px] text-ink-dim">{event.location}</p>
                  </div>
                  <div className="text-[12.5px] text-ink-muted shrink-0">{event.time}</div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.3}>
            <p className="text-center text-[12px] text-ink-dim mt-10">
              Event details may change closer to the date — check back for updates.
            </p>
          </Reveal>

        </div>
      </main>
      <Footer />
    </>
  )
}
