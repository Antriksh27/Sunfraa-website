'use client'

import React from 'react'
import { motion, Variants } from 'framer-motion'

interface ScrollRevealProps {
  children: React.ReactNode
  direction?: 'up' | 'down' | 'left' | 'right' | 'fade'
  delay?: number
  duration?: number
  className?: string
}

const variants: Record<string, Variants> = {
  up: { 
    hidden: { opacity: 0, y: 40 }, 
    visible: { opacity: 1, y: 0 } 
  },
  down: { 
    hidden: { opacity: 0, y: -40 }, 
    visible: { opacity: 1, y: 0 } 
  },
  left: { 
    hidden: { opacity: 0, x: -40 }, 
    visible: { opacity: 1, x: 0 } 
  },
  right: { 
    hidden: { opacity: 0, x: 40 }, 
    visible: { opacity: 1, x: 0 } 
  },
  fade: { 
    hidden: { opacity: 0 }, 
    visible: { opacity: 1 } 
  }
}

/**
 * ScrollReveal — Animate children into view on scroll
 * @example
 * // Fade up from below with 0.2s delay
 * <ScrollReveal direction='up' delay={0.2}>
 *   <MyComponent />
 * </ScrollReveal>
 */
export const ScrollReveal = ({
  children,
  direction = 'up',
  delay = 0,
  duration = 0.6,
  className,
}: ScrollRevealProps) => {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      variants={variants[direction]}
      transition={{ duration, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

