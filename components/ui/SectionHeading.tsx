import { cn } from '@/lib/utils'

interface SectionHeadingProps {
  label: string
  title: string
  subtitle?: string
  align?: 'left' | 'center'
  className?: string
}

export function SectionHeading({
  label,
  title,
  subtitle,
  align = 'center',
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'max-w-3xl mb-12 md:mb-16',
        align === 'center' ? 'mx-auto text-center' : 'text-left',
        className
      )}
    >
      <div className={cn(
        "flex items-center gap-3 mb-4",
        align === 'center' ? "justify-center" : "justify-start"
      )}>
        <div className="h-[2px] w-6 bg-amber-400" />
        <span className="text-amber-400 font-bold uppercase tracking-widest text-[10px] md:text-xs">
          {label}
        </span>
      </div>
      
      <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-black text-white leading-tight">
        {title}
      </h2>
      
      {subtitle && (
        <p className="mt-4 text-gray-400 text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
    </div>
  )
}
