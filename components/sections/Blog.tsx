'use client'

import { useRef } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'

const BLOG_POSTS = [
  {
    title: 'THE FUTURE OF INDUSTRIAL GRID STABILITY',
    category: 'TECHNICAL_ANALYSIS',
    date: 'MAR 2026',
    readTime: '08 MIN'
  },
  {
    title: 'SCALING PHOTOVOLTAIC INFRASTRUCTURE IN GUJARAT',
    category: 'CASE_STUDY',
    date: 'FEB 2026',
    readTime: '12 MIN'
  }
]

export function Blog() {
  const containerRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    gsap.from('.blog-post', {
      opacity: 0,
      y: 20,
      stagger: 0.2,
      duration: 1,
      ease: 'power4.out',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 80%',
      }
    })
  }, { scope: containerRef })

  return (
    <section ref={containerRef} className="relative h-full bg-bg-2 border-t border-border overflow-hidden pt-[var(--nav-height)]">
      <div className="h-full flex items-center">
        <div className="container-custom">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <div className="label mb-8 text-text">10 — TECHNICAL JOURNAL</div>
            <h2 className="text-5xl md:text-8xl font-bold mb-0 leading-tight uppercase tracking-tight text-text">
              INSIGHTS & <br />
              <span className="text-muted font-medium">ANALYSIS.</span>
            </h2>
          </div>
          <div className="label !text-[12px] hover:text-accent transition-colors cursor-pointer border-b border-accent pb-2">
            VIEW ALL ENTRIES →
          </div>
        </div>

        <div className="flex flex-col gap-6">
          {BLOG_POSTS.map((post, i) => (
            <div key={i} className="blog-post flex flex-col md:flex-row justify-between items-center p-8 lg:p-12 border border-border bg-bg group hover:bg-bg-2 hover:border-accent transition-all duration-500 cursor-pointer">
              <div className="flex flex-col gap-2">
                <div className="label !text-[10px] text-accent font-bold tracking-[0.2em]">{post.category} // {post.date}</div>
                <h3 className="text-2xl md:text-4xl font-bold uppercase tracking-tighter group-hover:tracking-tight transition-all duration-700 text-text">{post.title}</h3>
              </div>
              <div className="flex items-center gap-8 mt-6 md:mt-0">
                <div className="mono text-[10px] opacity-40">{post.readTime}</div>
                <div className="w-12 h-12 border border-border flex items-center justify-center group-hover:bg-accent group-hover:border-accent group-hover:text-bg transition-all duration-500">
                  ↗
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
