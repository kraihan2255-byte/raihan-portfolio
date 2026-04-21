import React from 'react'
import { cn } from '@/lib/utils'

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'amber' | 'cyan' | 'neutral' | 'outline'
}

export function Badge({ className, variant = 'neutral', children, ...props }: BadgeProps) {
  const variants = {
    amber: 'bg-amber-400/10 text-amber-400 border-amber-400/20',
    cyan: 'bg-cyan-400/10 text-cyan-400 border-cyan-400/20',
    neutral: 'bg-white/5 text-neutral-400 border-white/8',
    outline: 'bg-transparent text-neutral-500 border-white/10',
  }

  return (
    <span
      className={cn(
        'inline-flex items-center px-2 py-0.5 rounded text-xs font-mono border tracking-wide',
        variants[variant],
        className,
      )}
      {...props}
    >
      {children}
    </span>
  )
}
