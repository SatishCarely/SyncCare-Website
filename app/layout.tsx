import type { Metadata } from 'next'
import { DM_Serif_Display, DM_Sans, DM_Mono } from 'next/font/google'
import './globals.css'

const dmSerifDisplay = DM_Serif_Display({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-display',
})
const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-body',
})
const dmMono = DM_Mono({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-mono',
})

export const metadata: Metadata = {
  title: 'SyncCare Technologies — Intelligent Care, Synchronized',
  description: 'SyncCare Technologies is building the future of healthcare technology. Creators of Carely and Convexa.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${dmSerifDisplay.variable} ${dmSans.variable} ${dmMono.variable} bg-[#0A0A0F] text-[#F0F0F8] antialiased`}
        style={{ fontFamily: 'var(--font-body)' }}>
        {children}
      </body>
    </html>
  )
}