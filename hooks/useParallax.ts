import { useScroll, useTransform, MotionValue } from 'framer-motion'
import { RefObject } from 'react'

interface UseParallaxReturn {
  translateY: MotionValue<number>
  scrollYProgress: MotionValue<number>
}

export function useParallax(
  speed: number = 0.3,
  ref?: RefObject<any>
): UseParallaxReturn {
  const { scrollYProgress } = useScroll(
    ref ? { target: ref, offset: ['start end', 'end start'] } : undefined
  )
  const translateY = useTransform(
    scrollYProgress,
    [0, 1],
    [0, speed * 200]
  )
  return { translateY, scrollYProgress }
}
