'use client'

import { useState, useRef } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'

const PHASES = [
  {
    id: "01",
    title: "AUDIT & ASSESSMENT",
    description: "WE CONDUCT A DEEP-DIVE ANALYSIS OF YOUR CURRENT ENERGY FOOTPRINT AND INDUSTRIAL LOAD PROFILES.",
    specs: ["LOAD ANALYSIS", "SITE SURVEY", "ROI MODELING"],
    meta: "INITIAL_DIAGNOSTIC"
  },
  {
    id: "02",
    title: "PRECISION DESIGN",
    description: "OUR ENGINEERS CREATE A BESPOKE PHOTOVOLTAIC BLUEPRINT TAILORED TO YOUR SPECIFIC INFRASTRUCTURE.",
    specs: ["CAD DESIGN", "SHADOW ANALYSIS", "COMPONENT SELECTION"],
    meta: "ENGINEERING_LAYER"
  },
  {
    id: "03",
    title: "RAPID DEPLOYMENT",
    description: "ACCELERATED COMMISSIONING WITH ZERO-DOWNTIME INTEGRATION INTO YOUR EXISTING GRID.",
    specs: ["GRID SYNC", "SAFETY PROTOCOLS", "RAPID BUILD"],
    meta: "EXECUTION_PHASE"
  },
  {
    id: "04",
    title: "OS MANAGEMENT",
    description: "REAL-TIME MONITORING AND PERFORMANCE OPTIMIZATION VIA OUR PROPRIETARY INDUSTRIAL OS.",
    specs: ["24/7 MONITORING", "AI OPTIMIZATION", "MAINTENANCE"],
    meta: "OPERATIONAL_STABILITY"
  }
]

export function Protocol() {
  const [activePhase, setActivePhase] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const panels = gsap.utils.toArray('.phase-card')
    panels.forEach((panel: any, i) => {
      gsap.to(panel, {
        scrollTrigger: {
          trigger: panel,
          start: 'top 80%',
          end: 'bottom 20%',
          scrub: true,
          onEnter: () => setActivePhase(i),
          onEnterBack: () => setActivePhase(i),
        }
      })
    })
  }, { scope: containerRef })

  return (
    <section ref={containerRef} className="relative h-full bg-bg border-b border-border overflow-hidden pt-[var(--nav-height)]">
      <div className="h-full flex items-center">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 md:gap-24 relative items-center">
            
            <div className="lg:col-span-4 hidden lg:block">
              <div className="label mb-6 text-text">06 — THE SUNFRAA PROTOCOL</div>
              <h2 className="text-5xl md:text-7xl font-bold uppercase tracking-tight leading-none mb-16 text-text">
                TECHNICAL<br />
                <span className="text-muted font-medium">DEPLOYMENT.</span>
              </h2>
              <div className="flex flex-col gap-6">
                {PHASES.map((p, i) => (
                  <div key={p.id} className="flex items-center gap-6 group cursor-pointer" onClick={() => setActivePhase(i)}>
                    <div className={`w-12 h-[1px] transition-all duration-500 ${activePhase === i ? 'w-24 bg-accent' : 'bg-border'}`} />
                    <span className={`label !text-[12px] transition-colors duration-500 ${activePhase === i ? 'text-text' : 'text-muted'}`}>PHASE {p.id}</span>
                  </div>
                ))}
              </div>
              <div className="mt-16 p-8 border border-border bg-bg-2">
                <div className="mono text-[10px] text-accent mb-4 font-bold tracking-[0.2em]">CURRENT ENGINE STATUS</div>
                <div className="text-xs text-muted leading-relaxed uppercase">
                  SUNFRAA CORE OS V4.0.2 / PHASE_{PHASES[activePhase].id}_ACTIVE
                  <br />PRECISE LOAD: 24.5MW
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-12 max-h-[80vh] overflow-y-auto pr-4 scrollbar-hide">
              {PHASES.map((phase, idx) => (
                <div 
                  key={phase.id} 
                  className={`phase-card group p-12 lg:p-16 border border-border bg-bg-2 transition-all duration-700 ${activePhase === idx ? 'border-accent ring-1 ring-accent/10 scale-100' : 'opacity-40 scale-[0.98]'}`}
                >
                  <div className="flex flex-col md:flex-row justify-between items-start mb-12 gap-6">
                    <div>
                      <div className="label !text-[10px] mb-4 text-accent">{phase.meta}</div>
                      <h3 className="text-4xl font-bold uppercase">{phase.id} — {phase.title}</h3>
                    </div>
                    <div className="w-16 h-16 border border-border flex items-center justify-center font-bold text-2xl">
                      {phase.id}
                    </div>
                  </div>
                  <p className="text-xl text-text font-medium leading-relaxed mb-12 max-w-2xl uppercase tracking-tighter">
                    {phase.description}
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12 border-t border-border">
                    {phase.specs.map(spec => (
                      <div key={spec} className="flex items-center gap-3">
                        <div className="w-1.5 h-1.5 bg-accent" />
                        <span className="mono text-[10px] tracking-widest font-bold">{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
