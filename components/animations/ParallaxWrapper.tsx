'use client'

import React, { useRef } from 'react'
import { motion } from 'framer-motion'
import { useParallax } from '@/hooks/useParallax'
import { cn } from '@/lib/utils'

interface ParallaxWrapperProps {
  children: React.ReactNode
  speed?: number
  className?: string
}

/**
 * ParallaxWrapper — Adds parallax scroll effect to its children
 * @example
 * <ParallaxWrapper speed={0.3} className='absolute inset-0'>
 *   <Image src='/images/hero-solar.jpg' fill alt='Solar panels' className='object-cover opacity-20' />
 * </ParallaxWrapper>
 */
export function ParallaxWrapper({
  children,
  speed = 0.3,
  className,
}: ParallaxWrapperProps) {
  const ref = useRef<HTMLDivElement>(null)
  const { translateY } = useParallax(speed, ref)

  return (
    <motion.div
      ref={ref}
      style={{ translateY }}
      className={cn('will-change-transform', className)}
    >
      {children}
    </motion.div>
  )
}
