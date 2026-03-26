'use client'

import { useRef } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'

const TESTIMONIALS = [
  {
    quote: "SUNFRAA'S INFRASTRUCTURE HAS TRANSFORMED OUR OPERATIONAL COST MODEL. THE PRECISION OF THEIR GRID MANAGEMENT IS UNMATCHED IN THE SECTOR.",
    author: "VIKRAM SHAH",
    role: "COO, RELIANCE INDUSTRIAL"
  },
  {
    quote: "THE TRANSITION TO SOLAR WAS EXECUTED WITH ZERO DOWNTIME. THEIR TECHNICAL PROTOCOL IS WORLD-CLASS.",
    author: "ANANYA REDDY",
    role: "DIRECTOR, GREEN LOGISTICS INDIA"
  }
]

export function Testimonials() {
  const containerRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    gsap.from('.testimonial-card', {
      opacity: 0,
      y: 30,
      stagger: 0.3,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 80%',
      }
    })
  }, { scope: containerRef })

  return (
    <section ref={containerRef} className="relative h-full bg-bg border-t border-border overflow-hidden pt-[var(--nav-height)]">
      <div className="h-full flex items-center">
        <div className="container-custom">
        <div className="label mb-8 text-text">09 — ENTERPRISE VALIDATION</div>
        <h2 className="text-5xl md:text-8xl font-bold mb-16 leading-tight uppercase tracking-tight text-text">
          MARKET <br />
          <span className="text-muted">INTELLIGENCE.</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className="testimonial-card border-l border-accent pl-10 py-4">
              <p className="text-2xl font-bold mb-8 leading-relaxed uppercase tracking-tighter text-text">
                "{t.quote}"
              </p>
              <div>
                <div className="font-bold text-accent mb-1">{t.author}</div>
                <div className="label !text-[10px]">{t.role}</div>
              </div>
            </div>
          ))}
        </div>
        </div>
      </div>
    </section>
  )
}
