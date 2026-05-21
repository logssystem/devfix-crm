import { cn } from '@/lib/utils'

type BadgeVariant = 'blue' | 'green' | 'amber' | 'red' | 'gray'

interface StatusBadgeProps {
  status: string
  className?: string
}

const STATUS_MAP: Record<string, BadgeVariant> = {
  'Em andamento': 'blue',
  'Concluído': 'green',
  'Aguardando cliente': 'amber',
  'Pausado': 'gray',
  'Recebido': 'green',
  'Pendente': 'amber',
  'Atrasado': 'red',
  'Ativo': 'green',
  'Alta': 'amber',
  'Urgente': 'red',
  'Normal': 'blue',
  'Baixa': 'gray',
}

const VARIANT_STYLES: Record<BadgeVariant, string> = {
  blue: 'bg-[rgba(26,111,212,0.15)] text-[#3a8ef5]',
  green: 'bg-[rgba(29,158,117,0.15)] text-[#5DCAA5]',
  amber: 'bg-[rgba(186,117,23,0.15)] text-[#EF9F27]',
  red: 'bg-[rgba(163,45,45,0.15)] text-[#f09595]',
  gray: 'bg-[rgba(122,156,197,0.1)] text-text2',
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const variant = STATUS_MAP[status] || 'gray'
  
  return (
    <span
      className={cn(
        'inline-block rounded-[20px] px-2.5 py-0.5 text-[11px] font-medium',
        VARIANT_STYLES[variant],
        className
      )}
    >
      {status}
    </span>
  )
}

interface HostBadgeProps {
  host: string
  className?: string
}

export function HostBadge({ host, className }: HostBadgeProps) {
  return (
    <span
      className={cn(
        'inline-block rounded-md border border-[rgba(26,111,212,0.2)] bg-[rgba(26,111,212,0.1)] px-2 py-0.5 font-mono text-[11px] text-blue-light',
        className
      )}
    >
      {host}
    </span>
  )
}
