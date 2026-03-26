import { cn } from '@/lib/utils'

interface BadgeProps {
  children: React.ReactNode
  variant?: 'amber' | 'gray' | 'outline'
  className?: string
}

export function Badge({ children, variant = 'amber', className }: BadgeProps) {
  const baseStyles = 'inline-flex items-center px-3 py-1 rounded-full text-xs font-medium uppercase tracking-widest'

  const variants = {
    amber: 'bg-amber-400/20 text-amber-400',
    gray: 'bg-charcoal-700 text-gray-400',
    outline: 'border border-slate-600 text-gray-400',
  }

  return (
    <span className={cn(baseStyles, variants[variant], className)}>
      {children}
    </span>
  )
}
