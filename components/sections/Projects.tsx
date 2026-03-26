'use client'

import { useRef } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'

const PROJECTS = [
  {
    title: 'GUJARAT SOLAR PARK',
    capacity: '250MW',
    location: 'CHARANKA',
    status: 'OPERATIONAL'
  },
  {
    title: 'PAVAGADA INDUSTRIAL',
    capacity: '150MW',
    location: 'KARNATAKA',
    status: 'GRID_STABLE'
  },
  {
    title: 'BHADLA PHASE IV',
    capacity: '300MW',
    location: 'RAJASTHAN',
    status: 'MAX_YIELD'
  }
]

export function Projects() {
  const containerRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    gsap.from('.project-card', {
      x: 100,
      opacity: 0,
      stagger: 0.2,
      duration: 1.2,
      ease: 'power4.out',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 80%',
      }
    })
  }, { scope: containerRef })

  return (
    <section ref={containerRef} className="relative h-full bg-bg-2 border-b border-border overflow-hidden pt-[var(--nav-height)]">
      <div className="h-full flex items-center">
        <div className="container-custom">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <div className="label mb-6 text-text">08 — THE FLEET</div>
            <h2 className="text-5xl md:text-8xl font-bold uppercase tracking-tight leading-none text-text">
              DEPLOYED<br />
              <span className="text-muted">ASSETS.</span>
            </h2>
          </div>
          <div className="flex gap-4 mb-4">
            <div className="w-12 h-12 border border-border flex items-center justify-center cursor-pointer hover:bg-text hover:text-bg transition-all text-text">•</div>
            <div className="w-12 h-12 border border-border flex items-center justify-center cursor-pointer hover:bg-text hover:text-bg transition-all text-text">→</div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border border border-border">
          {PROJECTS.map((project, idx) => (
            <div key={idx} className="project-card bg-bg p-12 group cursor-pointer hover:bg-bg-2 transition-all duration-500">
              <div className="label mb-6 text-accent">{project.status}</div>
              <h3 className="text-3xl font-bold mb-8 uppercase tracking-tighter">{project.title}</h3>
              <div className="flex justify-between items-end">
                <div>
                  <div className="text-sm text-text font-bold mb-1 uppercase tracking-tighter">{project.location}</div>
                  <div className="text-2xl font-bold text-accent">{project.capacity}</div>
                </div>
                <div className="w-10 h-10 border border-border flex items-center justify-center group-hover:bg-accent group-hover:border-accent group-hover:text-bg transition-all">
                  →
                </div>
              </div>
            </div>
          ))}
        </div>
        </div>
      </div>
    </section>
  )
}
