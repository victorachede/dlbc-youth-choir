'use client'

import { ReactNode, useEffect, useRef } from 'react'

/**
 * A photo that stays out of sight until it is scrolled to, then opens from the bottom up while settling into place.
 * Served visible, so it still shows without scripts; only what is below the screen is hidden.
 */
export default function PhotoReveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const box = ref.current
    const photo = box?.firstElementChild as HTMLElement | null
    if (!box || !photo || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (box.getBoundingClientRect().top < window.innerHeight) return
    const hide = () => { photo.style.clipPath = 'inset(100% 0 0 0 round 24px)'; photo.style.transform = 'scale(1.18)' }
    const show = () => { photo.style.clipPath = 'inset(0 0 0 0 round 16px)'; photo.style.transform = 'scale(1)' }
    hide()
    // The outer box is watched, not the clipped photo: a fully clipped element can count as never on screen.
    const seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      const ease = `1.2s cubic-bezier(0.76, 0, 0.24, 1) ${delay}s`
      photo.style.transition = `clip-path ${ease}, transform ${ease}`
      show()
      seen.disconnect()
    }, { rootMargin: '0px 0px -18% 0px' })
    seen.observe(box)
    return () => {
      seen.disconnect()
      photo.style.clipPath = ''
      photo.style.transform = ''
      photo.style.transition = ''
    }
  }, [delay])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
