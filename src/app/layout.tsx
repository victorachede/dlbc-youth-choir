import NowPlaying from '@/components/NowPlaying'
import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import { SITE_URL, SITE_NAME } from "@/lib/site";
import "./globals.css";

// One family for headings, accents and body: DM Sans, the face ASKTC uses.
const dmSans = DM_Sans({ variable: "--font-dm-sans", subsets: ["latin"], style: ["normal", "italic"] });

const DESCRIPTION =
  "The Deeper Life Youth Choir Makurdi is a Spirit-led worship ministry in Makurdi, Benue State — voices lifted in grace through music, discipleship, and community.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_NAME,
    template: `%s | ${SITE_NAME}`,
  },
  description: DESCRIPTION,
  keywords: [
    "DLBC Youth Choir",
    "Deeper Life Youth Choir Makurdi",
    "Deeper Life Bible Church Makurdi",
    "youth choir Makurdi",
    "gospel choir Nigeria",
    "worship ministry Benue State",
  ],
  authors: [{ name: SITE_NAME }],
  openGraph: {
    title: SITE_NAME,
    description: DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description: DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} h-full`}
    >
      <body className="min-h-full flex flex-col overflow-x-hidden">
        {children}
        <NowPlaying />
      </body>
    </html>
  );
}
