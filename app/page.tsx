'use client'

import { useRef } from 'react'
import { 
  Hero, 
  About, 
  Services, 
  Projects, 
  Contact, 
  Stats, 
  Protocol, 
  Marquee, 
  ROI,
  Testimonials,
  Blog
} from '@/components/sections'
import { Footer } from '@/components/layout/Footer'
import { Navbar } from '@/components/layout/Navbar'

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null)

  return (
    <main ref={containerRef} className="relative bg-bg min-h-screen selection:bg-accent selection:text-bg">
      <Navbar />
      
      {/* 01 — HERO */}
      <div id="hero" className="snap-section h-[200vh] z-[1]">
        <div className="sticky top-0 h-screen w-full">
          <Hero />
        </div>
      </div>

      {/* 02 — MARQUEE */}
      <div id="marquee" className="snap-section h-screen z-[2]">
        <Marquee />
      </div>

      {/* 03 — STATS */}
      <div id="stats" className="snap-section h-screen z-[3]">
        <Stats />
      </div>

      {/* 04 — ABOUT */}
      <div id="about" className="snap-section h-screen z-[4]">
        <About />
      </div>

      {/* 05 — SERVICES */}
      <div id="services" className="snap-section h-screen z-[5]">
        <Services />
      </div>

      {/* 06 — PROTOCOL */}
      <div id="protocol" className="snap-section h-screen z-[6]">
        <Protocol />
      </div>

      {/* 07 — ROI */}
      <div id="roi" className="snap-section h-screen z-[7]">
        <ROI />
      </div>

      {/* 08 — PROJECTS */}
      <div id="projects" className="snap-section h-screen z-[8]">
        <Projects />
      </div>

      {/* 09 — TESTIMONIALS */}
      <div id="testimonials" className="snap-section h-screen z-[9]">
        <Testimonials />
      </div>

      {/* 10 — BLOG */}
      <div id="blog" className="snap-section h-screen z-[10]">
        <Blog />
      </div>

      {/* 11 — CONTACT */}
      <div id="contact" className="snap-section h-screen z-[11]">
        <Contact />
      </div>

      {/* FOOTER */}
      <div className="snap-section h-screen relative z-[12]">
        <Footer />
      </div>
    </main>
  )
}
