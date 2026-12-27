/** Plain text in, a readable post out: a blank line starts a paragraph, "## " a heading, "> " a pulled-out line, "![words](/file)" a picture from this site. */
export default function PostBody({ text, tint }: { text: string; tint: string }) {
  return (
    <div className="flex flex-col gap-6 text-[18px] leading-[1.75] text-white/75 break-words">
      {text.split(/\n\s*\n/).map((block) => block.trim()).filter(Boolean).map((block, i) => {
        const picture = block.match(/^!\[([^\]]*)\]\((\/[\w./-]+)\)$/)
        // eslint-disable-next-line @next/next/no-img-element
        if (picture) return <img key={i} src={picture[2]} alt={picture[1]} width={400} height={400} loading="lazy" className="w-full max-w-md mx-auto h-auto rounded-[28px]" />
        if (block.startsWith('## ')) return <h2 key={i} className="font-display font-semibold text-[26px] text-white leading-tight">{block.slice(3)}</h2>
        if (block.startsWith('> ')) {
          return <blockquote key={i} className="rounded-[22px] bg-[#f3f1ec] text-[#161613] p-7 font-accent italic text-[23px] leading-snug whitespace-pre-line" style={{ boxShadow: `8px 8px 0 ${tint}` }}>{block.replace(/^> ?/gm, '')}</blockquote>
        }
        return <p key={i} className="whitespace-pre-line">{block}</p>
      })}
    </div>
  )
}
