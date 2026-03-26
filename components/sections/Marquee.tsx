'use client'

import React from 'react'

export function Marquee() {
  return (
    <section className="relative h-full bg-bg-2 border-b border-border overflow-hidden select-none pt-[var(--nav-height)]">
      <div className="h-full flex flex-col justify-center">
        <div className="container-custom mb-24">
          <div className="label mb-8 text-text">02 — ARCHITECTURAL INTEGRITY</div>
          <h2 className="text-5xl md:text-8xl font-bold uppercase tracking-tight leading-none text-text">
            ENGINEERING <br />
            <span className="text-muted font-medium">THE TRANSITION.</span>
          </h2>
        </div>

        <div className="flex flex-col gap-4">
          {[1, 2].map((row) => (
            <div key={row} className="flex whitespace-nowrap border-y border-border py-8 overflow-hidden bg-bg">
              <div className={`flex gap-16 animate-marquee ${row === 2 ? 'direction-reverse' : ''}`}>
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="flex items-center gap-16">
                    <span className="text-6xl md:text-8xl font-bold uppercase tracking-tighter opacity-20">MAXIMUM_YIELD</span>
                    <span className="text-accent text-6xl">✦</span>
                    <span className="text-6xl md:text-8xl font-bold uppercase tracking-tighter">INDUSTRIAL_GRADE</span>
                    <span className="text-muted text-6xl">✦</span>
                    <span className="text-6xl md:text-8xl font-bold uppercase tracking-tighter opacity-20">GRID_STABILITY</span>
                    <span className="text-accent text-6xl">✦</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
