import { cn } from '@/lib/utils'

interface CardProps {
  children: React.ReactNode
  className?: string
  hover?: boolean
}

export function Card({ children, className, hover = false }: CardProps) {
  return (
    <div
      className={cn(
        'bg-charcoal-800 border border-slate-600/50 rounded-2xl p-6 transition-all duration-300',
        hover && 'hover:border-amber-400/50 hover:shadow-glow-amber hover:-translate-y-1',
        className
      )}
    >
      {children}
    </div>
  )
}
