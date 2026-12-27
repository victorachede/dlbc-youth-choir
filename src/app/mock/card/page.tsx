/* eslint-disable @next/next/no-img-element */
import QRCode from 'qrcode'
import Avatar from '@/components/attendance/Avatar'
import { PARTS, PEOPLE } from '@/components/attendance/people'

async function Card({ p }: { p: (typeof PEOPLE)[number] }) {
  const qr = await QRCode.toString(`card:${p.handle}-7Q4K`, { type: 'svg', margin: 0, color: { dark: '#161613', light: '#ffffff' } })
  const tint = PARTS[p.part]
  return (
    <div className="relative w-full aspect-[1.586] rounded-[22px] overflow-hidden bg-[#f3f1ec] text-[#161613]" style={{ boxShadow: `8px 8px 0 ${tint}` }}>
      <div className="absolute inset-x-0 top-0 h-[24%] flex items-center gap-2 px-4" style={{ background: tint }}>
        <img src="/dlbc-logo.png" alt="" className="w-6 h-6 object-contain" />
        <span className="text-[11px] font-semibold">DLBC Youth Choir Makurdi</span>
        <span className="ml-auto text-[11px] font-semibold rounded-full border-2 border-[#161613] px-2.5 py-0.5 bg-white">{p.part}</span>
      </div>
      <div className="absolute inset-x-0 bottom-0 top-[24%] flex items-center gap-3 px-4">
        <Avatar tint={tint} extra={p.extra} size={76} />
        <div className="flex-1 min-w-0">
          <p className={`font-display font-bold leading-tight break-words ${p.name.length > 8 ? 'text-[18px]' : 'text-[24px]'}`}>{p.name}</p>
          <p className="text-[12px] text-[#161613]/60 truncate">{p.handle}</p>
          <p className="text-[11px] text-[#161613]/60 mt-2">Makurdi branch</p>
        </div>
        <div className="w-[76px] shrink-0 bg-white rounded-lg p-1.5 [&>svg]:w-full [&>svg]:h-auto" dangerouslySetInnerHTML={{ __html: qr }} />
      </div>
    </div>
  )
}

export default function CardMock() {
  return (
    <main className="min-h-screen bg-[#0A0C11] text-white px-6 py-10">
      <h1 className="font-display font-bold text-[34px] leading-none">Choir cards</h1>
      <p className="text-[14px] text-white/55 mt-2 mb-8">One colour for each voice part.</p>
      <div className="flex flex-col gap-7">{PEOPLE.slice(0, 4).map((p) => <Card key={p.handle} p={p} />)}</div>
    </main>
  )
}
