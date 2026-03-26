'use client'

import { useState } from 'react'

export function ROI() {
  const [load, setLoad] = useState(500) // kW

  return (
    <section className="relative h-full bg-bg-3 border-b border-border overflow-hidden pt-[var(--nav-height)]">
      <div className="h-full flex items-center">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-center">
            <div className="lg:col-span-5">
              <div className="label mb-6 text-text">07 — ROI SIMULATION</div>
              <h2 className="text-5xl md:text-8xl font-bold uppercase mb-8 leading-none text-text">THE COST OF<br /><span className="text-accent">DELAY.</span></h2>
              <p className="text-lg text-text font-medium mb-12 max-w-md uppercase tracking-tighter">
                Industrial electricity rates are accelerating. This calculator estimates the immediate impact of switching to Sunfraa solar infrastructure.
              </p>
              <div className="p-10 bg-bg border border-border">
                <div className="flex justify-between mb-6">
                  <span className="label !text-[12px]">ENTER SYSTEM SIZE</span>
                  <span className="mono font-bold text-accent text-lg">{load} kW</span>
                </div>
                <input 
                  type="range" min="100" max="5000" step="100" value={load} 
                  onChange={(e) => setLoad(parseInt(e.target.value))}
                  className="w-full accent-accent bg-bg-2 h-1 appearance-none cursor-pointer mb-12"
                />
                <div className="grid grid-cols-2 gap-px bg-border border border-border">
                  <div className="p-6 bg-bg">
                    <div className="label !text-[9px] mb-2 uppercase">ANNUAL SAVINGS</div>
                    <div className="text-3xl font-bold text-accent">₹{(load * 12.5).toLocaleString()}</div>
                  </div>
                  <div className="p-6 bg-bg">
                    <div className="label !text-[9px] mb-2 uppercase">CO2 REDUCTION</div>
                    <div className="text-3xl font-bold text-text">{(load * 0.82).toFixed(1)} T</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:col-span-7">
              <div className="relative aspect-video bg-bg border border-border overflow-hidden group">
                <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-[120px] font-bold text-text/5 mono leading-none mb-4 tracking-tighter">ROI_PRO</div>
                    <div className="label tracking-[0.4em] text-accent">VISUAL_ENGINE_STANDBY</div>
                  </div>
                </div>
                <div className="absolute bottom-8 left-8 right-8">
                  <div className="flex justify-between items-end">
                    <div className="mono text-[10px] text-muted">DATA_SOURCE: INDUSTRIAL_TARIFFF_2026</div>
                    <div className="w-12 h-12 border border-border flex items-center justify-center group-hover:bg-accent group-hover:text-bg transition-all duration-500">
                      ↗
                    </div>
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
