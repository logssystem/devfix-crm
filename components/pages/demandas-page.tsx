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
import { Card } from '@/components/ui/metric-card'
import { StatusBadge } from '@/components/ui/status-badge'
import { cn } from '@/lib/utils'
import type { Demanda, Cliente, Projeto } from '@/lib/types'
import { PRIORIDADES } from '@/lib/types'

interface DemandasPageProps {
  demandas: Demanda[]
  clientes: Cliente[]
  projetos: Projeto[]
  addDemanda: (demanda: Omit<Demanda, 'id' | 'done'>) => Promise<void> | void
  toggleDemanda: (id: string) => Promise<void> | void
  getClienteNome: (id: string) => string
}

export function DemandasPage({
  demandas,
  clientes,
  projetos,
  addDemanda,
  toggleDemanda,
  getClienteNome,
}: DemandasPageProps) {
  const [modalOpen, setModalOpen] = useState(false)
  const [saving, setSaving] = useState(false)
  const [formData, setFormData] = useState({
    titulo: '',
    clienteId: '',
    prio: 'Normal' as Demanda['prio'],
    desc: '',
  })

  // Demandas manuais
  const demandasPendentes = demandas.filter(d => !d.done)
  const demandasConcluidas = demandas.filter(d => d.done)

  // Projetos como demandas automáticas
  const projetosPendentes = projetos.filter(p => p.prog < 100)
  const projetosConcluidos = projetos.filter(p => p.prog === 100)

  const handleSubmit = async () => {
    if (!formData.titulo.trim()) { alert('Informe o título.'); return }
    setSaving(true)
    try {
      await addDemanda({
        titulo: formData.titulo,
        clienteId: formData.clienteId,
        prio: formData.prio,
        desc: formData.desc,
      })
      setFormData({ titulo: '', clienteId: '', prio: 'Normal', desc: '' })
      setModalOpen(false)
    } finally {
      setSaving(false)
    }
  }

  const openModal = () => {
    if (clientes.length > 0) setFormData(prev => ({ ...prev, clienteId: clientes[0].id }))
    setModalOpen(true)
  }

  return (
    <div className="flex flex-col gap-5 animate-fadeUp">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-[20px] font-semibold text-text">Demandas</h2>
        <Button onClick={openModal} className="bg-blue text-white hover:bg-blue-light">
          + Nova demanda
        </Button>
      </div>

      {/* Duas colunas */}
      <div className="grid grid-cols-2 gap-4">

        {/* Pendentes */}
        <Card title="Pendentes">
          {/* Projetos em andamento */}
          {projetosPendentes.length > 0 && (
            <div style={{ marginBottom: 12 }}>
              <div style={{ fontSize: 10, color: '#3a5f8a', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 6, fontFamily: 'Space Grotesk, sans-serif' }}>
                Projetos em andamento
              </div>
              {projetosPendentes.map(p => (
                <ProjetoItem key={p.id} projeto={p} clienteNome={getClienteNome(p.clienteId)} />
              ))}
            </div>
          )}

          {/* Demandas manuais pendentes */}
          {demandasPendentes.length > 0 && (
            <div>
              {projetosPendentes.length > 0 && (
                <div style={{ fontSize: 10, color: '#3a5f8a', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 6, fontFamily: 'Space Grotesk, sans-serif' }}>
                  Demandas avulsas
                </div>
              )}
              {demandasPendentes.map(d => (
                <DemandaItem key={d.id} demanda={d} clienteNome={getClienteNome(d.clienteId)} onToggle={() => toggleDemanda(d.id)} />
              ))}
            </div>
          )}

          {projetosPendentes.length === 0 && demandasPendentes.length === 0 && (
            <div className="py-4 text-[13px] text-text3">Nenhuma demanda pendente</div>
          )}
        </Card>

        {/* Concluídas */}
        <Card title="Concluídas" titleColor="text-green" dotColor="var(--green)">
          {/* Projetos concluídos */}
          {projetosConcluidos.length > 0 && (
            <div style={{ marginBottom: 12 }}>
              <div style={{ fontSize: 10, color: '#3a5f8a', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 6, fontFamily: 'Space Grotesk, sans-serif' }}>
                Projetos entregues
              </div>
              {projetosConcluidos.map(p => (
                <ProjetoItem key={p.id} projeto={p} clienteNome={getClienteNome(p.clienteId)} concluido />
              ))}
            </div>
          )}

          {/* Demandas manuais concluídas */}
          {demandasConcluidas.length > 0 && (
            <div>
              {projetosConcluidos.length > 0 && (
                <div style={{ fontSize: 10, color: '#3a5f8a', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 6, fontFamily: 'Space Grotesk, sans-serif' }}>
                  Demandas avulsas
                </div>
              )}
              {demandasConcluidas.map(d => (
                <DemandaItem key={d.id} demanda={d} clienteNome={getClienteNome(d.clienteId)} onToggle={() => toggleDemanda(d.id)} />
              ))}
            </div>
          )}

          {projetosConcluidos.length === 0 && demandasConcluidas.length === 0 && (
            <div className="py-4 text-[13px] text-text3">Nenhuma concluída ainda</div>
          )}
        </Card>
      </div>

      {/* Modal */}
      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="max-w-[480px] border-border2 bg-bg2 text-text">
          <DialogHeader>
            <DialogTitle className="text-[16px] font-semibold text-text">Nova demanda</DialogTitle>
          </DialogHeader>

          <div>
            <label className="mb-1.5 block text-[11px] uppercase tracking-[0.06em] text-text2">Título da demanda</label>
            <Input placeholder="Corrigir bug no formulário..." value={formData.titulo} onChange={e => setFormData({ ...formData, titulo: e.target.value })} />
          </div>

          <div className="grid grid-cols-2 gap-3">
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
              <label className="mb-1.5 block text-[11px] uppercase tracking-[0.06em] text-text2">Prioridade</label>
              <Select value={formData.prio} onValueChange={v => setFormData({ ...formData, prio: v as Demanda['prio'] })}>
                <SelectTrigger className="border-border-color bg-bg3 text-text">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="border-border-color bg-bg2">
                  {PRIORIDADES.map(p => (
                    <SelectItem key={p} value={p} className="text-text">{p}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-[11px] uppercase tracking-[0.06em] text-text2">Detalhes</label>
            <Textarea placeholder="Descreva o que precisa ser feito..." value={formData.desc} onChange={e => setFormData({ ...formData, desc: e.target.value })} style={{ minHeight: 80 }} />
          </div>

          <div className="flex justify-end gap-2.5 pt-4">
            <Button variant="outline" onClick={() => setModalOpen(false)} className="border-border2 bg-transparent text-text hover:bg-bg3">Cancelar</Button>
            <Button onClick={handleSubmit} disabled={saving} className="bg-blue text-white hover:bg-blue-light disabled:opacity-60">
              {saving ? 'Salvando...' : 'Salvar demanda'}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}

// ── Projeto como item de demanda ─────────────────────────────────────────────
function ProjetoItem({ projeto, clienteNome, concluido = false }: { projeto: Projeto; clienteNome: string; concluido?: boolean }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'flex-start', gap: 10,
      borderBottom: '1px solid rgba(26,111,212,0.1)', padding: '10px 0',
    }}>
      {/* Ícone de projeto */}
      <div style={{
        width: 18, height: 18, borderRadius: 5, flexShrink: 0, marginTop: 1,
        background: concluido ? '#1d9e75' : 'rgba(26,111,212,0.2)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10,
      }}>
        {concluido
          ? <svg width="10" height="10" fill="none" stroke="#fff" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7"/></svg>
          : <span style={{ color: '#3a8ef5' }}>⚙</span>
        }
      </div>
      <div style={{ flex: 1 }}>
        <div style={{
          fontFamily: 'Space Grotesk, sans-serif', fontSize: 13,
          color: concluido ? '#3a5f8a' : '#e8f0f8',
          textDecoration: concluido ? 'line-through' : 'none',
          display: 'flex', alignItems: 'center', gap: 6,
        }}>
          {projeto.nome}
          <StatusBadge status={projeto.status} />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 4 }}>
          <span style={{ fontSize: 11, color: '#3a5f8a', fontFamily: 'Space Grotesk, sans-serif' }}>{clienteNome}</span>
          <div style={{ flex: 1, maxWidth: 80, height: 3, borderRadius: 99, background: 'rgba(26,111,212,0.15)' }}>
            <div style={{
              height: '100%', borderRadius: 99, width: `${projeto.prog}%`,
              background: projeto.prog === 100 ? '#1d9e75' : '#3a8ef5',
            }} />
          </div>
          <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, color: '#7a9cc5' }}>{projeto.prog}%</span>
        </div>
      </div>
    </div>
  )
}

// ── Demanda manual ────────────────────────────────────────────────────────────
function DemandaItem({ demanda, clienteNome, onToggle }: { demanda: Demanda; clienteNome: string; onToggle: () => void }) {
  return (
    <div className="flex items-start gap-3 border-b border-border-color py-2.5 last:border-b-0">
      <button
        onClick={onToggle}
        className={cn(
          'mt-0.5 flex h-[18px] w-[18px] shrink-0 cursor-pointer items-center justify-center rounded border transition-all',
          demanda.done ? 'border-blue bg-blue' : 'border-border2 bg-transparent'
        )}
      >
        {demanda.done && (
          <svg className="h-3 w-3 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M5 13l4 4L19 7" />
          </svg>
        )}
      </button>
      <div className="flex-1">
        <div className={cn('text-[13px] text-text flex items-center gap-2', demanda.done && 'text-text3 line-through')}>
          {demanda.titulo} <StatusBadge status={demanda.prio} />
        </div>
        <div className="mt-0.5 text-[11px] text-text3">
          {clienteNome}{demanda.desc && ` · ${demanda.desc}`}
        </div>
      </div>
    </div>
  )
}
