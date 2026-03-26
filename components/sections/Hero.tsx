'use client'

import { useRef, useEffect, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

// CRITICAL: Register ScrollTrigger for cinematic industrial scrubbing
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [frameText, setFrameText] = useState('STATUS: OPERATIONAL // 2026.03.26')
  const framesRef = useRef<HTMLImageElement[]>([])
  const totalFrames = 188
  const [isLoaded, setIsLoaded] = useState(false)

  useGSAP(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d', { alpha: false })
    if (!ctx) return

    let currentFrameIndex = 0

    const drawFrame = (img: HTMLImageElement) => {
      if (!img || !img.complete || img.naturalWidth === 0) return
      
      const scale = Math.max(window.innerWidth / img.width, window.innerHeight / img.height)
      const x = (window.innerWidth - img.width * scale) / 2
      const y = (window.innerHeight - img.height * scale) / 2
      
      canvas.width = window.innerWidth * window.devicePixelRatio
      canvas.height = window.innerHeight * window.devicePixelRatio
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio)
      
      ctx.fillStyle = '#F2F0E9' // Match global bg to prevent flickering
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      ctx.drawImage(img, x, y, img.width * scale, img.height * scale)
    }

    const preloadFrames = async () => {
      const promises: Promise<void>[] = []
      for (let i = 1; i <= totalFrames; i++) {
        const img = new Image()
        const promise = new Promise<void>((resolve) => {
          img.onload = () => resolve()
          img.onerror = () => resolve()
          img.src = `/frames/ezgif-frame-${i.toString().padStart(3, '0')}.jpg`
        })
        framesRef.current.push(img)
        promises.push(promise)
      }
      await Promise.all(promises)
      setIsLoaded(true)
      drawFrame(framesRef.current[0])
    }

    preloadFrames()

    // Cinematic Scrub Trigger
    ScrollTrigger.create({
      trigger: '#hero',
      start: 'top top',
      end: 'bottom bottom', // Use the 200vh height from wrapper for full scrubbing
      scrub: 0.5,
      onUpdate: (self) => {
        const frameIndex = Math.floor(self.progress * (totalFrames - 1))
        if (frameIndex !== currentFrameIndex && framesRef.current[frameIndex]) {
          requestAnimationFrame(() => drawFrame(framesRef.current[frameIndex]))
          currentFrameIndex = frameIndex
          const sec = (frameIndex / 24).toFixed(2)
          setFrameText(`00:00:${sec.padStart(5, '0')} // FRAME ${frameIndex.toString().padStart(4, '0')}`)
        }
      }
    })

    // Reveal animations
    const tl = gsap.timeline({ delay: 0.8 })
    tl.from('.hero-content > *', {
      y: 60,
      opacity: 0,
      duration: 1.5,
      stagger: 0.2,
      ease: 'power4.out'
    })

  }, { scope: containerRef })

  // Handle Resize for Canvas
  useEffect(() => {
    const handleResize = () => {
      if (framesRef.current.length > 0) {
        // Redraw current frame on resize
        // (Simplified for performance, assuming GSAP handles layout)
      }
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <section ref={containerRef} className="relative w-full h-screen overflow-hidden bg-bg">
      <canvas 
        ref={canvasRef} 
        className="absolute inset-0 w-full h-full z-0 opacity-40 pointer-events-none" 
      />
      <div className="technical-grid absolute inset-0 z-0 opacity-[0.08] pointer-events-none" />
      
      {/* Structural Protective Gradient for Text Visibility */}
      <div className="absolute top-0 left-0 w-full md:w-2/3 h-full z-[5] bg-gradient-to-r from-bg via-bg/90 to-transparent pointer-events-none" />
      
      <div className="h-full flex items-center relative z-10 pt-[var(--nav-height)]">
        <div className="container-custom hero-content">
          <div className="label mono mb-8 text-text">01 — INFRASTRUCTURE OF SOLAR INDIA</div>
          <h1 className="text-[clamp(48px,9vw,140px)] font-bold mb-10 leading-[0.9] max-w-[1200px] tracking-tight uppercase">
            PRECISION ENERGY.<br />
            <span className="text-muted">MEGAWATT SCALE.</span>
          </h1>
          <p className="text-xl text-muted max-w-[560px] mb-14 leading-relaxed uppercase tracking-tighter font-medium">
            Sunfraa engineers high-performance solar infrastructure for India's leading industrial and corporate giants. Zero residential. Zero compromise.
          </p>
          <div className="flex flex-wrap gap-6 items-center">
            <button className="px-12 py-6 text-[11px] font-bold tracking-[0.4em] uppercase bg-text text-bg hover:bg-accent transition-all duration-300">
              Request Free Audit
            </button>
            <button className="px-12 py-6 text-[11px] font-bold tracking-[0.4em] uppercase border border-border text-text hover:border-text transition-all duration-300">
              Technical Specs
            </button>
          </div>
        </div>
      </div>

      {/* Industrial Overlay Elements */}
      <div className="absolute bottom-16 left-12 md:left-24 font-mono text-[10px] text-muted tracking-[0.2em] z-20 bg-bg/50 backdrop-blur-sm px-4 py-2 border border-border">
        {frameText}
      </div>
      
      <div className="absolute bottom-16 right-12 md:right-24 flex items-center gap-6 z-20">
        <div className="font-mono text-[10px] text-muted tracking-[0.6em] uppercase vertical-rl">
          SCROLL TO OPERATE
        </div>
        <div className="w-[1px] h-24 bg-border relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full bg-accent animate-pulse h-1/2" />
        </div>
      </div>
    </section>
  )
}
