import * as React from 'react'
import { cn } from '@/lib/utils'

function Input({ className, type, style, ...props }: React.ComponentProps<'input'>) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        'h-9 w-full min-w-0 rounded-md border px-3 py-1 text-sm outline-none transition-colors',
        'disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}
      style={{
        background: '#111f35',
        color: '#e8f0f8',
        borderColor: 'rgba(26,111,212,0.3)',
        fontFamily: 'Space Grotesk, sans-serif',
        ...style,
      }}
      onFocus={e => {
        e.currentTarget.style.borderColor = '#1a6fd4'
        e.currentTarget.style.boxShadow = '0 0 0 3px rgba(26,111,212,0.2)'
      }}
      onBlur={e => {
        e.currentTarget.style.borderColor = 'rgba(26,111,212,0.3)'
        e.currentTarget.style.boxShadow = 'none'
      }}
      {...props}
    />
  )
}

export { Input }
