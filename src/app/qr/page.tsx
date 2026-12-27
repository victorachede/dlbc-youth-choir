import type { Metadata } from 'next'
import QRCode from 'qrcode'
import Page from '@/components/Page'
import { SITE_URL } from '@/lib/site'

export const metadata: Metadata = { title: 'Scan to join', robots: { index: false } }

/** A code to show on a screen or print for services: scanning it opens the Join page. */
export default async function QrPage() {
  const join = `${SITE_URL}/join`
  const svg = await QRCode.toString(join, { type: 'svg', margin: 1, color: { dark: '#0A0C11', light: '#f3f1ec' } })
  return (
    <Page first="Scan to" second="join." note="Point your phone camera at the code.">
      <div className="rounded-3xl bg-[#f3f1ec] p-5 max-w-sm [&>svg]:w-full [&>svg]:h-auto" role="img" aria-label={`QR code for ${join}`} dangerouslySetInnerHTML={{ __html: svg }} />
      <p className="mt-5 text-[14px] text-white/55 break-all">{join}</p>
    </Page>
  )
}
