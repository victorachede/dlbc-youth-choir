/** A hand-drawn singing face. The extras (glasses, headphones...) are a choice each chorister would make. */
export default function Avatar({ tint, extra = 'none', size = 56, muted = false }: { tint: string; extra?: 'none' | 'glasses' | 'headphones' | 'note' | 'star'; size?: number; muted?: boolean }) {
  const ink = '#161613'
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 100 100" style={muted ? { filter: 'grayscale(1)', opacity: 0.45 } : undefined}>
      <path d="M55 17 C74 16 86 32 85 52 C85 73 71 86 52 86 C32 87 18 73 19 53 C19 33 33 18 55 17Z" fill={tint} />
      <path d="M50 13 C69 12 82 28 81 48 C81 69 67 82 49 82 C29 83 15 69 16 49 C16 29 30 14 50 13Z" fill="#fff" stroke={ink} strokeWidth="3.6" />
      <path d="M31 43 q6 -7 12 0 M55 43 q6 -7 12 0" fill="none" stroke={ink} strokeWidth="3.4" strokeLinecap="round" />
      <ellipse cx="49" cy="61" rx="8" ry="10" fill={ink} />
      {extra === 'glasses' && <path d="M27 43 a11 11 0 1 0 22 0 a11 11 0 1 0 -22 0 M50 43 a11 11 0 1 0 22 0 a11 11 0 1 0 -22 0" fill="none" stroke={ink} strokeWidth="3" />}
      {extra === 'headphones' && <><path d="M15 50 C12 0 86 -2 83 50" fill="none" stroke={ink} strokeWidth="6" strokeLinecap="round" /><rect x="7" y="42" width="15" height="24" rx="7" fill={tint} stroke={ink} strokeWidth="3.4" /><rect x="77" y="42" width="15" height="24" rx="7" fill={tint} stroke={ink} strokeWidth="3.4" /></>}
      {extra === 'note' && <><ellipse cx="80" cy="30" rx="7" ry="5.5" fill={ink} /><path d="M86 29 V8 l9 7" fill="none" stroke={ink} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" /></>}
      {extra === 'star' && <path d="M78 6 l5 10 11 1 -8 8 2 11 -10 -5 -10 5 2 -11 -8 -8 11 -1Z" fill={tint} stroke={ink} strokeWidth="3" strokeLinejoin="round" />}
    </svg>
  )
}
