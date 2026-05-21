'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { MetricCard } from '@/components/ui/metric-card'
import { DataTable, TableRow, TableCell } from '@/components/ui/data-table'
import { StatusBadge } from '@/components/ui/status-badge'
import { ClientAvatar } from '@/components/ui/client-avatar'
import { formatCurrency } from '@/lib/store'
import type { Pagamento, Cliente } from '@/lib/types'
import { STATUS_PAGAMENTO } from '@/lib/types'
import type { AvatarColor } from '@/lib/types'

interface PagamentosPageProps {
  pagamentos: Pagamento[]
  clientes: Cliente[]
  addPagamento: (pagamento: Omit<Pagamento, 'id'>) => void
  totalRecebido: number
  totalPendente: number
  totalAtrasado: number
  getClienteNome: (id: number) => string
  getClienteCor: (id: number) => AvatarColor
}

export function PagamentosPage({
  pagamentos,
  clientes,
  addPagamento,
  totalRecebido,
  totalPendente,
  totalAtrasado,
  getClienteNome,
  getClienteCor,
}: PagamentosPageProps) {
  const [modalOpen, setModalOpen] = useState(false)
  const [formData, setFormData] = useState({
    clienteId: '',
    desc: '',
    valor: '',
    venc: '',
    status: 'Pendente' as Pagamento['status'],
  })

  const handleSubmit = () => {
    if (!formData.desc.trim()) {
      alert('Informe a descrição.')
      return
    }
    addPagamento({
      clienteId: Number(formData.clienteId),
      desc: formData.desc,
      valor: Number(formData.valor) || 0,
      venc: formData.venc,
      status: formData.status,
    })
    setFormData({ clienteId: '', desc: '', valor: '', venc: '', status: 'Pendente' })
    setModalOpen(false)
  }

  const openModal = () => {
    if (clientes.length > 0) {
      setFormData(prev => ({ ...prev, clienteId: String(clientes[0].id) }))
    }
    setModalOpen(true)
  }

  return (
    <div className="flex flex-col gap-5 animate-fadeUp">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-[20px] font-semibold text-text">Pagamentos</h2>
        <Button onClick={openModal} className="bg-blue text-white hover:bg-blue-light">
          + Novo pagamento
        </Button>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-3 gap-3">
        <MetricCard label="Total recebido" value={formatCurrency(totalRecebido)} />
        <MetricCard label="Pendente" value={formatCurrency(totalPendente)} />
        <MetricCard label="Atrasado" value={formatCurrency(totalAtrasado)} valueClassName="text-[#f09595]" />
      </div>

      {/* Table */}
      <div className="rounded-[16px] border border-border-color bg-card">
        <DataTable
          headers={['Cliente', 'Descrição', 'Valor', 'Vencimento', 'Status']}
          isEmpty={pagamentos.length === 0}
          emptyMessage="Nenhum pagamento cadastrado"
        >
          {pagamentos.map((pagamento) => (
            <TableRow key={pagamento.id}>
              <TableCell>
                <div className="flex items-center gap-2">
                  <ClientAvatar 
                    name={getClienteNome(pagamento.clienteId)} 
                    color={getClienteCor(pagamento.clienteId)} 
                    size="sm" 
                  />
                  <span>{getClienteNome(pagamento.clienteId)}</span>
                </div>
              </TableCell>
              <TableCell>{pagamento.desc}</TableCell>
              <TableCell className="font-medium">{formatCurrency(pagamento.valor)}</TableCell>
              <TableCell className="text-[12px] text-text2">{pagamento.venc || '—'}</TableCell>
              <TableCell><StatusBadge status={pagamento.status} /></TableCell>
            </TableRow>
          ))}
        </DataTable>
      </div>

      {/* Modal */}
      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="max-w-[480px] border-border2 bg-bg2 text-text">
          <DialogHeader>
            <DialogTitle className="text-[16px] font-semibold text-text">Novo pagamento</DialogTitle>
          </DialogHeader>

          <div>
            <label className="mb-1.5 block text-[11px] uppercase tracking-[0.06em] text-text2">Cliente</label>
            <Select value={formData.clienteId} onValueChange={(value) => setFormData({ ...formData, clienteId: value })}>
              <SelectTrigger className="border-border-color bg-bg3 text-text">
                <SelectValue placeholder="Selecione..." />
              </SelectTrigger>
              <SelectContent className="border-border-color bg-bg2">
                {clientes.map((cliente) => (
                  <SelectItem key={cliente.id} value={String(cliente.id)} className="text-text hover:bg-bg3">
                    {cliente.nome}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="mb-1.5 block text-[11px] uppercase tracking-[0.06em] text-text2">Descrição</label>
            <Input
              placeholder="Mensalidade maio / Projeto X"
              value={formData.desc}
              onChange={(e) => setFormData({ ...formData, desc: e.target.value })}
              className="border-border-color bg-bg3 text-text placeholder:text-text3 focus:border-blue"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1.5 block text-[11px] uppercase tracking-[0.06em] text-text2">Valor (R$)</label>
              <Input
                type="number"
                placeholder="0"
                value={formData.valor}
                onChange={(e) => setFormData({ ...formData, valor: e.target.value })}
                className="border-border-color bg-bg3 text-text placeholder:text-text3 focus:border-blue"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-[11px] uppercase tracking-[0.06em] text-text2">Vencimento</label>
              <Input
                type="date"
                value={formData.venc}
                onChange={(e) => setFormData({ ...formData, venc: e.target.value })}
                className="border-border-color bg-bg3 text-text placeholder:text-text3 focus:border-blue"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-[11px] uppercase tracking-[0.06em] text-text2">Status</label>
            <Select value={formData.status} onValueChange={(value) => setFormData({ ...formData, status: value as Pagamento['status'] })}>
              <SelectTrigger className="border-border-color bg-bg3 text-text">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="border-border-color bg-bg2">
                {STATUS_PAGAMENTO.map((s) => (
                  <SelectItem key={s} value={s} className="text-text hover:bg-bg3">
                    {s}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex justify-end gap-2.5 pt-4">
            <Button variant="outline" onClick={() => setModalOpen(false)} className="border-border2 bg-transparent text-text hover:bg-bg3">
              Cancelar
            </Button>
            <Button onClick={handleSubmit} className="bg-blue text-white hover:bg-blue-light">
              Salvar pagamento
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
