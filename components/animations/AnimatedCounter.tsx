'use client'

import { useMotionValue, useSpring, useInView, motion, animate } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

interface AnimatedCounterProps {
  end: number
  suffix?: string
  prefix?: string
  label?: string
  duration?: number
  className?: string
}

/**
 * AnimatedCounter — Animated number counters for statistics
 */
export function AnimatedCounter({
  end,
  suffix = '',
  prefix = '',
  label,
  duration = 2,
  className,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLDivElement>(null)
  const motionValue = useMotionValue(0)
  const springValue = useSpring(motionValue, { stiffness: 50, damping: 20 })
  const isInView = useInView(ref, { once: true, margin: '-50px' })
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    if (isInView) {
      animate(motionValue, end, { duration })
    }
  }, [isInView, end, motionValue, duration])

  useEffect(() => {
    const unsubscribe = springValue.on('change', (latest) => {
      setDisplayValue(Math.round(latest))
    })
    return () => unsubscribe()
  }, [springValue])

  return (
    <div ref={ref} className="flex flex-col items-center">
      <motion.span className={className}>
        {prefix}{displayValue.toLocaleString()}{suffix}
      </motion.span>
      {label && (
        <span className="text-gray-500 uppercase tracking-widest text-[10px] md:text-xs font-bold mt-2">
          {label}
        </span>
      )}
    </div>
  )
}
