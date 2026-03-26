'use client'

import { useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

const BENEFITS = [
  {
    id: '01',
    label: 'PRECISION ENGINEERING',
    title: 'INDUSTRIAL GRADE CAD DESIGN',
    description: 'Every project begins with a 3D structural analysis. We don\'t just mount panels; we engineer investments. Our team brings decades of experience in high-performance infrastructure.',
    stats: [{ value: '22%', label: 'Efficiency Increase' }, { value: '99.9%', label: 'System Uptime' }]
  },
  {
    id: '02',
    label: 'TIER-1 PROCUREMENT',
    title: 'BLOOMBERG BNEF VALIDATED',
    description: 'Meticulous sourcing of Tier-1 solar components. We only partner with Bloomberg BNEF Tier-1 rated manufacturers to ensure maximum yield and long-term asset security.',
    stats: [{ value: '25yr', label: 'Performance Life' }, { value: '12yr', label: 'Product Warranty' }]
  },
  {
    id: '03',
    label: 'MASSIVE SCALE IMPACT',
    title: 'MW-SCALE REVOLUTION',
    description: 'From 100kW commercial rooftops to multi-megawatt industrial ground-mounts. We build scalable solar assets that transform the energy profile of Indian enterprises.',
    stats: [{ value: '120MW+', label: 'Installed Cap' }, { value: '50K', label: 'Trees Saved' }]
  }
]

export function About() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)

  useGSAP(() => {
    const blocks = gsap.utils.toArray<HTMLElement>('.benefit-block')
    
    blocks.forEach((block, i) => {
      ScrollTrigger.create({
        trigger: block,
        start: 'top center',
        end: 'bottom center',
        onEnter: () => setActiveIndex(i),
        onEnterBack: () => setActiveIndex(i),
      })
    })

    gsap.to('.progress-line-fill', {
      height: '100%',
      ease: 'none',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top center',
        end: 'bottom center',
        scrub: true,
      }
    })
  }, { scope: containerRef })

  return (
    <section ref={containerRef} className="relative h-full bg-bg-2 border-y border-border overflow-hidden pt-[var(--nav-height)]">
      <div className="h-full flex items-center">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-center">
            
            <div className="lg:col-span-5 relative">
              <div>
                <div className="label mb-6 text-text">04 — THE SUNFRAA ADVANTAGE</div>
                <h2 className="text-5xl md:text-7xl font-bold mb-8 uppercase tracking-tight leading-none">
                  AUTHORITATIVE<br />
                  <span className="text-muted">INFRASTRUCTURE.</span>
                </h2>
                <p className="text-lg text-text font-medium max-w-sm mb-12 uppercase tracking-tighter">
                  We bridge the gap between abstract corporate ESG goals and physical energy reality.
                </p>
                <div className="hidden lg:block w-32 h-[1px] bg-border mb-12" />
              </div>
            </div>

            <div className="lg:col-span-1 hidden lg:flex justify-center relative h-64">
              <div className="w-[1px] h-full bg-border relative">
                <div className="progress-line-fill absolute top-0 left-0 w-full bg-accent h-0 transition-all duration-300" />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-20 max-h-[70vh] overflow-y-auto pr-4 scrollbar-hide">
              {BENEFITS.map((benefit, idx) => (
                <div 
                  key={benefit.id} 
                  className={`benefit-block transition-all duration-700 ${activeIndex === idx ? 'opacity-100' : 'opacity-20 translate-x-4'}`}
                >
                  <div className="mono text-[10px] text-accent tracking-[0.4em] mb-4">{benefit.label}</div>
                  <h3 className="text-3xl font-bold mb-6">{benefit.id} — {benefit.title}</h3>
                  <p className="text-lg text-muted mb-8 max-w-lg leading-relaxed">{benefit.description}</p>
                  <div className="flex gap-12">
                    {benefit.stats.map((stat, sIdx) => (
                      <div key={sIdx}>
                        <div className="text-4xl font-bold text-text mb-1">{stat.value}</div>
                        <div className="label !tracking-[0.2em]">{stat.label}</div>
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
