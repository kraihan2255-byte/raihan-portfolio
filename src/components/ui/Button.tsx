import React from 'react'
import { cn } from '@/lib/utils'
import { useMagnetic } from '@/hooks/useMagnetic'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  magnetic?: boolean
  asChild?: boolean
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', magnetic = false, children, ...props }, forwardedRef) => {
    const { ref: magRef, onMouseMove, onMouseLeave } = useMagnetic(0.3)

    const ref = (node: HTMLButtonElement | null) => {
      (magRef as React.MutableRefObject<HTMLElement | null>).current = node
      if (typeof forwardedRef === 'function') forwardedRef(node)
      else if (forwardedRef) forwardedRef.current = node
    }

    const base = 'inline-flex items-center justify-center gap-2 font-mono text-sm tracking-wide rounded-md transition-all duration-200 select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0A]'

    const variants = {
      primary:
        'bg-amber-400 text-[#0A0A0A] font-semibold hover:bg-amber-500 active:scale-[0.97]',
      secondary:
        'bg-[#1A1A1A] text-white border border-[rgba(255,255,255,0.08)] hover:bg-[#242424] hover:border-[rgba(255,255,255,0.12)] active:scale-[0.97]',
      ghost:
        'text-neutral-400 hover:text-white hover:bg-[rgba(255,255,255,0.04)] active:scale-[0.97]',
      outline:
        'border border-amber-400/40 text-amber-400 hover:bg-amber-400/8 hover:border-amber-400 active:scale-[0.97]',
    }

    const sizes = {
      sm: 'px-3 py-1.5 text-xs',
      md: 'px-4 py-2',
      lg: 'px-6 py-3 text-base',
    }

    return (
      <button
        ref={magnetic ? ref : forwardedRef}
        className={cn(base, variants[variant], sizes[size], magnetic && 'magnetic', className)}
        onMouseMove={magnetic ? onMouseMove : undefined}
        onMouseLeave={magnetic ? onMouseLeave : undefined}
        {...props}
      >
        {children}
      </button>
    )
  },
)

Button.displayName = 'Button'
