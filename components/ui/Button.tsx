'use client'

import React from 'react'
import Link from 'next/link'
import { LucideIcon } from 'lucide-react'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement | HTMLAnchorElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  icon?: LucideIcon
  iconPosition?: 'left' | 'right'
  href?: string
}

export const Button = React.forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  ({ className = '', variant = 'primary', size = 'md', icon: Icon, iconPosition = 'right', href, children, ...props }, ref) => {
    
    const baseStyles = 'inline-flex items-center justify-center font-bold transition-all duration-300 rounded-none border'
    const sizeStyles = {
      sm: 'px-4 py-2 text-[10px] tracking-widest h-9',
      md: 'px-6 py-3 text-[11px] tracking-widest h-12',
      lg: 'px-10 py-4 text-xs tracking-[0.2em] h-14',
    }
    const variantStyles = {
      primary: 'bg-accent text-bg border-accent hover:bg-white hover:border-white',
      secondary: 'bg-white text-bg border-white hover:bg-accent hover:border-accent',
      outline: 'bg-transparent text-white border-white/20 hover:border-accent hover:text-accent',
      ghost: 'bg-transparent text-text/60 border-transparent hover:text-accent',
    }

    const content = (
      <>
        {Icon && iconPosition === 'left' && <Icon className="mr-2 w-4 h-4" />}
        {children}
        {Icon && iconPosition === 'right' && <Icon className="ml-2 w-4 h-4" />}
      </>
    )

    if (href) {
      return (
        <Link 
          href={href} 
          className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
          // @ts-ignore
          ref={ref}
          {...(props as any)}
        >
          {content}
        </Link>
      )
    }

    return (
      <button 
        className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
        // @ts-ignore
        ref={ref}
        {...props}
      >
        {content}
      </button>
    )
  }
)

Button.displayName = 'Button'
