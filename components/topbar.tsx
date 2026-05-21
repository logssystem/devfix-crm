'use client'

import { formatDate } from '@/lib/store'

const PAGE_TITLES = {
  dashboard: 'Painel',
  motivacao: 'Motivação',
  clientes: 'Clientes',
  projetos: 'Projetos',
  demandas: 'Demandas',
  pagamentos: 'Pagamentos',
}

interface TopbarProps {
  currentPage: keyof typeof PAGE_TITLES
}

export function Topbar({ currentPage }: TopbarProps) {
  return (
    <div className="flex shrink-0 items-center justify-between border-b border-border-color bg-bg2 px-6 py-4">
      <h1 className="text-[16px] font-semibold text-text">
        {PAGE_TITLES[currentPage]}
      </h1>
      <div className="font-mono text-[12px] text-text2">
        {formatDate()}
      </div>
    </div>
  )
}
