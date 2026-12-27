import type { Metadata } from 'next'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import Reveal from '@/components/Reveal'
import PhotoReveal from '@/components/PhotoReveal'
import Image from 'next/image'
import Link from 'next/link'
import { getDb } from '@/lib/db'
import { HugeiconsIcon } from '@hugeicons/react'
import { StarIcon, FavouriteIcon, UserGroupIcon, BookOpen01Icon, HandPrayerIcon, Plant01Icon, ArrowRight02Icon } from '@hugeicons/core-free-icons'

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'The story, values, and leadership behind the DLBC Youth Choir Makurdi — a Spirit-led worship ministry, not just a music group.',
}

const VALUES = [
  { title: 'Excellence', icon: StarIcon, text: 'God deserves our finest, at every rehearsal and service.' },
  { title: 'Authenticity', icon: FavouriteIcon, text: 'We sing what we believe and believe what we sing.' },
  { title: 'Community', icon: UserGroupIcon, text: 'A family that carries each other through life.' },
  { title: 'Discipleship', icon: BookOpen01Icon, text: 'A disciple first, a musician second.' },
  { title: 'Humility', icon: HandPrayerIcon, text: 'Voices serve the song, not themselves.' },
  { title: 'Legacy', icon: Plant01Icon, text: 'Building worship that outlasts us.' },
]

const STATS = [['460+', 'Members'], ['5+', 'Years active'], ['100+', 'Performances'], ['12', 'Voice sections']]

const LEADERS = [
  { initials: 'EO', name: 'Ezekiel Ode', role: 'Choir Master' },
  { initials: 'DO', name: 'David Oche', role: 'Assistant Choir Master' },
  { initials: 'DA', name: 'David Agber', role: 'Music Director' },
]

type Leader = { initials: string; name: string; role: string; handle?: string | null }

/** Leaders who have signed up, been marked by the dashboard and written their role. */
async function addedLeaders(): Promise<Leader[]> {
  const db = getDb()
  if (!db) return []
  try {
    const rows = (await db`select name, handle, role from members where is_leader and status = 'approved' and role is not null order by created_at`) as { name: string; handle: string | null; role: string }[]
    const already = LEADERS.map((l) => l.name.toLowerCase())
    return rows
      .filter((r) => !already.includes(r.name.toLowerCase()))
      .map((r) => ({ ...r, initials: r.name.split(/\s+/).slice(0, 2).map((w) => w[0]).join('').toUpperCase() }))
  } catch (err) {
    console.error('[about] leaders', err)
    return []
  }
}

export const revalidate = 60

const heading = 'font-display font-semibold leading-[1.02] tracking-tight text-[clamp(2.4rem,6vw,4.4rem)]'
const soft = 'font-accent italic font-normal text-white/55'

function Photo({ src, alt, shape }: { src: string; alt: string; shape: string }) {
  return (
    <PhotoReveal>
      <div className={`relative ${shape} rounded-2xl overflow-hidden ring-1 ring-white/10`}>
        <Image src={src} alt={alt} fill sizes="(min-width: 768px) 768px, 100vw" className="object-cover" />
      </div>
    </PhotoReveal>
  )
}

export default async function AboutPage() {
  const leaders: Leader[] = [...LEADERS, ...(await addedLeaders())]
  return (
    <>
      <Nav />
      <main className="flex-1 bg-[#0A0C11] text-white overflow-x-clip pt-32 sm:pt-40">
        <div className="max-w-3xl mx-auto px-6 sm:px-10 pb-24">

          <Reveal>
            <h1 className="font-display font-bold leading-[0.95] tracking-[-0.03em] text-[clamp(2.7rem,10vw,6rem)]">
              More than music.<br /><span className={soft}>A ministry.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.05}>
            <p className="mt-7 mb-10 text-white/70 text-[18px] leading-relaxed max-w-md">
              We don&apos;t perform. We pray with our voices. Every rehearsal, every stage is an altar.
            </p>
          </Reveal>
          <Photo src="/photos/lineup-formal.jpg" alt="Choir lined up and ready" shape="aspect-[4/5] sm:aspect-[4/3]" />

          <Reveal>
            <dl className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {STATS.map(([n, l]) => (
                <div key={l} className="flex flex-col-reverse items-center rounded-2xl border border-white/10 bg-white/[0.03] py-6">
                  <dt className="text-[13px] text-white/50 mt-2">{l}</dt>
                  <dd className="font-display font-bold text-[2.4rem] leading-none">{n}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <section className="pt-24 sm:pt-32">
            <Reveal><h2 className={`${heading} mb-7`}>It started in a<br /><span className={soft}>small hall.</span></h2></Reveal>
            <Reveal delay={0.05}>
              <p className="text-white/70 text-[17px] leading-[1.75]">
                A handful of young people in Makurdi, no microphones and no stage, just voices raised and a belief
                that God inhabits the praise of His people.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-5 mb-10 text-white/70 text-[17px] leading-[1.75]">
                Under Choir Master Ezekiel Ode it grew into one of the most distinctive youth worship ministries in
                Benue State, by treating music as sacred, rehearsal as discipline and community as covenant.
              </p>
            </Reveal>
            <Photo src="/photos/stage-group-photo.jpg" alt="The choir on stage" shape="aspect-[4/3]" />
          </section>

          <section className="pt-24 sm:pt-32">
            <Reveal><h2 className={`${heading} mb-8`}>What we<br /><span className={soft}>stand for.</span></h2></Reveal>
            <ul className="grid gap-2.5 sm:grid-cols-2">
              {VALUES.map((v, i) => (
                <li key={v.title}>
                  <Reveal delay={(i % 2) * 0.06} className="h-full">
                    <div className="h-full flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                      <span className="w-11 h-11 shrink-0 rounded-full bg-white/10 flex items-center justify-center">
                        <HugeiconsIcon icon={v.icon} size={20} />
                      </span>
                      <div>
                        <h3 className="font-display font-semibold text-[18px]">{v.title}</h3>
                        <p className="mt-1 text-[14px] leading-relaxed text-white/60">{v.text}</p>
                      </div>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </section>

          <Reveal>
            <blockquote className="pt-24 sm:pt-32">
              <p className="font-accent italic text-[clamp(1.9rem,5.5vw,2.8rem)] leading-[1.2]">
                &ldquo;Music is not what we do on Sundays. It is who we are every day.&rdquo;
              </p>
              <footer className="mt-5 text-[14px] text-white/55">Ezekiel Ode, Choir Master</footer>
            </blockquote>
          </Reveal>

          <section className="pt-24 sm:pt-32">
            <Reveal><h2 className={`${heading} mb-8`}>Our<br /><span className={soft}>leaders.</span></h2></Reveal>
            <ul className="flex flex-col gap-2.5">
              {leaders.map((leader, i) => (
                <li key={`${leader.name}-${i}`}>
                  <Reveal delay={(i % 4) * 0.06}>
                    {/* TODO: replace initials with a real headshot once available */}
                    <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                      <span className="w-14 h-14 shrink-0 rounded-full bg-white/10 flex items-center justify-center font-display font-semibold">{leader.initials}</span>
                      <div>
                        <h3 className="font-display font-semibold text-[18px]">{leader.name}</h3>
                        <p className="text-[14px] text-white/55">{leader.role}{leader.handle ? ` · ${leader.handle}` : ''}</p>
                      </div>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
            <Reveal>
              <Link href="/join" className="inline-flex items-center gap-2 mt-10 bg-ink text-[#0A0C11] text-[15px] font-medium px-8 py-4 rounded-full hover:brightness-90 transition">
                Join the choir <HugeiconsIcon icon={ArrowRight02Icon} size={17} />
              </Link>
            </Reveal>
          </section>

        </div>
      </main>
      <Footer />
    </>
  )
}
