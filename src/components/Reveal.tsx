'use client'

import { ReactNode, useEffect, useRef } from 'react'

type Direction = 'up' | 'left' | 'right'

const OFFSETS: Record<Direction, string> = {
  up: 'translateY(28px)',
  left: 'translateX(-28px)',
  right: 'translateX(28px)',
}

/**
 * Fades + slides an element in the first time it is scrolled to. The page is served with everything visible, so the
 * words never wait for scripts: only what is still below the screen once scripts run is hidden, then revealed.
 */
export default function Reveal({
  children,
  direction = 'up',
  delay = 0,
  className,
}: {
  children: ReactNode
  direction?: Direction
  delay?: number
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (el.getBoundingClientRect().top < window.innerHeight) return
    el.style.opacity = '0'
    el.style.transform = OFFSETS[direction]
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        const ease = `0.75s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s`
        el.style.transition = `opacity ${ease}, transform ${ease}`
        el.style.opacity = ''
        el.style.transform = ''
        seen.disconnect()
      },
      { rootMargin: '0px 0px -40px 0px', threshold: 0.08 },
    )
    seen.observe(el)
    return () => {
      seen.disconnect()
      el.style.opacity = ''
      el.style.transform = ''
    }
  }, [direction, delay])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
