import Link from 'next/link'
import Image from 'next/image'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import Reveal from '@/components/Reveal'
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
  { src: '/photos/string-orchestra.jpg', label: 'Strings', cls: 'col-span-2 sm:row-span-2 aspect-[16/10] sm:aspect-auto' },
  { src: '/photos/sax-solo.jpg', label: 'Saxophone', cls: 'aspect-[4/3]' },
  { src: '/photos/brass-trio.jpg', label: 'Brass', cls: 'aspect-[4/3]' },
  { src: '/photos/woodwind-group.jpg', label: 'Woodwind', cls: 'aspect-[4/3]' },
  { src: '/photos/keyboard-trio.jpg', label: 'Keys', cls: 'aspect-[4/3]' },
]

const TRACKS = [
  { title: 'Hallelujah (Live)', meta: 'Sunday Service — 2026' },
  { title: 'Great Is Thy Faithfulness', meta: 'Easter Special — 2026' },
  { title: 'We Worship You', meta: 'Christmas Concert — 2025' },
]

const EVENTS = [
  { day: '18', month: 'May', name: 'Sunday Worship Service', location: 'DLBC Makurdi Main Auditorium', time: '8:00 AM' },
  { day: '01', month: 'Jun', name: 'Youth Convention Choir Night', location: 'DLBC Makurdi Main Auditorium', time: '6:00 PM' },
  { day: '15', month: 'Jun', name: 'Choir Rehearsal & Fellowship', location: 'DLBC Youth Hall', time: '4:00 PM' },
]

const eyebrow = 'font-display text-[11px] tracking-[0.28em] uppercase'

export default function HomePage() {
  return (
    <>
      <Nav />
      <main className="flex-1 bg-[#0A0C11] text-white overflow-x-clip">

        {/* ── HERO ── */}
        <section className="relative min-h-[100svh] flex flex-col justify-end overflow-hidden">
          <HeroMedia slides={HERO_SLIDES} tone="dark" />

          <div className="relative z-10 w-full px-6 sm:px-10 pb-12 sm:pb-16 pt-40"><div className="max-w-6xl mx-auto">
            <Reveal>
              <p className={`${eyebrow} text-white/70 mb-6 flex items-center gap-3`}>
                <span className="w-1.5 h-1.5 rounded-full bg-red" />
                Deeper Life Youth Choir · Makurdi
              </p>
            </Reveal>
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
                  <Link href="/join" className="bg-red text-white text-[14px] font-medium px-7 py-3.5 rounded-full hover:brightness-110 transition">
                    Join the choir
                  </Link>
                  <Link href="/music" className="border border-white/30 text-white text-[14px] px-7 py-3.5 rounded-full hover:bg-white/10 transition-colors">
                    Listen now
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
        <section className="py-24 sm:py-36 px-6 sm:px-10">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-[1.1fr_1fr] gap-14 lg:gap-24 items-center">
            <div>
              <Reveal><p className={`${eyebrow} text-red mb-5`}>Who we are</p></Reveal>
              <Reveal delay={0.05}>
                <h2 className="font-display font-semibold leading-[1.02] tracking-tight text-[clamp(2.4rem,6vw,4.4rem)]">
                  More than music.<br /><span className="font-accent italic font-normal text-white/55">A ministry.</span>
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-8 text-white/65 text-[16px] sm:text-[17px] leading-[1.8] max-w-lg font-normal">
                  The DLBC Makurdi Youth Choir is a Spirit-led worship ministry born out of a hunger for authentic
                  praise. Young voices committed to excellence in worship, discipleship in community, and the glory
                  of God in every note.
                </p>
              </Reveal>
              <Reveal delay={0.15}>
                <dl className="mt-12 grid grid-cols-3 gap-6 max-w-lg">
                  {[['460+', 'Members'], ['5+', 'Years'], ['100+', 'Performances']].map(([n, l]) => (
                    <div key={l} className="border-t border-white/15 pt-4 flex flex-col-reverse justify-end">
                      <dt className="order-2 text-[11px] tracking-[0.2em] uppercase text-white/45 mt-1">{l}</dt>
                      <dd className="font-display font-semibold text-[clamp(1.9rem,4vw,2.8rem)] leading-none">{n}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
              <Reveal delay={0.2}>
                <Link href="/about" className="inline-flex items-center gap-2 mt-10 text-[14px] text-white border-b border-white/30 pb-1 hover:border-white transition-colors">
                  Read our story <span aria-hidden="true">→</span>
                </Link>
              </Reveal>
            </div>
            <Reveal direction="right">
              <div className="relative aspect-[4/5] rounded-[28px] overflow-hidden ring-1 ring-white/10">
                <Image src="/photos/duet-mics.jpg" alt="Choir members singing into microphones" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0C11]/60 via-transparent to-transparent" />
              </div>
            </Reveal>
          </div>
        </section>

        {/* ── THE BAND ── */}
        <section className="pb-24 sm:pb-36 px-6 sm:px-10">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10 sm:mb-14">
              <div>
                <Reveal><p className={`${eyebrow} text-red mb-5`}>The band</p></Reveal>
                <Reveal delay={0.05}>
                  <h2 className="font-display font-semibold leading-[1.02] tracking-tight text-[clamp(2.2rem,5vw,3.8rem)]">
                    Every instrument,<br /><span className="font-accent italic font-normal text-white/55">one offering.</span>
                  </h2>
                </Reveal>
              </div>
              <Reveal delay={0.1}>
                <Link href="/gallery" className="text-[14px] text-white border-b border-white/30 pb-1 hover:border-white transition-colors self-start sm:self-auto">
                  Full gallery <span aria-hidden="true">→</span>
                </Link>
              </Reveal>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
              {BAND.map((b, i) => (
                <Reveal key={b.src} delay={i * 0.05} className={`${b.cls}`}>
                  <div className="relative h-full w-full min-h-[10rem] rounded-2xl overflow-hidden ring-1 ring-white/10 group">
                    <Image src={b.src} alt={b.label} fill sizes="(min-width: 640px) 25vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A0C11]/80 via-transparent to-transparent" />
                    <span className="absolute left-4 bottom-3.5 font-accent italic text-[18px] sm:text-[20px]">{b.label}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── LIFE TOGETHER ── */}
        <section className="bg-[#10131A] text-ink py-24 sm:py-36 px-6 sm:px-10">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-14 lg:gap-24 items-center">
            <Reveal>
              <div className="relative aspect-[4/5] sm:aspect-[5/4] rounded-[28px] overflow-hidden">
                <Image src="/photos/group-photo-outdoor-colorful.jpg" alt="Choir members together outdoors" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
              </div>
            </Reveal>
            <div>
              <Reveal><p className={`${eyebrow} text-red mb-5`}>Life together</p></Reveal>
              <Reveal delay={0.05}>
                <h2 className="font-display font-semibold leading-[1.02] tracking-tight text-[clamp(2.4rem,6vw,4.2rem)]">
                  Not just rehearsals.<br /><span className="font-accent italic font-normal text-blue">Family.</span>
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-8 text-ink-muted text-[16px] sm:text-[17px] leading-[1.8] max-w-lg font-normal">
                  Beyond the stage, we do life together: small discipleship circles, fellowship evenings, and quiet
                  check-ins that have nothing to do with music. You&apos;re joining people who will pray for you,
                  show up for you, and grow with you.
                </p>
              </Reveal>
              <Reveal delay={0.15}>
                <Link href="/join" className="inline-block mt-10 bg-red text-white text-[14px] font-medium px-7 py-3.5 rounded-full hover:brightness-110 transition-colors">
                  See how to join
                </Link>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ── MUSIC ── */}
        <section className="py-24 sm:py-36 px-6 sm:px-10">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10 sm:mb-14">
              <div>
                <Reveal><p className={`${eyebrow} text-red mb-5`}>Our sound</p></Reveal>
                <Reveal delay={0.05}>
                  <h2 className="font-display font-semibold leading-[1.02] tracking-tight text-[clamp(2.2rem,5vw,3.8rem)]">Latest releases</h2>
                </Reveal>
              </div>
              <Reveal delay={0.1}>
                <Link href="/music" className="text-[14px] text-white border-b border-white/30 pb-1 hover:border-white transition-colors self-start sm:self-auto">
                  Hear more <span aria-hidden="true">→</span>
                </Link>
              </Reveal>
            </div>
            <ol className="border-t border-white/10">
              {TRACKS.map((t, i) => (
                <Reveal key={t.title} delay={i * 0.06}>
                  <li className="group flex items-center gap-5 sm:gap-8 py-6 sm:py-7 border-b border-white/10 hover:bg-white/[0.03] transition-colors px-1 sm:px-3">
                    <span className="font-display text-[15px] text-white/35 w-6 tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-display text-[clamp(1.2rem,2.6vw,1.7rem)] leading-tight truncate">{t.title}</h3>
                      <p className="text-[13px] text-white/45 mt-1">{t.meta}</p>
                    </div>
                    {/* TODO: wire up real audio src once recordings are available */}
                    <Link href="/music" aria-label={`Open ${t.title}`} className="w-12 h-12 shrink-0 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-[#0A0C11] transition-colors">
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true"><path d="M3 1.5v11L12.5 7z" /></svg>
                    </Link>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* ── EVENTS ── */}
        <section className="pb-24 sm:pb-36 px-6 sm:px-10">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10 sm:mb-14">
              <div>
                <Reveal><p className={`${eyebrow} text-red mb-5`}>What&apos;s coming</p></Reveal>
                <Reveal delay={0.05}>
                  <h2 className="font-display font-semibold leading-[1.02] tracking-tight text-[clamp(2.2rem,5vw,3.8rem)]">Upcoming events</h2>
                </Reveal>
              </div>
              <Reveal delay={0.1}>
                <Link href="/events" className="text-[14px] text-white border-b border-white/30 pb-1 hover:border-white transition-colors self-start sm:self-auto">
                  See all events <span aria-hidden="true">→</span>
                </Link>
              </Reveal>
            </div>
            <div className="grid gap-3 sm:gap-4">
              {EVENTS.map((e, i) => (
                <Reveal key={e.name} delay={i * 0.06}>
                  <div className="flex items-center gap-5 sm:gap-8 rounded-2xl bg-white/[0.04] ring-1 ring-white/10 px-5 sm:px-8 py-5 sm:py-6">
                    <div className="text-center shrink-0 w-14">
                      <span className="font-display font-semibold text-[2rem] leading-none block">{e.day}</span>
                      <span className="text-[11px] tracking-[0.22em] uppercase text-red">{e.month}</span>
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
          </div>
        </section>

        {/* ── JOIN CTA ── */}
        <section className="relative overflow-hidden px-6 sm:px-10 py-28 sm:py-44">
          <Image src="/photos/choir-doorway-wide.jpg" alt="" fill sizes="100vw" className="object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A0C11] via-[#0A0C11]/55 to-[#0A0C11]" />
          <div className="relative max-w-3xl mx-auto text-center">
            <Reveal><p className={`${eyebrow} text-white/70 mb-6`}>Be part of it</p></Reveal>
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
              <Link href="/join" className="inline-block mt-10 bg-red text-white text-[15px] font-medium px-9 py-4 rounded-full hover:brightness-110 transition">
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
