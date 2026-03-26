'use client'

import { useRef } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'

export function Contact() {
  const containerRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    gsap.from('.contact-animate', {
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
    <section ref={containerRef} className="relative h-full bg-bg border-t border-border overflow-hidden pt-[var(--nav-height)]">
      <div className="technical-grid absolute inset-0 opacity-[0.03] pointer-events-none" />

      <div className="h-full flex items-center relative z-10">
        <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          
          <div className="contact-animate">
            <div className="label mb-8 text-text">11 — INITIALIZE CONSULTATION</div>
            <h2 className="text-5xl md:text-8xl font-bold mb-10 leading-tight uppercase tracking-tight text-text">
              COMMENCE <br />
              <span className="text-muted font-medium">TRANSITION.</span>
            </h2>
            <p className="text-text font-medium text-lg mb-12 max-w-md leading-relaxed uppercase tracking-tighter">
              Connect with our technical advisory team to begin your infrastructure assessment. We specialize in industrial-scale energy transitions.
            </p>
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-6 group cursor-pointer">
                <div className="w-12 h-12 border border-border flex items-center justify-center group-hover:bg-accent group-hover:border-accent group-hover:text-bg transition-all duration-500">
                  ↗
                </div>
                <div className="text-xl font-bold uppercase tracking-tighter">PROJECTS@SUNFRAA.COM</div>
              </div>
              <div className="flex items-center gap-6 group cursor-pointer">
                <div className="w-12 h-12 border border-border flex items-center justify-center group-hover:bg-accent group-hover:border-accent group-hover:text-bg transition-all duration-500">
                  ↗
                </div>
                <div className="text-xl font-bold uppercase tracking-tighter">+91 1800 200 4500</div>
              </div>
            </div>
          </div>

          <div className="contact-animate">
            <div className="p-12 border border-border bg-bg-2 relative">
              <div className="absolute top-0 right-0 p-4 mono text-[10px] text-accent font-bold opacity-30">ENCRYPTED_CHANNEL</div>
              <div className="space-y-10">
                <div className="space-y-4">
                  <div className="label !text-[10px]">YOUR_ORGANIZATION</div>
                  <input type="text" className="w-full bg-transparent border-b border-border py-4 focus:border-accent outline-none text-xl uppercase tracking-tighter" placeholder="ENTER NAME" />
                </div>
                <div className="space-y-4">
                  <div className="label !text-[10px]">TECHNICAL_SECTOR</div>
                  <select className="w-full bg-transparent border-b border-border py-4 focus:border-accent outline-none text-xl uppercase tracking-tighter cursor-pointer">
                    <option>MANUFACTURING</option>
                    <option>REAL ESTATE</option>
                    <option>LOGISTICS</option>
                    <option>OTHER</option>
                  </select>
                </div>
                <div className="pt-8">
                  <button className="w-full bg-text text-bg py-6 font-bold tracking-[0.3em] uppercase hover:bg-accent transition-all duration-500">
                    SUBMIT_INTENT
                  </button>
                </div>
              </div>
            </div>
          </div>

        </div>
        </div>
      </div>
    </section>
  )
}
