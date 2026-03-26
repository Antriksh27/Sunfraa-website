'use client'

import Link from 'next/link'

const FOOTER_LINKS = {
  INFRASTRUCTURE: [
    { name: 'UTILITY SCALE', href: '#' },
    { name: 'C&I SOLAR', href: '#' },
    { name: 'ENERGY STORAGE', href: '#' },
    { name: 'TECHNICAL AUDIT', href: '#' },
  ],
  COMPANY: [
    { name: 'OUR LEGACY', href: '#' },
    { name: 'CAPABILITY', href: '#' },
    { name: 'PROJECTS', href: '#' },
    { name: 'CONTACT', href: '#' },
  ],
  OPERATIONS: [
    { name: 'O&M DASHBOARD', href: '#' },
    { name: 'SAFETY PROTOCOL', href: '#' },
    { name: 'ISO COMPLIANCE', href: '#' },
  ]
}

export function Footer() {
  return (
    <footer className="bg-bg py-24 border-t border-border mt-32 relative overflow-hidden">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-16 mb-24">
          
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-8 group">
              <div className="w-12 h-12 border-2 border-text flex items-center justify-center font-bold text-2xl group-hover:bg-text group-hover:text-bg transition-all duration-300">S</div>
              <span className="text-3xl font-bold tracking-tighter">SUNFRAA</span>
            </Link>
            <p className="text-muted max-w-sm mb-12 text-sm leading-relaxed">
              We build the infrastructure of Solar India. High-performance Engineering, Procurement, and Construction for the next generation of industrial energy assets.
            </p>
            <div className="flex gap-4">
              {['LI', 'TW', 'FB', 'IG'].map((social) => (
                <Link key={social} href="#" className="w-10 h-10 border border-border flex items-center justify-center text-[10px] font-bold text-muted hover:text-bg hover:bg-text transition-all duration-300">
                  {social}
                </Link>
              ))}
            </div>
          </div>

          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title}>
              <h5 className="label mb-10 text-accent">{title}</h5>
              <ul className="space-y-4">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} className="text-xs font-bold text-muted hover:text-text transition-colors tracking-widest uppercase">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center border-t border-border pt-12 text-[9px] text-muted font-bold tracking-[0.2em] uppercase">
          <p>© 2026 SUNFRAA RENEWABLES PVT LTD. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-8 mt-4 md:mt-0">
            <span>MAHARASHTRA, INDIA</span>
            <span>LICENSED EPC OPERATOR</span>
            <span className="text-accent">V4.0.2_OS</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
