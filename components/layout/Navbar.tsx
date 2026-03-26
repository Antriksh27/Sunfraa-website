'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

const NAV_LINKS = [
  { name: 'ADVANTAGE', href: '#about' },
  { name: 'ECOSYSTEM', href: '#services' },
  { name: 'PROTOCOL', href: '#protocol' },
  { name: 'PROJECTS', href: '#projects' },
  { name: 'JOURNAL', href: '#blog' },
  { name: 'CONTACT', href: '#contact' },
]

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 border-b border-border/10 h-[var(--nav-height)] flex items-center ${isScrolled ? 'bg-bg/80 backdrop-blur-xl' : 'bg-transparent'}`}>
      <div className="container-custom flex items-center justify-between w-full">
        <Link href="/" className="group flex items-center gap-3">
          <div className="w-10 h-10 border-2 border-text flex items-center justify-center font-bold text-xl group-hover:bg-text group-hover:text-bg transition-all duration-300">S</div>
          <span className="text-2xl font-bold tracking-tighter uppercase transition-colors">
            SUNFRAA
          </span>
        </Link>

        <div className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-[10px] tracking-[0.3em] font-bold text-muted hover:text-text transition-colors uppercase"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#contact" 
            className="ml-4 px-8 py-3 bg-text text-bg text-[10px] font-bold tracking-[0.2em] uppercase hover:bg-accent hover:text-bg transition-all duration-300"
          >
            GET ASSESSMENT
          </a>
        </div>

        {/* Mobile Toggle Placeholder */}
        <div className="lg:hidden w-8 h-8 border border-border flex items-center justify-center text-xs font-bold">
          III
        </div>
      </div>
    </nav>
  )
}
