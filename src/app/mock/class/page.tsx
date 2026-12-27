/* eslint-disable @next/next/no-img-element */
import Page, { card, primary } from '@/components/Page'
import AudioPlayer from '@/components/AudioPlayer'
import { HugeiconsIcon } from '@hugeicons/react'
import { Calendar03Icon, Location01Icon, Video01Icon, File02Icon, SquareLock02Icon, PlayIcon } from '@hugeicons/core-free-icons'

// Mockup: day, time, place and the lesson notes are placeholders until the teacher gives them.
const LATER = [['Week 2', 'Solfa and finding your pitch'], ['Week 3', 'Breathing and tone'], ['Week 4', 'Singing in parts']]

export default function ClassMock() {
  return (
    <Page first="Music" second="class." note="Free lessons in January, for choir members.">
      <div className="rounded-[28px] bg-[#f3f1ec] text-[#161613] overflow-hidden">
        <img src="/illustrations/stand.svg" alt="" className="w-full max-h-64 pt-4" />
        <div className="p-6">
          <p className="font-display font-bold text-[26px] leading-tight">Starts in January</p>
          <p className="mt-3 flex items-center gap-2 text-[15px]"><HugeiconsIcon icon={Calendar03Icon} size={18} /> Day and time to be set</p>
          <p className="mt-1.5 flex items-center gap-2 text-[15px]"><HugeiconsIcon icon={Location01Icon} size={18} /> Place to be set</p>
          <p className="mt-3 text-[14px] text-[#161613]/60">Taught by Victor · @victor</p>
          <button className={`${primary} !bg-[#161613] !text-white w-full mt-5`}>I&apos;m in</button>
        </div>
      </div>

      <h2 className="font-display font-semibold text-[30px] mt-12 mb-4">Lessons</h2>
      <div className={`${card} p-5`}>
        <p className="text-[13px] text-[#A9D5B5]">Week 1 · open</p>
        <h3 className="font-display font-bold text-[24px] leading-tight mt-1">Rhythm and counting</h3>
        <p className="mt-2 text-[15px] text-white/65">Your notes for the week show here: what was taught, and what to practise before next class.</p>
        <div className="relative mt-4 aspect-video rounded-2xl bg-white/[0.06] border border-white/10 flex items-center justify-center">
          <span className="w-14 h-14 rounded-full bg-ink text-[#0A0C11] flex items-center justify-center"><HugeiconsIcon icon={PlayIcon} size={22} fill="currentColor" /></span>
          <span className="absolute left-4 bottom-3 flex items-center gap-2 text-[13px] text-white/60"><HugeiconsIcon icon={Video01Icon} size={16} /> Lesson video</span>
        </div>
        <p className="mt-5 mb-1 text-[13px] text-white/50">Practice audio</p>
        <AudioPlayer src="/none.mp3" title="Clap along" />
        <div className="mt-4 flex items-center gap-3 rounded-2xl border border-white/10 p-4 text-[15px]"><HugeiconsIcon icon={File02Icon} size={18} /> Worksheet (PDF)</div>
      </div>

      <ul className="mt-3 flex flex-col gap-2.5">
        {LATER.map(([week, title]) => (
          <li key={week} className={`${card} flex items-center gap-4 p-4 opacity-55`}>
            <span className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center"><HugeiconsIcon icon={SquareLock02Icon} size={18} /></span>
            <span><span className="block text-[12px] text-white/55">{week}</span><span className="block font-display text-[17px]">{title}</span></span>
          </li>
        ))}
      </ul>
    </Page>
  )
}
