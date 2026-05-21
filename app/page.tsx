'use client'

import { useState } from 'react'
import { LoginScreen } from '@/components/login-screen'
import { AppSidebar, type PageType } from '@/components/app-sidebar'
import { Topbar } from '@/components/topbar'
import { DashboardPage } from '@/components/pages/dashboard-page'
import { ClientesPage } from '@/components/pages/clientes-page'
import { ProjetosPage } from '@/components/pages/projetos-page'
import { DemandasPage } from '@/components/pages/demandas-page'
import { PagamentosPage } from '@/components/pages/pagamentos-page'
import { MotivacaoPage } from '@/components/pages/motivacao-page'
import { VitrinePage } from '@/components/pages/vitrine-page'
import { useDevFixStore } from '@/lib/store'
import { useAuth } from '@/lib/auth-context'

export default function Home() {
  const { user, loading, logout } = useAuth()
  const [currentPage, setCurrentPage] = useState<PageType>('dashboard')
  const store = useDevFixStore()

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-bg">
        <div className="font-mono text-[14px] text-text3">Carregando...</div>
      </div>
    )
  }

  if (!user) return <LoginScreen />

  return (
    <div className="flex h-screen">
      <AppSidebar currentPage={currentPage} onNavigate={setCurrentPage} onLogout={logout} />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Topbar currentPage={currentPage} />
        <main className="flex-1 overflow-y-auto p-6">

          {currentPage === 'dashboard' && (
            <DashboardPage
              clientes={store.clientes} projetos={store.projetos} pagamentos={store.pagamentos}
              projetosEmAndamento={store.projetosEmAndamento} totalRecebido={store.totalRecebido}
              totalPendente={store.totalPendente} getClienteNome={store.getClienteNome}
            />
          )}
          {currentPage === 'motivacao' && (
            <MotivacaoPage
              metas={store.metas} addMeta={store.addMeta} toggleMeta={store.toggleMeta}
              projetos={store.projetos} clientes={store.clientes} pagamentos={store.pagamentos}
            />
          )}
          {currentPage === 'vitrine' && <VitrinePage />}
          {currentPage === 'clientes' && (
            <ClientesPage
              clientes={store.clientes} addCliente={store.addCliente}
              getProjetosPorCliente={store.getProjetosPorCliente}
            />
          )}
          {currentPage === 'projetos' && (
            <ProjetosPage
              projetos={store.projetos} clientes={store.clientes} addProjeto={store.addProjeto}
              getClienteNome={store.getClienteNome} getClienteCor={store.getClienteCor}
            />
          )}
          {currentPage === 'demandas' && (
            <DemandasPage
              demandas={store.demandas} clientes={store.clientes} projetos={store.projetos}
              addDemanda={store.addDemanda} toggleDemanda={store.toggleDemanda}
              getClienteNome={store.getClienteNome}
            />
          )}
          {currentPage === 'pagamentos' && (
            <PagamentosPage
              pagamentos={store.pagamentos} clientes={store.clientes} addPagamento={store.addPagamento}
              totalRecebido={store.totalRecebido} totalPendente={store.totalPendente}
              totalAtrasado={store.totalAtrasado} getClienteNome={store.getClienteNome}
              getClienteCor={store.getClienteCor}
            />
          )}

        </main>
      </div>
    </div>
  )
}
