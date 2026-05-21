'use client'

// lib/store.ts
// Store migrado de localStorage → Firestore
// Todos os dados ficam na coleção raiz do projeto (compartilhados entre usuários da empresa)

import { useState, useEffect, useCallback } from 'react'
import {
  collection,
  doc,
  onSnapshot,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  serverTimestamp,
} from 'firebase/firestore'
import { db } from './firebase'
import type { Cliente, Projeto, Demanda, Pagamento, Meta, AvatarColor } from './types'

// ─── Helpers ────────────────────────────────────────────────────────────────

const AVATAR_COLORS: AvatarColor[] = ['av0', 'av1', 'av2', 'av3']

function docToObj<T>(snap: { id: string; data: () => Record<string, unknown> }): T {
  const data = snap.data()
  // Remove campos internos do Firestore antes de retornar
  const { createdAt, ...rest } = data
  void createdAt
  return { id: snap.id, ...rest } as T
}

// ─── Hook principal ──────────────────────────────────────────────────────────

export function useDevFixStore() {
  const [clientes, setClientes] = useState<Cliente[]>([])
  const [projetos, setProjetos] = useState<Projeto[]>([])
  const [demandas, setDemandas] = useState<Demanda[]>([])
  const [pagamentos, setPagamentos] = useState<Pagamento[]>([])
  const [metas, setMetas] = useState<Meta[]>([])
  const [isLoaded, setIsLoaded] = useState(false)

  // ── Listeners em tempo real ──────────────────────────────────────────────

  useEffect(() => {
    const unsubs: (() => void)[] = []

    const q = (col: string) => query(collection(db, col), orderBy('createdAt', 'asc'))

    unsubs.push(
      onSnapshot(q('clientes'), (snap) => {
        setClientes(snap.docs.map((d) => docToObj<Cliente>(d)))
      })
    )
    unsubs.push(
      onSnapshot(q('projetos'), (snap) => {
        setProjetos(snap.docs.map((d) => docToObj<Projeto>(d)))
      })
    )
    unsubs.push(
      onSnapshot(q('demandas'), (snap) => {
        setDemandas(snap.docs.map((d) => docToObj<Demanda>(d)))
      })
    )
    unsubs.push(
      onSnapshot(q('pagamentos'), (snap) => {
        setPagamentos(snap.docs.map((d) => docToObj<Pagamento>(d)))
      })
    )
    unsubs.push(
      onSnapshot(q('metas'), (snap) => {
        setMetas(snap.docs.map((d) => docToObj<Meta>(d)))
        setIsLoaded(true)
      })
    )

    return () => unsubs.forEach((u) => u())
  }, [])

  // ── Clientes ─────────────────────────────────────────────────────────────

  const addCliente = useCallback(async (cliente: Omit<Cliente, 'id' | 'cor'>) => {
    const cor: AvatarColor = AVATAR_COLORS[clientes.length % 4]
    await addDoc(collection(db, 'clientes'), {
      ...cliente,
      cor,
      createdAt: serverTimestamp(),
    })
  }, [clientes.length])

  const updateCliente = useCallback(async (id: string, data: Partial<Omit<Cliente, 'id'>>) => {
    await updateDoc(doc(db, 'clientes', id), data)
  }, [])

  const deleteCliente = useCallback(async (id: string) => {
    await deleteDoc(doc(db, 'clientes', id))
  }, [])

  const getCliente = useCallback((id: string) => {
    return clientes.find((c) => c.id === id)
  }, [clientes])

  const getClienteNome = useCallback((id: string) => {
    return clientes.find((c) => c.id === id)?.nome ?? '—'
  }, [clientes])

  const getClienteCor = useCallback((id: string) => {
    return clientes.find((c) => c.id === id)?.cor ?? 'av0'
  }, [clientes])

  // ── Projetos ──────────────────────────────────────────────────────────────

  const addProjeto = useCallback(async (projeto: Omit<Projeto, 'id'>) => {
    await addDoc(collection(db, 'projetos'), {
      ...projeto,
      createdAt: serverTimestamp(),
    })
  }, [])

  const updateProjeto = useCallback(async (id: string, data: Partial<Omit<Projeto, 'id'>>) => {
    await updateDoc(doc(db, 'projetos', id), data)
  }, [])

  const deleteProjeto = useCallback(async (id: string) => {
    await deleteDoc(doc(db, 'projetos', id))
  }, [])

  // ── Demandas ──────────────────────────────────────────────────────────────

  const addDemanda = useCallback(async (demanda: Omit<Demanda, 'id' | 'done'>) => {
    await addDoc(collection(db, 'demandas'), {
      ...demanda,
      done: false,
      createdAt: serverTimestamp(),
    })
  }, [])

  const toggleDemanda = useCallback(async (id: string) => {
    const demanda = demandas.find((d) => d.id === id)
    if (demanda) {
      await updateDoc(doc(db, 'demandas', id), { done: !demanda.done })
    }
  }, [demandas])

  const deleteDemanda = useCallback(async (id: string) => {
    await deleteDoc(doc(db, 'demandas', id))
  }, [])

  // ── Pagamentos ────────────────────────────────────────────────────────────

  const addPagamento = useCallback(async (pagamento: Omit<Pagamento, 'id'>) => {
    await addDoc(collection(db, 'pagamentos'), {
      ...pagamento,
      createdAt: serverTimestamp(),
    })
  }, [])

  const updatePagamento = useCallback(async (id: string, data: Partial<Omit<Pagamento, 'id'>>) => {
    await updateDoc(doc(db, 'pagamentos', id), data)
  }, [])

  const deletePagamento = useCallback(async (id: string) => {
    await deleteDoc(doc(db, 'pagamentos', id))
  }, [])

  // ── Metas ─────────────────────────────────────────────────────────────────

  const addMeta = useCallback(async (texto: string) => {
    await addDoc(collection(db, 'metas'), {
      texto,
      done: false,
      createdAt: serverTimestamp(),
    })
  }, [])

  const toggleMeta = useCallback(async (id: string) => {
    const meta = metas.find((m) => m.id === id)
    if (meta) {
      await updateDoc(doc(db, 'metas', id), { done: !meta.done })
    }
  }, [metas])

  const deleteMeta = useCallback(async (id: string) => {
    await deleteDoc(doc(db, 'metas', id))
  }, [])

  // ── Computed values ───────────────────────────────────────────────────────

  const totalRecebido = pagamentos
    .filter((p) => p.status === 'Recebido')
    .reduce((acc, p) => acc + p.valor, 0)

  const totalPendente = pagamentos
    .filter((p) => p.status === 'Pendente')
    .reduce((acc, p) => acc + p.valor, 0)

  const totalAtrasado = pagamentos
    .filter((p) => p.status === 'Atrasado')
    .reduce((acc, p) => acc + p.valor, 0)

  const projetosEmAndamento = projetos.filter((p) => p.status === 'Em andamento').length
  const projetosConcluidos = projetos.filter((p) => p.status === 'Concluído').length
  const projetosRecentes = [...projetos].slice(-5).reverse()
  const pagamentosPendentes = pagamentos.filter((p) => p.status !== 'Recebido').slice(-5).reverse()
  const demandasPendentes = demandas.filter((d) => !d.done)
  const demandasConcluidas = demandas.filter((d) => d.done)

  const getProjetosPorCliente = useCallback((clienteId: string) => {
    return projetos.filter((p) => p.clienteId === clienteId).length
  }, [projetos])

  return {
    // Data
    clientes,
    projetos,
    demandas,
    pagamentos,
    metas,
    isLoaded,

    // Cliente actions
    addCliente,
    updateCliente,
    deleteCliente,
    getCliente,
    getClienteNome,
    getClienteCor,
    getProjetosPorCliente,

    // Projeto actions
    addProjeto,
    updateProjeto,
    deleteProjeto,

    // Demanda actions
    addDemanda,
    toggleDemanda,
    deleteDemanda,

    // Pagamento actions
    addPagamento,
    updatePagamento,
    deletePagamento,

    // Meta actions
    addMeta,
    toggleMeta,
    deleteMeta,

    // Computed
    totalRecebido,
    totalPendente,
    totalAtrasado,
    projetosEmAndamento,
    projetosConcluidos,
    projetosRecentes,
    pagamentosPendentes,
    demandasPendentes,
    demandasConcluidas,
  }
}

// ─── Utilitários (inalterados) ───────────────────────────────────────────────

export function getInitials(name: string): string {
  return name
    .split(' ')
    .slice(0, 2)
    .map((p) => p[0])
    .join('')
    .toUpperCase()
}

export function formatCurrency(value: number): string {
  return 'R$' + value.toLocaleString('pt-BR')
}

export function formatDate(date: Date = new Date()): string {
  return date.toLocaleDateString('pt-BR', {
    weekday: 'long',
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  })
}
