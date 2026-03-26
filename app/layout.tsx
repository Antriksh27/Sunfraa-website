import type { Metadata } from 'next'
import { Bebas_Neue, DM_Sans, Geist_Mono } from 'next/font/google'
import './globals.css'
import { Navbar, Footer } from '@/components/layout'
import ClientLayout from './ClientLayout'

const bebasNeue = Bebas_Neue({ 
  subsets: ['latin'],
  variable: '--font-bebas-neue',
  weight: ['400']
})

const dmSans = DM_Sans({ 
  subsets: ['latin'],
  variable: '--font-dm-sans',
  weight: ['400', '500', '700']
})

const geist = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
})

export const metadata: Metadata = {
  title: 'Sunfraa Renewables | Sustainable Solar Solutions',
  description: 'Premium solar energy solutions for residential and commercial clients. Clean energy for a brighter future.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark scroll-smooth" suppressHydrationWarning>
      <body className={`${bebasNeue.variable} ${dmSans.variable} ${geist.variable} font-sans bg-[#0a0a0a] text-[#f0ede6] antialiased cursor-none`}>
        <div id="cursor-dot" className="fixed top-0 left-0 w-1.5 h-1.5 bg-accent rounded-full pointer-events-none z-[10000] -translate-x-1/2 -translate-y-1/2" />
        <div id="cursor-ring" className="fixed top-0 left-0 w-8 h-8 border border-accent/30 rounded-full pointer-events-none z-[10000] -translate-x-1/2 -translate-y-1/2" />
        <div id="scroll-progress" />
        <div className="grain-overlay" />
        <Navbar />
        <ClientLayout>
          {children}
        </ClientLayout>
      </body>
    </html>
  )
}
