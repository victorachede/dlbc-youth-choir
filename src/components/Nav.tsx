'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'

const LINKS = [
  { href: '/about', label: 'About' },
  { href: '/music', label: 'Music' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/events', label: 'Events' },
  { href: '/blog', label: 'Blog' },
  { href: '/live', label: 'Live' },
]

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()
  // The home page is a dark stage (clear at the top, smoked glass once scrolled); every other page is still light.
  const onStage = true

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  const text = onStage || open ? 'text-white' : 'text-ink'
  const muted = onStage ? 'text-white/70 hover:text-white' : 'text-ink-muted hover:text-ink'

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-5 sm:px-10 py-4 transition-colors duration-300 ${
          onStage
            ? scrolled ? 'backdrop-blur-md bg-[#0A0C11]/80 border-b border-white/10' : 'bg-transparent'
            : 'backdrop-blur-md bg-white/80 border-b border-border'
        }`}
      >
        <Link href="/" className="flex items-center gap-3 relative z-50">
          <Image src="/dlbc-logo.png" alt="Deeper Life Youth Choir Makurdi" width={36} height={36} className="h-9 w-9 object-contain" priority />
          <span className={`font-display text-[15px] tracking-wide ${text}`}>
            Youth <span className={onStage || open ? 'text-white/60' : 'text-blue'}>Choir</span>
          </span>
        </Link>

        <ul className="hidden md:flex items-center gap-5 lg:gap-9">
          {LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`text-[13px] tracking-wide transition-colors ${
                  pathname === link.href ? (onStage ? 'text-white' : 'text-blue') : muted
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/members/login" className="text-[13px] tracking-wide text-white underline underline-offset-4">Sign in</Link>
          </li>
          <li>
            <Link
              href="/join"
              className="text-[13px] font-medium tracking-wide bg-ink text-[#0A0C11] px-5 py-2.5 rounded-full hover:brightness-90 transition"
            >
              Join the choir
            </Link>
          </li>
        </ul>

        <button
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="md:hidden relative z-50 flex flex-col justify-center gap-1.5 w-8 h-8"
        >
          <span className={`h-px w-6 transition-transform ${open || onStage ? 'bg-white' : 'bg-ink'} ${open ? 'translate-y-[3.5px] rotate-45' : ''}`} />
          <span className={`h-px w-6 transition-transform ${open || onStage ? 'bg-white' : 'bg-ink'} ${open ? '-translate-y-[3.5px] -rotate-45' : ''}`} />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-[#0A0C11] flex flex-col justify-center px-8 md:hidden"
          >
            <ul className="flex flex-col gap-2">
              {LINKS.map((link, i) => (
                <motion.li key={link.href} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 * i }}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="font-display text-[2.6rem] leading-[1.25] text-white hover:text-white/60 transition-colors"
                  >
                    {link.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/join" onClick={() => setOpen(false)} className="bg-ink text-[#0A0C11] text-[15px] font-medium px-7 py-3.5 rounded-full">
                Join the choir
              </Link>
              <Link href="/members/login" onClick={() => setOpen(false)} className="border border-white/30 text-white text-[15px] font-medium px-7 py-3.5 rounded-full">
                Sign in
              </Link>
              <Link href="/materials" onClick={() => setOpen(false)} className="border border-white/30 text-white text-[15px] font-medium px-7 py-3.5 rounded-full">
                Materials
              </Link>
            </div>
            <p className="mt-10 text-[12px] text-white/40">Makurdi, Benue State, Nigeria</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
