'use client'

import { cn } from '@/lib/utils'

export type PageType = 'dashboard' | 'motivacao' | 'clientes' | 'projetos' | 'demandas' | 'pagamentos' | 'vitrine'

interface AppSidebarProps {
  currentPage: PageType
  onNavigate: (page: PageType) => void
  onLogout: () => void
}

const NAV_ITEMS = {
  principal: [
    { id: 'dashboard' as PageType, label: 'Painel', icon: DashboardIcon },
    { id: 'motivacao' as PageType, label: 'Motivação', icon: StarIcon },
    { id: 'vitrine' as PageType, label: 'Vitrine', icon: VitrineIcon },
  ],
  gestao: [
    { id: 'clientes' as PageType, label: 'Clientes', icon: UsersIcon },
    { id: 'projetos' as PageType, label: 'Projetos', icon: ProjectsIcon },
    { id: 'demandas' as PageType, label: 'Demandas', icon: CheckIcon },
    { id: 'pagamentos' as PageType, label: 'Pagamentos', icon: CardIcon },
  ],
}

export function AppSidebar({ currentPage, onNavigate, onLogout }: AppSidebarProps) {
  return (
    <div className="flex h-full w-[220px] shrink-0 flex-col border-r border-border-color bg-bg2">
      {/* Brand */}
      <div className="border-b border-border-color p-5 pb-4">
        <div className="font-mono text-[17px] text-text">
          <span className="text-blue-light">Dev</span>Fix
        </div>
        <div className="mt-0.5 text-[10px] uppercase tracking-[0.06em] text-text3">
          TECHDEV SOLUTIONS
        </div>
        <div className="font-mono text-[11px] text-blue">{'</>'}</div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-2.5">
        <div className="px-5 py-3.5 pb-1 text-[10px] uppercase tracking-[0.1em] text-text3">Principal</div>
        {NAV_ITEMS.principal.map((item) => (
          <NavItem key={item.id} icon={item.icon} label={item.label} active={currentPage === item.id} onClick={() => onNavigate(item.id)} />
        ))}

        <div className="px-5 py-3.5 pb-1 pt-4 text-[10px] uppercase tracking-[0.1em] text-text3">Gestão</div>
        {NAV_ITEMS.gestao.map((item) => (
          <NavItem key={item.id} icon={item.icon} label={item.label} active={currentPage === item.id} onClick={() => onNavigate(item.id)} />
        ))}
      </nav>

      {/* Footer */}
      <div className="flex items-center justify-between border-t border-border-color px-5 py-4 text-[11px] text-text3">
        <span className="font-mono">v1.0</span>
        <button onClick={onLogout} className="bg-transparent text-[11px] text-text3 transition-colors hover:text-[#f09595]">
          Sair
        </button>
      </div>
    </div>
  )
}

interface NavItemProps {
  icon: React.ComponentType<{ className?: string }>
  label: string
  active: boolean
  onClick: () => void
}

function NavItem({ icon: Icon, label, active, onClick }: NavItemProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'flex w-full items-center gap-2.5 border-l-2 border-transparent px-5 py-2.5 text-[13px] text-text2 transition-all select-none',
        'hover:bg-bg3 hover:text-text',
        active && 'border-l-blue-light bg-[rgba(26,111,212,0.12)] font-medium text-text'
      )}
    >
      <Icon className="h-4 w-4 shrink-0" />
      {label}
    </button>
  )
}

function DashboardIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
      <rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  )
}
function StarIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  )
}
function VitrineIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <path d="M8 21h8M12 17v4" />
      <path d="M6 7h.01M9 7h6" />
    </svg>
  )
}
function UsersIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
      <circle cx="9" cy="7" r="4" /><path d="M3 21v-2a4 4 0 014-4h4a4 4 0 014 4v2" />
      <path d="M19 8v6m-3-3h6" />
    </svg>
  )
}
function ProjectsIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
      <rect x="3" y="3" width="5" height="18" rx="1" /><rect x="10" y="8" width="5" height="13" rx="1" />
      <rect x="17" y="5" width="4" height="16" rx="1" />
    </svg>
  )
}
function CheckIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
      <path d="M9 11l3 3 8-8" />
      <path d="M21 12c0 4.97-4.03 9-9 9S3 16.97 3 12 7.03 3 12 3c1.13 0 2.2.21 3.19.59" />
    </svg>
  )
}
function CardIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
      <rect x="2" y="5" width="20" height="14" rx="2" /><path d="M2 10h20" />
    </svg>
  )
}
