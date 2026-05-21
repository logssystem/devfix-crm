import { cn } from '@/lib/utils'

interface MetricCardProps {
  icon?: string
  label: string
  value: string | number
  sub?: string
  valueClassName?: string
}

export function MetricCard({ icon, label, value, sub, valueClassName }: MetricCardProps) {
  return (
    <div className="rounded-[10px] border border-border-color bg-card p-4">
      {icon && <div className="mb-2 text-[20px]">{icon}</div>}
      <div className="mb-2 text-[11px] uppercase tracking-[0.06em] text-text3">
        {label}
      </div>
      <div className={cn('font-mono text-[24px] font-semibold text-text', valueClassName)}>
        {value}
      </div>
      {sub && (
        <div className="mt-1 text-[11px] text-text3">{sub}</div>
      )}
    </div>
  )
}

interface CardProps {
  title: string
  titleColor?: string
  dotColor?: string
  children: React.ReactNode
  className?: string
  noPadding?: boolean
}

export function Card({ title, titleColor, dotColor, children, className, noPadding }: CardProps) {
  return (
    <div className={cn('rounded-[16px] border border-border-color bg-card', noPadding ? 'p-0' : 'p-5', className)}>
      <div 
        className={cn(
          'mb-4 flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.06em]',
          titleColor || 'text-text2',
          noPadding && 'px-5 pt-5'
        )}
      >
        <span 
          className="h-1.5 w-1.5 rounded-full"
          style={{ backgroundColor: dotColor || 'var(--blue)' }}
        />
        {title}
      </div>
      {children}
    </div>
  )
}
