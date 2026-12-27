import { getUpcomingEvents, eventParts } from '@/lib/db'
import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowRight02Icon, GuitarIcon, MusicNote01Icon, Calendar03Icon } from '@hugeicons/core-free-icons'
import Link from 'next/link'
import Image from 'next/image'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import Reveal from '@/components/Reveal'
import PhotoReveal from '@/components/PhotoReveal'
import Countdown from '@/components/Countdown'
import EventActions from '@/components/EventActions'
import HeroMedia, { type HeroSlide } from '@/components/HeroMedia'

// TODO: drop real footage into /public/hero once a video exists — the hero
// would then play it once before crossfading into this photo loop.
const HERO_SLIDES: HeroSlide[] = [
  { type: 'image', src: '/photos/choir-group-solo.jpg', durationMs: 5500 },
  { type: 'image', src: '/photos/duet-mics.jpg', durationMs: 5500 },
  { type: 'image', src: '/photos/crowd-stadium.jpg', durationMs: 5500 },
  { type: 'image', src: '/photos/stage-singers-quintet.jpg', durationMs: 5500 },
  { type: 'image', src: '/photos/blue-choir-formation.jpg', durationMs: 5500 },
]

const WORDS = ['Worship', 'Discipleship', 'Excellence', 'Family', 'Praise', 'Grace']

const BAND = [
  { src: '/photos/string-orchestra.jpg', label: 'Strings', icon: GuitarIcon, cls: 'col-span-2 sm:row-span-2 aspect-[16/10] sm:aspect-auto' },
  { src: '/photos/sax-solo.jpg', label: 'Saxophone', icon: MusicNote01Icon, cls: 'aspect-square sm:aspect-[4/3]' },
  { src: '/photos/brass-trio.jpg', label: 'Brass', icon: MusicNote01Icon, cls: 'aspect-square sm:aspect-[4/3]' },
  { src: '/photos/woodwind-group.jpg', label: 'Woodwind', icon: MusicNote01Icon, cls: 'aspect-square sm:aspect-[4/3]' },
  { src: '/photos/keyboard-trio.jpg', label: 'Keys', icon: MusicNote01Icon, cls: 'aspect-square sm:aspect-[4/3]' },
]

const TRACKS = [
  { title: 'Hallelujah (Live)', meta: 'Sunday Service — 2026' },
  { title: 'Great Is Thy Faithfulness', meta: 'Easter Special — 2026' },
  { title: 'We Worship You', meta: 'Christmas Concert — 2025' },
]



export const revalidate = 60

export default async function HomePage() {
  const events = (await getUpcomingEvents(3)).map((e) => ({ ...e, ...eventParts(e.starts_at) }))
  return (
    <>
      <Nav />
      <main className="flex-1 bg-[#0A0C11] text-white overflow-x-clip">

        {/* ── HERO ── */}
        <section className="relative min-h-[100svh] flex flex-col justify-end overflow-hidden">
          <HeroMedia slides={HERO_SLIDES} tone="dark" />

          <div className="relative z-10 w-full px-6 sm:px-10 pb-12 sm:pb-16 pt-40"><div className="max-w-6xl mx-auto">
            <Reveal delay={0.08}>
              <h1 className="font-display font-bold leading-[0.95] tracking-[-0.03em] text-[clamp(3.2rem,11vw,8.5rem)]">
                Voices<br />
                <span className="font-accent italic font-normal text-white/80">lifted</span> in grace.
              </h1>
            </Reveal>
            <Reveal delay={0.18}>
              <div className="mt-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-8">
                <p className="text-white/70 text-[16px] sm:text-[18px] leading-relaxed max-w-md font-normal">
                  One choir. One Spirit. One sound that moves heaven.
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <Link href="/join" className="bg-ink text-[#0A0C11] text-[14px] font-medium px-7 py-3.5 rounded-full hover:brightness-90 transition">
                    Join the choir
                  </Link>
                  <Link href="/music" className="border border-white/30 text-white text-[14px] px-7 py-3.5 rounded-full hover:bg-white/10 transition-colors">
                    Our songs
                  </Link>
                </div>
              </div>
            </Reveal>
          </div></div>
        </section>

        {/* ── WORD STRIP ── */}
        <div className="border-y border-white/10 py-5 overflow-hidden" aria-hidden="true">
          <div className="marquee-track flex w-max">
            {[0, 1].map((n) => (
              <div key={n} className="flex shrink-0 items-center">
                {WORDS.concat(WORDS).map((w, i) => (
                  <span key={`${n}-${i}`} className="flex items-center">
                    <span className="font-accent italic text-[clamp(1.6rem,3.4vw,2.6rem)] text-white/55 px-7">{w}</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* ── WHO WE ARE ── */}
        <section className="py-16 sm:py-28 px-6 sm:px-10">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-[1.1fr_1fr] gap-14 lg:gap-24 items-center">
            <div>
              <Reveal delay={0.05}>
                <h2 className="font-display font-semibold leading-[1.02] tracking-tight text-[clamp(2.4rem,6vw,4.4rem)]">
                  More than music.<br /><span className="font-accent italic font-normal text-white/55">A ministry.</span>
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-6 text-white/70 text-[17px] sm:text-[18px] leading-relaxed max-w-md font-normal">
                  Young voices in Makurdi, committed to worship, discipleship and the glory of God in every note.
                </p>
              </Reveal>
              <Reveal delay={0.15}>
                <dl className="mt-10 grid grid-cols-3 divide-x divide-white/10 rounded-2xl border border-white/10 bg-white/[0.03] max-w-lg">
                  {[['460+', 'Members'], ['5+', 'Years'], ['100+', 'Performances']].map(([n, l]) => (
                    <div key={l} className="flex flex-col-reverse items-center px-2 py-5">
                      <dt className="text-[12px] text-white/50 mt-2">{l}</dt>
                      <dd className="font-display font-bold text-[clamp(1.75rem,4vw,2.6rem)] leading-none">{n}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
              <Reveal delay={0.2}>
                <Link href="/about" className="inline-flex items-center gap-2 mt-8 border border-white/30 text-white text-[14px] px-7 py-3.5 rounded-full hover:bg-white/10 transition-colors">
                  Read our story <HugeiconsIcon icon={ArrowRight02Icon} size={16} />
                </Link>
              </Reveal>
            </div>
            <PhotoReveal>
              <div className="relative aspect-[4/5] rounded-[28px] overflow-hidden ring-1 ring-white/10">
                <Image src="/photos/duet-mics.jpg" alt="Choir members singing into microphones" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0C11]/60 via-transparent to-transparent" />
              </div>
            </PhotoReveal>
          </div>
        </section>

        {/* ── THE BAND ── */}
        <section className="pb-20 sm:pb-32 px-6 sm:px-10">
          <div className="max-w-6xl mx-auto">
            <Reveal>
              <h2 className="font-display font-semibold leading-[1.02] tracking-tight text-[clamp(2.4rem,6vw,4.4rem)] mb-8 sm:mb-12">
                Every instrument,<br /><span className="font-accent italic font-normal text-white/55">one offering.</span>
              </h2>
            </Reveal>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-4">
              {BAND.map((b, i) => (
                <PhotoReveal key={b.src} delay={(i % 2) * 0.12} className={b.cls}>
                  <div className="relative h-full w-full rounded-2xl overflow-hidden ring-1 ring-white/10 group">
                    <Image src={b.src} alt={b.label} fill sizes="(min-width: 640px) 25vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                    <span className="absolute left-2.5 bottom-2.5 inline-flex items-center gap-1.5 rounded-full bg-[#0A0C11]/75 backdrop-blur px-3 py-1.5 text-[13px] font-medium">
                      <HugeiconsIcon icon={b.icon} size={15} />
                      {b.label}
                    </span>
                  </div>
                </PhotoReveal>
              ))}
            </div>
            <Reveal delay={0.1}>
              <Link href="/gallery" className="inline-flex items-center gap-2 mt-8 border border-white/30 text-white text-[14px] px-7 py-3.5 rounded-full hover:bg-white/10 transition-colors">
                Full gallery <HugeiconsIcon icon={ArrowRight02Icon} size={16} />
              </Link>
            </Reveal>
          </div>
        </section>

        {/* ── LIFE TOGETHER ── */}
        <section className="bg-[#10131A] text-ink py-24 sm:py-36 px-6 sm:px-10">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-14 lg:gap-24 items-center">
            <PhotoReveal>
              <div className="relative aspect-[4/5] sm:aspect-[5/4] rounded-[28px] overflow-hidden">
                <Image src="/photos/group-photo-outdoor-colorful.jpg" alt="Choir members together outdoors" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
              </div>
            </PhotoReveal>
            <div>
              <Reveal delay={0.05}>
                <h2 className="font-display font-semibold leading-[1.02] tracking-tight text-[clamp(2.4rem,6vw,4.2rem)]">
                  Not just rehearsals.<br /><span className="font-accent italic font-normal text-blue">Family.</span>
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-6 text-ink-muted text-[17px] sm:text-[18px] leading-relaxed max-w-md font-normal">
                  People who pray for you, show up for you and grow with you, on and off the stage.
                </p>
              </Reveal>
              <Reveal delay={0.15}>
                <Link href="/join" className="inline-block mt-10 bg-ink text-[#0A0C11] text-[14px] font-medium px-7 py-3.5 rounded-full hover:brightness-90 transition-colors">
                  See how to join
                </Link>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ── MUSIC ── */}
        <section className="py-20 sm:py-32 px-6 sm:px-10">
          <div className="max-w-3xl mx-auto">
            <Reveal>
              <h2 className="font-display font-semibold leading-[1.02] tracking-tight text-[clamp(2.4rem,6vw,4.4rem)] mb-8 sm:mb-12">
                Hear us<br /><span className="font-accent italic font-normal text-white/55">worship.</span>
              </h2>
            </Reveal>
            {/* TODO: wire up real audio src once recordings are available */}
            <PhotoReveal>
              <Link href="/music" className="group relative block aspect-[4/5] sm:aspect-[16/9] rounded-3xl overflow-hidden ring-1 ring-white/10">
                <Image src="/photos/blue-choir-formation.jpg" alt="" fill sizes="(min-width: 768px) 768px, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0C11] via-[#0A0C11]/20 to-transparent" />
                <div className="absolute inset-x-5 bottom-5 sm:inset-x-8 sm:bottom-8 flex items-end justify-between gap-4">
                  <div className="min-w-0">
                    <h3 className="font-display font-bold text-[26px] sm:text-[34px] leading-tight">{TRACKS[0].title}</h3>
                    <p className="text-[14px] text-white/65 mt-1">{TRACKS[0].meta}</p>
                  </div>
                  <span className="w-14 h-14 shrink-0 rounded-full bg-ink text-[#0A0C11] flex items-center justify-center">
                    <HugeiconsIcon icon={ArrowRight02Icon} size={22} />
                  </span>
                </div>
              </Link>
            </PhotoReveal>
            <ol className="mt-3 flex flex-col gap-2.5">
              {TRACKS.slice(1).map((t, i) => (
                <Reveal key={t.title} delay={i * 0.06}>
                  <li>
                    <Link href="/music" className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.07] transition-colors p-4">
                      <span className="w-11 h-11 shrink-0 rounded-full bg-white/10 group-hover:bg-ink group-hover:text-[#0A0C11] flex items-center justify-center transition-colors">
                        <HugeiconsIcon icon={MusicNote01Icon} size={18} />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-display font-medium text-[17px] leading-snug truncate">{t.title}</span>
                        <span className="block text-[13px] text-white/50 mt-0.5">{t.meta}</span>
                      </span>
                    </Link>
                  </li>
                </Reveal>
              ))}
            </ol>
            <Reveal delay={0.1}>
              <Link href="/music" className="inline-flex items-center gap-2 mt-8 border border-white/30 text-white text-[14px] px-7 py-3.5 rounded-full hover:bg-white/10 transition-colors">
                All songs <HugeiconsIcon icon={ArrowRight02Icon} size={16} />
              </Link>
            </Reveal>
          </div>
        </section>

        {/* ── EVENTS ── */}
        <section className="pb-20 sm:pb-32 px-6 sm:px-10">
          <div className="max-w-3xl mx-auto">
            <Reveal>
              <h2 className="font-display font-semibold leading-[1.02] tracking-tight text-[clamp(2.4rem,6vw,4.4rem)] mb-8 sm:mb-12">
                Come and<br /><span className="font-accent italic font-normal text-white/55">be there.</span>
              </h2>
            </Reveal>
            {events[0] && (
              <div className="mb-4">
                <p className="text-[15px] text-white/70 mb-3">Until {events[0].name}</p>
                <Countdown to={new Date(events[0].starts_at).toISOString()} />
                <div className="mt-4"><EventActions event={events[0]} /></div>
              </div>
            )}
            <div className="grid gap-3 sm:gap-4">
              {events.length === 0 && (
                <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                  <span className="w-11 h-11 shrink-0 rounded-full bg-white/10 flex items-center justify-center"><HugeiconsIcon icon={Calendar03Icon} size={20} /></span>
                  <p className="text-[15px] text-white/70">New dates are on the way. Check back soon.</p>
                </div>
              )}
              {events.map((e, i) => (
                <Reveal key={e.id} delay={i * 0.06}>
                  <div className="flex items-center gap-5 sm:gap-8 rounded-2xl bg-white/[0.04] ring-1 ring-white/10 px-5 sm:px-8 py-5 sm:py-6">
                    <div className="text-center shrink-0 w-14">
                      <span className="font-display font-semibold text-[2rem] leading-none block">{e.day}</span>
                      <span className="text-[13px] text-red">{e.month}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-display text-[1.1rem] sm:text-[1.3rem] leading-snug">{e.name}</h3>
                      <p className="text-[13px] text-white/45 mt-0.5">{e.location}</p>
                    </div>
                    <span className="text-[13px] text-white/60 shrink-0 hidden sm:block">{e.time}</span>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.1}>
              <Link href="/events" className="inline-flex items-center gap-2 mt-8 border border-white/30 text-white text-[14px] px-7 py-3.5 rounded-full hover:bg-white/10 transition-colors">
                See all events <HugeiconsIcon icon={ArrowRight02Icon} size={16} />
              </Link>
            </Reveal>
          </div>
        </section>

        {/* ── JOIN CTA ── */}
        <section className="relative overflow-hidden px-6 sm:px-10 py-28 sm:py-44">
          <Image src="/photos/choir-doorway-wide.jpg" alt="" fill sizes="100vw" className="object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A0C11] via-[#0A0C11]/55 to-[#0A0C11]" />
          <div className="relative max-w-3xl mx-auto text-center">
            <Reveal delay={0.05}>
              <h2 className="font-display font-semibold leading-[1] tracking-tight text-[clamp(2.8rem,8vw,6rem)]">
                Ready to add<br /><span className="font-accent italic font-normal text-white/75">your voice?</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-8 text-white/65 text-[16px] sm:text-[18px] leading-relaxed max-w-lg mx-auto font-normal">
                Every voice is welcome, trained or untrained. What matters is a heart for worship and a willingness to grow.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <Link href="/join" className="inline-block mt-10 bg-ink text-[#0A0C11] text-[15px] font-medium px-9 py-4 rounded-full hover:brightness-90 transition">
                Submit application
              </Link>
            </Reveal>
          </div>
        </section>

      </main>
      <Footer />
    </>
  )
}
