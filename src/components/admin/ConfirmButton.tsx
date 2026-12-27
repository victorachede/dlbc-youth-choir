'use client'

export default function ConfirmButton({ ask, action }: { ask: string; action: () => Promise<void> }) {
  return (
    <form action={action} onSubmit={(e) => { if (!confirm(ask)) e.preventDefault() }}>
      <button className="text-[13px] px-5 py-2 rounded-full border border-border text-ink-muted hover:text-red">Remove</button>
    </form>
  )
}
