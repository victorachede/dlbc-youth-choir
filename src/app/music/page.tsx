import type { Metadata } from 'next'
import MusicClient from './MusicClient'

export const metadata: Metadata = {
  title: 'Music',
  description:
    'Worship from the DLBC Youth Choir Makurdi. Recordings are on the way.',
}

export default function MusicPage() {
  return <MusicClient />
}
