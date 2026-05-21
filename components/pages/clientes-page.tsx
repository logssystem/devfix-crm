'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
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
import { DataTable, TableRow, TableCell } from '@/components/ui/data-table'
import { StatusBadge, HostBadge } from '@/components/ui/status-badge'
import { ClientAvatar } from '@/components/ui/client-avatar'
import type { Cliente } from '@/lib/types'
import { SEGMENTOS } from '@/lib/types'

interface ClientesPageProps {
  clientes: Cliente[]
  addCliente: (cliente: Omit<Cliente, 'id' | 'cor'>) => Promise<void> | void
  getProjetosPorCliente: (id: string) => number
}

const FORM_INITIAL = { nome: '', empresa: '', email: '', tel: '', seg: 'E-commerce', obs: '' }

export function ClientesPage({ clientes, addCliente, getProjetosPorCliente }: ClientesPageProps) {
  const [modalOpen, setModalOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [formData, setFormData] = useState(FORM_INITIAL)
  const [saving, setSaving] = useState(false)

  const filteredClientes = clientes.filter(
    c =>
      c.nome.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.seg.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleSubmit = async () => {
    if (!formData.nome.trim()) {
      alert('Informe o nome.')
      return
    }
    setSaving(true)
    try {
      await addCliente(formData)
      setFormData(FORM_INITIAL)
      setModalOpen(false)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="flex flex-col gap-5 animate-fadeUp">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-[20px] font-semibold text-text">Clientes</h2>
        <Button onClick={() => setModalOpen(true)} className="bg-blue text-white hover:bg-blue-light">
          + Novo cliente
        </Button>
      </div>

      {/* Search */}
      <div>
        <Input
          type="text"
          placeholder="Buscar cliente..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Table */}
      <div className="rounded-[16px] border border-border-color bg-card">
        <DataTable
          headers={['Nome', 'Contato', 'Segmento', 'Projetos', 'Status']}
          isEmpty={filteredClientes.length === 0}
          emptyMessage="Nenhum cliente cadastrado"
        >
          {filteredClientes.map((cliente) => (
            <TableRow key={cliente.id}>
              <TableCell>
                <div className="flex items-center gap-2.5">
                  <ClientAvatar name={cliente.nome} color={cliente.cor} />
                  <div>
                    <div className="font-medium">{cliente.nome}</div>
                    <div className="text-[11px] text-text3">{cliente.empresa || cliente.email}</div>
                  </div>
                </div>
              </TableCell>
              <TableCell className="text-[12px] text-text2">{cliente.tel || '—'}</TableCell>
              <TableCell><HostBadge host={cliente.seg} /></TableCell>
              <TableCell>{getProjetosPorCliente(cliente.id)} projeto{getProjetosPorCliente(cliente.id) !== 1 ? 's' : ''}</TableCell>
              <TableCell><StatusBadge status="Ativo" /></TableCell>
            </TableRow>
          ))}
        </DataTable>
      </div>

      {/* Modal */}
      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="max-w-[480px] border-border2 bg-bg2 text-text">
          <DialogHeader>
            <DialogTitle className="text-[16px] font-semibold text-text">Novo cliente</DialogTitle>
          </DialogHeader>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1.5 block text-[11px] uppercase tracking-[0.06em] text-text2">Nome completo</label>
              <Input
                placeholder="Maria Silva"
                value={formData.nome}
                onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-[11px] uppercase tracking-[0.06em] text-text2">Empresa</label>
              <Input
                placeholder="Empresa Ltda"
                value={formData.empresa}
                onChange={(e) => setFormData({ ...formData, empresa: e.target.value })}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1.5 block text-[11px] uppercase tracking-[0.06em] text-text2">E-mail</label>
              <Input
                type="email"
                placeholder="maria@email.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-[11px] uppercase tracking-[0.06em] text-text2">WhatsApp</label>
              <Input
                placeholder="+55 19 99999-9999"
                value={formData.tel}
                onChange={(e) => setFormData({ ...formData, tel: e.target.value })}
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-[11px] uppercase tracking-[0.06em] text-text2">Segmento</label>
            <Select value={formData.seg} onValueChange={(value) => setFormData({ ...formData, seg: value })}>
              <SelectTrigger className="border-border-color bg-bg3 text-text">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="border-border-color bg-bg2">
                {SEGMENTOS.map((seg) => (
                  <SelectItem key={seg} value={seg} className="text-text hover:bg-bg3">
                    {seg}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="mb-1.5 block text-[11px] uppercase tracking-[0.06em] text-text2">Observações</label>
            <Textarea
              placeholder="Preferências, notas importantes..."
              value={formData.obs}
              onChange={(e) => setFormData({ ...formData, obs: e.target.value })}
              style={{ minHeight: 80 }}
            />
          </div>

          <div className="flex justify-end gap-2.5 pt-4">
            <Button variant="outline" onClick={() => setModalOpen(false)} className="border-border2 bg-transparent text-text hover:bg-bg3">
              Cancelar
            </Button>
            <Button onClick={handleSubmit} disabled={saving} className="bg-blue text-white hover:bg-blue-light disabled:opacity-60">
              {saving ? 'Salvando...' : 'Salvar cliente'}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
