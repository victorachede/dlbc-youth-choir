import type { Metadata } from 'next'
import JoinForm from './JoinForm'

export const metadata: Metadata = {
  title: 'Join the Choir',
  description:
    'Add your voice to the DLBC Youth Choir Makurdi. We welcome every voice, trained or untrained — what matters is a heart for worship.',
}

// The branch comes from the address on the server, so the form is in the page as served and shows before scripts load.
export default async function JoinPage({ searchParams }: { searchParams: Promise<{ branch?: string }> }) {
  const { branch } = await searchParams
  return <JoinForm branchFromUrl={branch} />
}
