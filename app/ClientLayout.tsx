'use client'

import { useState, useEffect, Suspense } from 'react'
import { usePathname, useSearchParams } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // 1. Initialize Lenis
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 2,
    })

    // 2. Connect to GSAP ticker
    function raf(time: number) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)

    lenis.on('scroll', ScrollTrigger.update)

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000)
    })

    gsap.ticker.lagSmoothing(0)

    // 3. Global Scroll Progress Bar
    const progressAnimation = gsap.to('#scroll-progress', {
      width: '100%',
      ease: 'none',
      scrollTrigger: {
        trigger: 'body',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.3,
      }
    })

    // 4. Global Refresh
    const handleLoad = () => ScrollTrigger.refresh()
    window.addEventListener('load', handleLoad)

    // 5. Custom Cursor
    const cursorDot = document.querySelector('#cursor-dot')
    const cursorRing = document.querySelector('#cursor-ring')
    
    const moveCursor = (e: MouseEvent) => {
      gsap.to(cursorDot, { x: e.clientX, y: e.clientY, duration: 0, ease: 'none' })
      gsap.to(cursorRing, { x: e.clientX, y: e.clientY, duration: 0.15, ease: 'power2.out' })
    }
    
    window.addEventListener('mousemove', moveCursor)

    return () => {
      lenis.destroy()
      gsap.ticker.remove(raf)
      progressAnimation.kill()
      window.removeEventListener('load', handleLoad)
      window.removeEventListener('mousemove', moveCursor)
    }
  }, [])

  return (
    <Suspense fallback={null}>
      <SearchParamsHandler />
      {children}
    </Suspense>
  )
}

function SearchParamsHandler() {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    setLoading(true)
    const timer = setTimeout(() => setLoading(false), 500)
    return () => clearTimeout(timer)
  }, [pathname, searchParams])

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ width: '0%', opacity: 1 }}
          animate={{ width: '100%' }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          className="fixed top-0 left-0 h-0.5 bg-amber-400 z-[100]"
        />
      )}
    </AnimatePresence>
  )
}
