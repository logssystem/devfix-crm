import { cn } from '@/lib/utils'
import { getInitials } from '@/lib/store'
import type { AvatarColor } from '@/lib/types'

interface ClientAvatarProps {
  name: string
  color: AvatarColor
  size?: 'sm' | 'md'
  className?: string
}

const COLOR_STYLES: Record<AvatarColor, string> = {
  av0: 'bg-[rgba(26,111,212,0.2)] text-blue-light',
  av1: 'bg-[rgba(29,158,117,0.2)] text-[#5DCAA5]',
  av2: 'bg-[rgba(216,90,48,0.2)] text-[#F0997B]',
  av3: 'bg-[rgba(127,119,221,0.2)] text-[#AFA9EC]',
}

export function ClientAvatar({ name, color, size = 'md', className }: ClientAvatarProps) {
  const sizeClasses = size === 'sm' 
    ? 'h-6 w-6 text-[10px]' 
    : 'h-[30px] w-[30px] text-[11px]'
  
  return (
    <div
      className={cn(
        'flex shrink-0 items-center justify-center rounded-full font-semibold',
        sizeClasses,
        COLOR_STYLES[color],
        className
      )}
    >
      {getInitials(name)}
    </div>
  )
}
