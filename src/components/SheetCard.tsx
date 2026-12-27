/* eslint-disable @next/next/no-img-element */
import { HugeiconsIcon } from '@hugeicons/react'
import { File02Icon, Download04Icon } from '@hugeicons/core-free-icons'
import { card } from '@/components/Page'

/** A sheet on the materials page, with the top of its first page peeking out. */
export default function SheetCard({ title, href, by, preview }: { title: string; href: string; by: string | null; preview: string | null }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`${card} group block overflow-hidden hover:bg-white/[0.07]`}>
      {preview && (
        <div className="relative h-36 sm:h-44 overflow-hidden px-4 pt-4" aria-hidden="true">
          <div className="rounded-t-lg overflow-hidden bg-white shadow-[0_8px_30px_rgba(0,0,0,0.45)] transition-transform duration-300 group-hover:-translate-y-1">
            <img src={preview} alt="" loading="lazy" className="w-full" />
          </div>
          <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#14161b] to-transparent" />
        </div>
      )}
      <div className="flex items-center gap-4 p-5">
        <HugeiconsIcon icon={File02Icon} size={20} />
        <span className="flex-1 min-w-0">
          <span className="block text-[16px]">{title}</span>
          {by && <span className="block text-[13px] text-white/50 mt-0.5">Uploaded by {by}</span>}
        </span>
        <HugeiconsIcon icon={Download04Icon} size={18} className="text-white/60" />
      </div>
    </a>
  )
}
