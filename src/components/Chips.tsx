'use client'

/** Pick one of a few, as pills. The choice travels with the form in a hidden field. */
export default function Chips({ label, name, options, value, onChange }: {
  label: string; name: string; options: string[]; value: string; onChange: (v: string) => void
}) {
  return (
    <div>
      <span className="block text-[13px] text-white/60 mb-2">{label}</span>
      <input type="hidden" name={name} value={value} />
      <div role="radiogroup" aria-label={label} className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button key={o} type="button" role="radio" aria-checked={value === o} onClick={() => onChange(o)}
            className={`px-4 py-2.5 rounded-full text-[14px] border transition-colors ${value === o ? 'bg-ink border-ink text-[#0A0C11]' : 'bg-white/[0.04] border-white/10 text-white/70 hover:border-white/40'}`}>
            {o}
          </button>
        ))}
      </div>
    </div>
  )
}
