import Image from 'next/image'
import Link from 'next/link'
import { SiYoutube, SiSpotify, SiApplemusic, SiFacebook, SiInstagram } from 'react-icons/si'

const LINKS = [
  { href: '/about', label: 'About' },
  { href: '/music', label: 'Music' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/events', label: 'Events' },
  { href: '/branches', label: 'Branches' },
  { href: '/materials', label: 'Materials' },
  { href: '/blog', label: 'Blog' },
  { href: '/join', label: 'Join' },
  { href: '/status', label: 'Status' },
  { href: '/members/login', label: 'Sign in' },
  { href: '/admin/login', label: 'Leaders\u2019 dashboard' },
]

// TODO: replace href: '#' with real profile/channel URLs as they become available.
// Icons are wired up and ready — only the links themselves are placeholder.
const SOCIALS = [
  { label: 'YouTube', href: 'https://www.youtube.com/@dlsovoicebenuecentral', Icon: SiYoutube },
  { label: 'Spotify', href: '#', Icon: SiSpotify },
  { label: 'Apple Music', href: '#', Icon: SiApplemusic },
  { label: 'Facebook', href: '#', Icon: SiFacebook },
  { label: 'Instagram', href: '#', Icon: SiInstagram },
]

export default function Footer() {
  return (
    <footer className="mt-auto bg-[#0A0C11] text-white overflow-hidden">
      <div className="px-6 sm:px-10 pt-16 sm:pt-20 pb-10">
       <div className="max-w-6xl mx-auto">
        <div className="grid gap-10 sm:grid-cols-[1.2fr_1fr_1fr] border-t border-white/10 pt-12">
          <div className="flex items-start gap-3">
            <Image src="/dlbc-logo.png" alt="Deeper Life Youth Choir Makurdi" width={36} height={36} className="h-9 w-9 object-contain" />
            <div>
              <p className="font-display text-[15px] mb-1">DLBC Youth Choir</p>
              <p className="text-[13px] text-white/50">Makurdi, Benue State, Nigeria</p>
            </div>
          </div>
          <ul className="grid grid-cols-2 sm:grid-cols-1 gap-x-6 gap-y-2.5 content-start">
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-[14px] text-white/60 hover:text-white transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="flex flex-wrap gap-3 content-start">
            {/* A profile shows once it has a real address. */}
            {SOCIALS.filter((s) => s.href !== '#').map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-label={label}
                  className="w-10 h-10 flex items-center justify-center rounded-full border border-white/15 text-white/60 hover:text-white hover:border-white/50 transition-colors"
                >
                  <Icon size={16} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row justify-between gap-2 text-[12px] text-white/35">
          <p>&copy; {new Date().getFullYear()} DLBC Makurdi Youth Choir. All rights reserved.</p>
          <p>Need something like this? <a href="mailto:victorachede@gmail.com?subject=I%20need%20a%20website" className="text-white/55 hover:text-white transition-colors">Contact victorachede@gmail.com</a></p>
        </div>
       </div>
      </div>
    </footer>
  )
}
