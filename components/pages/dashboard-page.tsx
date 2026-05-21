'use client'

import { formatCurrency } from '@/lib/store'
import type { Projeto, Pagamento, Cliente } from '@/lib/types'
import { MetricCard, Card } from '@/components/ui/metric-card'
import { DataTable, TableRow, TableCell } from '@/components/ui/data-table'
import { StatusBadge } from '@/components/ui/status-badge'
import { ProgressBar } from '@/components/ui/progress-bar'

interface DashboardPageProps {
  clientes: Cliente[]
  projetos: Projeto[]
  pagamentos: Pagamento[]
  projetosEmAndamento: number
  totalRecebido: number
  totalPendente: number
  getClienteNome: (id: number) => string
}

export function DashboardPage({
  clientes,
  projetos,
  pagamentos,
  projetosEmAndamento,
  totalRecebido,
  totalPendente,
  getClienteNome,
}: DashboardPageProps) {
  const projetosRecentes = [...projetos].slice(-5).reverse()
  const pagamentosPendentes = pagamentos.filter(p => p.status !== 'Recebido').slice(-5).reverse()

  return (
    <div className="flex flex-col gap-5 animate-fadeUp">
      {/* Metrics */}
      <div className="grid grid-cols-4 gap-3">
        <MetricCard
          icon="👥"
          label="Clientes"
          value={clientes.length}
          sub="cadastrados"
        />
        <MetricCard
          icon="🚀"
          label="Projetos ativos"
          value={projetosEmAndamento}
          sub="em andamento"
        />
        <MetricCard
          icon="✅"
          label="Recebido"
          value={formatCurrency(totalRecebido)}
          sub="este mês"
        />
        <MetricCard
          icon="⏳"
          label="A receber"
          value={formatCurrency(totalPendente)}
          sub="pendente"
        />
      </div>

      {/* Recent Projects */}
      <Card title="Projetos recentes" noPadding>
        <DataTable
          headers={['Projeto', 'Cliente', 'Status', 'Valor', 'Progresso']}
          isEmpty={projetosRecentes.length === 0}
          emptyMessage="Nenhum projeto ainda"
        >
          {projetosRecentes.map((projeto) => (
            <TableRow key={projeto.id}>
              <TableCell className="font-medium">{projeto.nome}</TableCell>
              <TableCell>{getClienteNome(projeto.clienteId)}</TableCell>
              <TableCell><StatusBadge status={projeto.status} /></TableCell>
              <TableCell>{formatCurrency(projeto.valor)}</TableCell>
              <TableCell><ProgressBar value={projeto.prog} /></TableCell>
            </TableRow>
          ))}
        </DataTable>
      </Card>

      {/* Pending Payments */}
      <Card title="Pagamentos pendentes" noPadding>
        <DataTable
          headers={['Cliente', 'Descrição', 'Valor', 'Vencimento', 'Status']}
          isEmpty={pagamentosPendentes.length === 0}
          emptyMessage="Nenhum pagamento pendente"
        >
          {pagamentosPendentes.map((pagamento) => (
            <TableRow key={pagamento.id}>
              <TableCell>{getClienteNome(pagamento.clienteId)}</TableCell>
              <TableCell>{pagamento.desc}</TableCell>
              <TableCell className="font-medium">{formatCurrency(pagamento.valor)}</TableCell>
              <TableCell className="text-[12px] text-text2">{pagamento.venc || '—'}</TableCell>
              <TableCell><StatusBadge status={pagamento.status} /></TableCell>
            </TableRow>
          ))}
        </DataTable>
      </Card>
    </div>
  )
}
