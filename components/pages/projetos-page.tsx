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
import { StatusBadge, HostBadge } from '@/components/ui/status-badge'
import { ClientAvatar } from '@/components/ui/client-avatar'
import { DataTable, TableRow, TableCell } from '@/components/ui/data-table'
import type { Projeto, Cliente } from '@/lib/types'
import { HOSPEDAGENS, STATUS_PROJETO } from '@/lib/types'

interface ProjetosPageProps {
  projetos: Projeto[]
  clientes: Cliente[]
  addProjeto: (projeto: Omit<Projeto, 'id'>) => Promise<void> | void
  getClienteNome: (id: string) => string
  getClienteCor: (id: string) => Cliente['cor']
}

const FORM_INITIAL = {
  nome: '',
  clienteId: '',
  host: 'Hostinger',
  urlSite: '',
  urlApp: '',
  prazo: '',
  valor: '',
  prog: '0',
  status: 'Em andamento' as Projeto['status'],
  desc: '',
}

export function ProjetosPage({ projetos, clientes, addProjeto, getClienteNome, getClienteCor }: ProjetosPageProps) {
  const [modalOpen, setModalOpen] = useState(false)
  const [formData, setFormData] = useState(FORM_INITIAL)
  const [saving, setSaving] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const filtered = projetos.filter(p =>
    p.nome.toLowerCase().includes(searchQuery.toLowerCase()) ||
    getClienteNome(p.clienteId).toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleSubmit = async () => {
    if (!formData.nome.trim()) { alert('Informe o nome do projeto.'); return }
    if (!formData.clienteId) { alert('Selecione o cliente.'); return }

    setSaving(true)
    try {
      const prog = Math.min(100, Math.max(0, Number(formData.prog) || 0))
      // Se prog === 100 força status Concluído
      const status: Projeto['status'] = prog === 100 ? 'Concluído' : formData.status

      await addProjeto({
        nome: formData.nome,
        clienteId: formData.clienteId,
        host: formData.host,
        urlSite: formData.urlSite,
        urlApp: formData.urlApp,
        prazo: formData.prazo,
        valor: Number(formData.valor) || 0,
        prog,
        status,
        desc: formData.desc,
      })
      setFormData(FORM_INITIAL)
      setModalOpen(false)
    } finally {
      setSaving(false)
    }
  }

  const openModal = () => {
    if (clientes.length > 0) {
      setFormData(prev => ({ ...prev, clienteId: clientes[0].id }))
    }
    setModalOpen(true)
  }

  return (
    <div className="flex flex-col gap-5 animate-fadeUp">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-[20px] font-semibold text-text">Projetos</h2>
        <Button onClick={openModal} className="bg-blue text-white hover:bg-blue-light">
          + Novo projeto
        </Button>
      </div>

      {/* Métricas rápidas */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
        {[
          { label: 'Total', valor: projetos.length, cor: '#3a8ef5' },
          { label: 'Em andamento', valor: projetos.filter(p => p.status === 'Em andamento').length, cor: '#3a8ef5' },
          { label: 'Aguardando', valor: projetos.filter(p => p.status === 'Aguardando cliente').length, cor: '#EF9F27' },
          { label: 'Concluídos', valor: projetos.filter(p => p.status === 'Concluído').length, cor: '#1d9e75' },
        ].map(({ label, valor, cor }) => (
          <div key={label} style={{
            background: '#0d1b2e', border: '1px solid rgba(26,111,212,0.18)',
            borderRadius: 12, padding: '14px 18px', textAlign: 'center',
          }}>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 24, fontWeight: 700, color: cor }}>{valor}</div>
            <div style={{ fontSize: 11, color: '#3a5f8a', marginTop: 4, fontFamily: 'Space Grotesk, sans-serif' }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Search */}
      <Input
        placeholder="Buscar projeto ou cliente..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />

      {/* Tabela */}
      <div className="rounded-[16px] border border-border-color bg-card">
        <DataTable
          headers={['Projeto', 'Cliente', 'Progresso', 'Prazo', 'Valor', 'Status']}
          isEmpty={filtered.length === 0}
          emptyMessage="Nenhum projeto cadastrado"
        >
          {filtered.map((projeto) => (
            <TableRow key={projeto.id}>
              <TableCell>
                <div>
                  <div className="font-medium text-text">{projeto.nome}</div>
                  {projeto.host && <HostBadge host={projeto.host} className="mt-1" />}
                </div>
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  <ClientAvatar name={getClienteNome(projeto.clienteId)} color={getClienteCor(projeto.clienteId)} size="sm" />
                  <span className="text-[13px] text-text2">{getClienteNome(projeto.clienteId)}</span>
                </div>
              </TableCell>
              <TableCell>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div style={{ flex: 1, height: 5, borderRadius: 99, background: 'rgba(26,111,212,0.12)', minWidth: 60 }}>
                    <div style={{
                      height: '100%', borderRadius: 99,
                      width: `${projeto.prog}%`,
                      background: projeto.prog === 100 ? '#1d9e75' : projeto.prog >= 70 ? '#3a8ef5' : projeto.prog >= 30 ? '#EF9F27' : '#f09595',
                    }} />
                  </div>
                  <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, color: '#7a9cc5', minWidth: 28 }}>
                    {projeto.prog}%
                  </span>
                </div>
              </TableCell>
              <TableCell className="text-[12px] text-text2">{projeto.prazo || '—'}</TableCell>
              <TableCell className="font-mono text-[12px] text-text">
                {projeto.valor ? `R$${projeto.valor.toLocaleString('pt-BR')}` : '—'}
              </TableCell>
              <TableCell><StatusBadge status={projeto.status} /></TableCell>
            </TableRow>
          ))}
        </DataTable>
      </div>

      {/* Modal */}
      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="max-w-[520px] border-border2 bg-bg2 text-text">
          <DialogHeader>
            <DialogTitle className="text-[16px] font-semibold text-text">Novo projeto</DialogTitle>
          </DialogHeader>

          <div className="grid grid-cols-2 gap-3">
            <div className="col-span-2">
              <label className="mb-1.5 block text-[11px] uppercase tracking-[0.06em] text-text2">Nome do projeto</label>
              <Input placeholder="Site da Clínica..." value={formData.nome} onChange={e => setFormData({ ...formData, nome: e.target.value })} />
            </div>

            <div>
              <label className="mb-1.5 block text-[11px] uppercase tracking-[0.06em] text-text2">Cliente</label>
              <Select value={formData.clienteId} onValueChange={v => setFormData({ ...formData, clienteId: v })}>
                <SelectTrigger className="border-border-color bg-bg3 text-text">
                  <SelectValue placeholder="Selecione..." />
                </SelectTrigger>
                <SelectContent className="border-border-color bg-bg2">
                  {clientes.map(c => (
                    <SelectItem key={c.id} value={c.id} className="text-text">{c.nome}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="mb-1.5 block text-[11px] uppercase tracking-[0.06em] text-text2">Hospedagem</label>
              <Select value={formData.host} onValueChange={v => setFormData({ ...formData, host: v })}>
                <SelectTrigger className="border-border-color bg-bg3 text-text">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="border-border-color bg-bg2">
                  {HOSPEDAGENS.map(h => (
                    <SelectItem key={h} value={h} className="text-text">{h}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="mb-1.5 block text-[11px] uppercase tracking-[0.06em] text-text2">URL do site</label>
              <Input placeholder="https://site.com" value={formData.urlSite} onChange={e => setFormData({ ...formData, urlSite: e.target.value })} />
            </div>

            <div>
              <label className="mb-1.5 block text-[11px] uppercase tracking-[0.06em] text-text2">URL do app/painel</label>
              <Input placeholder="https://app.site.com" value={formData.urlApp} onChange={e => setFormData({ ...formData, urlApp: e.target.value })} />
            </div>

            <div>
              <label className="mb-1.5 block text-[11px] uppercase tracking-[0.06em] text-text2">Prazo</label>
              <Input type="date" value={formData.prazo} onChange={e => setFormData({ ...formData, prazo: e.target.value })} />
            </div>

            <div>
              <label className="mb-1.5 block text-[11px] uppercase tracking-[0.06em] text-text2">Valor (R$)</label>
              <Input type="number" placeholder="5000" value={formData.valor} onChange={e => setFormData({ ...formData, valor: e.target.value })} />
            </div>

            <div>
              <label className="mb-1.5 block text-[11px] uppercase tracking-[0.06em] text-text2">Progresso (%)</label>
              <Input
                type="number" min="0" max="100"
                placeholder="0"
                value={formData.prog}
                onChange={e => setFormData({ ...formData, prog: e.target.value })}
              />
            </div>

            <div>
              <label className="mb-1.5 block text-[11px] uppercase tracking-[0.06em] text-text2">Status</label>
              <Select value={formData.status} onValueChange={v => setFormData({ ...formData, status: v as Projeto['status'] })}>
                <SelectTrigger className="border-border-color bg-bg3 text-text">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="border-border-color bg-bg2">
                  {STATUS_PROJETO.map(s => (
                    <SelectItem key={s} value={s} className="text-text">{s}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="col-span-2">
              <label className="mb-1.5 block text-[11px] uppercase tracking-[0.06em] text-text2">Descrição</label>
              <Textarea placeholder="Detalhes do projeto..." value={formData.desc} onChange={e => setFormData({ ...formData, desc: e.target.value })} style={{ minHeight: 72 }} />
            </div>
          </div>

          {/* Aviso automático */}
          <div style={{
            padding: '10px 14px', borderRadius: 8,
            background: Number(formData.prog) === 100 ? 'rgba(29,158,117,0.1)' : 'rgba(26,111,212,0.08)',
            border: `1px solid ${Number(formData.prog) === 100 ? 'rgba(29,158,117,0.3)' : 'rgba(26,111,212,0.2)'}`,
            fontSize: 12, color: Number(formData.prog) === 100 ? '#1d9e75' : '#7a9cc5',
            fontFamily: 'Space Grotesk, sans-serif',
          }}>
            {Number(formData.prog) === 100
              ? '✅ Progresso 100% — vai aparecer em Demandas como concluído'
              : `📋 Progresso ${formData.prog || 0}% — vai aparecer em Demandas como pendente`
            }
          </div>

          <div className="flex justify-end gap-2.5 pt-2">
            <Button variant="outline" onClick={() => setModalOpen(false)} className="border-border2 bg-transparent text-text hover:bg-bg3">
              Cancelar
            </Button>
            <Button onClick={handleSubmit} disabled={saving} className="bg-blue text-white hover:bg-blue-light disabled:opacity-60">
              {saving ? 'Salvando...' : 'Salvar projeto'}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
