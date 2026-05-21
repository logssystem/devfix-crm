import * as React from 'react'
import { cn } from '@/lib/utils'

function Textarea({ className, style, ...props }: React.ComponentProps<'textarea'>) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        'flex min-h-16 w-full rounded-md border px-3 py-2 text-sm outline-none transition-colors',
        'disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}
      style={{
        background: '#111f35',
        color: '#e8f0f8',
        borderColor: 'rgba(26,111,212,0.3)',
        fontFamily: 'Space Grotesk, sans-serif',
        resize: 'vertical',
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

export { Textarea }
