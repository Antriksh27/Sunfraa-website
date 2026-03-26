'use client'

import { useRef } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'

const SERVICES = [
  {
    id: '01',
    title: 'INDUSTRIAL EPC',
    description: 'Complete Engineering, Procurement, and Construction for multi-megawatt industrial solar assets. We manage the entire lifecycle from soil testing to grid-tie.',
  },
  {
    id: '02',
    title: 'O&M OPERATIONS',
    description: 'Proactive maintenance and 24/7 real-time monitoring. We guarantee 99% uptime through technical surveillance and rapid response engineering.',
  },
  {
    id: '03',
    title: 'TECHNICAL AUDIT',
    description: 'Deep-dive thermal imaging, string-level analysis, and yield optimization. We rescue underperforming assets and restore them to peak ROI.',
  },
  {
    id: '04',
    title: 'HESS STORAGE',
    description: 'Advanced Hybrid Energy Storage Systems for 100% industrial grid independence. Peak-shaving and backup solutions for zero-downtime manufacturing.',
  }
]

export function Services() {
  const containerRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    gsap.from('.service-card', {
      y: 40,
      opacity: 0,
      stagger: 0.1,
      duration: 1.2,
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
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <div className="label mb-6 text-text">05 — TECHNICAL ECOSYSTEM</div>
            <h2 className="text-5xl md:text-8xl font-bold uppercase tracking-tight leading-none text-text">
              ENGINEERING<br />
              <span className="text-muted">CAPABILITIES.</span>
            </h2>
          </div>
          <p className="text-lg text-text font-medium max-w-sm mb-4 uppercase tracking-tighter">
            End-to-end infrastructure solutions designed for the most demanding industrial environments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-border">
          {SERVICES.map((service, idx) => (
            <div 
              key={idx} 
              className="service-card group relative bg-bg p-10 border-r border-b border-border hover:bg-bg-2 transition-colors duration-500 overflow-hidden"
            >
              <div className="mb-10 mono text-[10px] text-accent tracking-[0.4em] font-bold">
                PRTCL / {service.id}
              </div>
              <h3 className="text-2xl font-bold mb-6 group-hover:text-accent transition-colors duration-300">{service.title}</h3>
              <p className="text-muted text-sm leading-relaxed mb-10">
                {service.description}
              </p>
              <div className="flex items-center gap-2 group-hover:gap-4 transition-all duration-300 transform">
                <div className="w-8 h-[1px] bg-accent" />
                <span className="mono text-[9px] text-accent tracking-[0.2em] font-bold">VIEW SPECS</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 flex justify-start">
          <button className="px-12 py-5 text-[11px] font-bold tracking-[0.3em] uppercase border border-border text-text hover:border-text transition-all duration-200 bg-transparent">
            DOWNLOAD FULL CAPABILITY STATEMENT
          </button>
        </div>
        </div>
      </div>
    </section>
  )
}
