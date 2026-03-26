'use client'

import { useRef } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'

const STATS = [
  { label: 'MW COMMISSIONED', value: '750+' },
  { label: 'INDUSTRIAL CLIENTS', value: '45+' },
  { label: 'GRID STABILITY', value: '99.9%' },
  { label: 'CARBON OFFSET (T)', value: '1.2M' }
]

export function Stats() {
  const containerRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    gsap.from('.stat-item', {
      y: 40,
      opacity: 0,
      stagger: 0.1,
      duration: 1,
      ease: 'power4.out',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 80%',
      }
    })
  }, { scope: containerRef })

  return (
    <section ref={containerRef} className="relative h-full bg-bg border-b border-border overflow-hidden pt-[var(--nav-height)]">
      <div className="h-full flex items-center">
        <div className="container-custom">
          <div className="label mb-12 text-text">03 — INDUSTRIAL METRICS</div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-border border border-border">
            {STATS.map((stat, idx) => (
              <div key={idx} className="stat-item bg-bg p-12 lg:p-16 group hover:bg-bg-2 transition-colors duration-500">
                <div className="label mb-6 text-accent font-bold tracking-[0.2em] group-hover:tracking-[0.3em] transition-all duration-500">{stat.label}</div>
                <div className="text-6xl lg:text-8xl font-bold tracking-tighter mb-4 text-text">{stat.value}</div>
                <div className="w-12 h-1 bg-accent/20 group-hover:w-full group-hover:bg-accent transition-all duration-700" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
