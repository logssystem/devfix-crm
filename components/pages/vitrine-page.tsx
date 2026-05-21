'use client'

import { useState } from 'react'

interface ProjetoVitrine {
  id: string
  nome: string
  categoria: string
  desc: string
  tecnologias: string[]
  cor: string
  icone: string
  destaque: string[]
  preco: string
  prazo: string
}

const PROJETOS_VITRINE: ProjetoVitrine[] = [
  {
    id: '1',
    nome: 'Site Institucional Premium',
    categoria: 'Site',
    desc: 'Site completo para empresas e profissionais com design moderno, animações suaves, formulário de contato e SEO otimizado. Responsivo para todos os dispositivos.',
    tecnologias: ['Next.js', 'Tailwind', 'Framer Motion', 'Vercel'],
    cor: '#3a8ef5',
    icone: '🌐',
    destaque: ['Design responsivo', 'SEO otimizado', 'Formulário de contato', 'Analytics integrado'],
    preco: 'R$2.500–8.000',
    prazo: '2–4 semanas',
  },
  {
    id: '2',
    nome: 'E-commerce Personalizado',
    categoria: 'Loja Virtual',
    desc: 'Loja virtual completa com carrinho, checkout, integração com Mercado Pago, painel admin para gerenciar produtos e pedidos.',
    tecnologias: ['Next.js', 'Prisma', 'Mercado Pago', 'PostgreSQL'],
    cor: '#f5a63a',
    icone: '🛒',
    destaque: ['Carrinho e checkout', 'Painel admin', 'Mercado Pago', 'Gestão de estoque'],
    preco: 'R$5.000–20.000',
    prazo: '4–8 semanas',
  },
  {
    id: '3',
    nome: 'Sistema de Agendamento',
    categoria: 'SaaS',
    desc: 'Plataforma de agendamento online para clínicas, salões e estúdios. Clientes agendam pelo link, profissional gerencia tudo pelo painel.',
    tecnologias: ['React', 'Node.js', 'Firebase', 'WhatsApp API'],
    cor: '#9b6ef5',
    icone: '📅',
    destaque: ['Agendamento online 24h', 'Confirmação por WhatsApp', 'Painel do profissional', 'Lembretes automáticos'],
    preco: 'R$4.000–12.000',
    prazo: '4–6 semanas',
  },
  {
    id: '4',
    nome: 'Chatbot com IA',
    categoria: 'Automação',
    desc: 'Atendimento automatizado via WhatsApp com IA. Responde dúvidas, qualifica leads, agenda reuniões e encaminha para o humano quando necessário.',
    tecnologias: ['OpenAI API', 'Node.js', 'WhatsApp API', 'Firebase'],
    cor: '#1d9e75',
    icone: '🤖',
    destaque: ['Atendimento 24/7', 'Qualificação de leads', 'Integração WhatsApp', 'Respostas inteligentes'],
    preco: 'R$3.000–10.000',
    prazo: '2–4 semanas',
  },
  {
    id: '5',
    nome: 'Dashboard & BI',
    categoria: 'Dashboard',
    desc: 'Painel de gestão com gráficos em tempo real, relatórios exportáveis e KPIs personalizados. Integra com qualquer fonte de dados da empresa.',
    tecnologias: ['React', 'Recharts', 'Node.js', 'PostgreSQL'],
    cor: '#3af5c8',
    icone: '📊',
    destaque: ['Gráficos em tempo real', 'Relatórios PDF/Excel', 'KPIs personalizados', 'Multi-fonte de dados'],
    preco: 'R$8.000–30.000',
    prazo: '4–8 semanas',
  },
  {
    id: '6',
    nome: 'Landing Page de Alta Conversão',
    categoria: 'Landing Page',
    desc: 'Página de vendas otimizada para conversão com copy persuasivo, seções estratégicas, integração com e-mail marketing e pixel de rastreamento.',
    tecnologias: ['Next.js', 'Framer Motion', 'Hotjar', 'Vercel'],
    cor: '#f53a6e',
    icone: '🚀',
    destaque: ['Otimizada para conversão', 'Animações profissionais', 'Integração com CRM', 'A/B testing'],
    preco: 'R$1.500–6.000',
    prazo: '1–2 semanas',
  },
  {
    id: '7',
    nome: 'App Mobile (React Native)',
    categoria: 'App Mobile',
    desc: 'Aplicativo para iOS e Android desenvolvido com React Native. Um único código para as duas plataformas, com publicação nas lojas.',
    tecnologias: ['React Native', 'Expo', 'Firebase', 'App Store / Play Store'],
    cor: '#f58a3a',
    icone: '📱',
    destaque: ['iOS e Android', 'Notificações push', 'Publicação nas lojas', 'Design nativo'],
    preco: 'R$12.000–40.000',
    prazo: '8–20 semanas',
  },
  {
    id: '8',
    nome: 'Portal do Cliente',
    categoria: 'SaaS',
    desc: 'Área restrita para clientes acessarem documentos, faturas, histórico de atendimentos e se comunicarem com a empresa. Ideal para escritórios e prestadores de serviço.',
    tecnologias: ['Next.js', 'Firebase Auth', 'Firestore', 'Tailwind'],
    cor: '#5a8ef5',
    icone: '🔐',
    destaque: ['Login seguro', 'Área de documentos', 'Histórico de atendimentos', 'Chat interno'],
    preco: 'R$6.000–18.000',
    prazo: '4–8 semanas',
  },
]

const CATEGORIAS = ['Todos', 'Site', 'Loja Virtual', 'SaaS', 'Automação', 'Dashboard', 'Landing Page', 'App Mobile']

const S = {
  page: { display: 'flex', flexDirection: 'column', gap: 20 } as React.CSSProperties,
  card: {
    background: '#0d1b2e',
    border: '1px solid rgba(26,111,212,0.18)',
    borderRadius: 14,
    padding: '20px 24px',
  } as React.CSSProperties,
  text: { fontFamily: 'Space Grotesk, sans-serif', color: '#e8f0f8' } as React.CSSProperties,
}

export function VitrinePage() {
  const [categoriaSelecionada, setCategoriaSelecionada] = useState('Todos')
  const [projetoAberto, setProjetoAberto] = useState<ProjetoVitrine | null>(null)

  const filtrados = categoriaSelecionada === 'Todos'
    ? PROJETOS_VITRINE
    : PROJETOS_VITRINE.filter(p => p.categoria === categoriaSelecionada)

  return (
    <div style={S.page}>

      {/* Modal de detalhe */}
      {projetoAberto && (
        <div
          onClick={() => setProjetoAberto(null)}
          style={{
            position: 'fixed', inset: 0, zIndex: 50,
            background: 'rgba(0,0,0,0.75)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24,
          }}
        >
          <div
            onClick={e => e.stopPropagation()}
            style={{
              background: '#0d1b2e', borderRadius: 16, maxWidth: 540, width: '100%',
              border: `1px solid ${projetoAberto.cor}44`,
              boxShadow: `0 24px 64px rgba(0,0,0,0.6), 0 0 0 1px ${projetoAberto.cor}22`,
              maxHeight: '88vh', overflowY: 'auto',
            }}
          >
            {/* Header */}
            <div style={{
              padding: '22px 24px 16px',
              borderBottom: '1px solid rgba(26,111,212,0.12)',
              display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{
                  width: 44, height: 44, borderRadius: 12, fontSize: 22,
                  background: `${projetoAberto.cor}18`, border: `1px solid ${projetoAberto.cor}33`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>{projetoAberto.icone}</div>
                <div>
                  <div style={{ ...S.text, fontSize: 16, fontWeight: 700 }}>{projetoAberto.nome}</div>
                  <div style={{
                    fontSize: 11, color: projetoAberto.cor, fontFamily: 'JetBrains Mono, monospace',
                    background: `${projetoAberto.cor}18`, padding: '2px 8px', borderRadius: 20, display: 'inline-block', marginTop: 4,
                  }}>{projetoAberto.categoria}</div>
                </div>
              </div>
              <button onClick={() => setProjetoAberto(null)} style={{
                background: 'rgba(26,111,212,0.1)', border: '1px solid rgba(26,111,212,0.2)',
                color: '#7a9cc5', borderRadius: 8, width: 32, height: 32,
                cursor: 'pointer', fontSize: 18, display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>×</button>
            </div>

            <div style={{ padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 18 }}>
              {/* Descrição */}
              <p style={{ ...S.text, fontSize: 13, lineHeight: 1.7, color: '#b8cfe8' }}>
                {projetoAberto.desc}
              </p>

              {/* Destaques */}
              <div>
                <div style={{ fontSize: 11, color: '#3a5f8a', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 10, fontFamily: 'Space Grotesk, sans-serif' }}>
                  O que inclui
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                  {projetoAberto.destaque.map(d => (
                    <div key={d} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div style={{ width: 6, height: 6, borderRadius: '50%', background: projetoAberto.cor, flexShrink: 0 }} />
                      <span style={{ ...S.text, fontSize: 12, color: '#b8cfe8' }}>{d}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Stack */}
              <div>
                <div style={{ fontSize: 11, color: '#3a5f8a', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8, fontFamily: 'Space Grotesk, sans-serif' }}>
                  Tecnologias
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {projetoAberto.tecnologias.map(t => (
                    <span key={t} style={{
                      fontFamily: 'JetBrains Mono, monospace', fontSize: 11,
                      padding: '4px 10px', borderRadius: 6,
                      background: 'rgba(26,111,212,0.1)', border: '1px solid rgba(26,111,212,0.25)',
                      color: '#3a8ef5',
                    }}>{t}</span>
                  ))}
                </div>
              </div>

              {/* Preço e prazo */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <div style={{
                  padding: '12px 16px', borderRadius: 10,
                  background: `${projetoAberto.cor}11`, border: `1px solid ${projetoAberto.cor}33`,
                }}>
                  <div style={{ fontSize: 10, color: '#3a5f8a', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4, fontFamily: 'Space Grotesk, sans-serif' }}>
                    Investimento
                  </div>
                  <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 14, color: projetoAberto.cor, fontWeight: 700 }}>
                    {projetoAberto.preco}
                  </div>
                </div>
                <div style={{
                  padding: '12px 16px', borderRadius: 10,
                  background: 'rgba(26,111,212,0.08)', border: '1px solid rgba(26,111,212,0.2)',
                }}>
                  <div style={{ fontSize: 10, color: '#3a5f8a', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4, fontFamily: 'Space Grotesk, sans-serif' }}>
                    Prazo estimado
                  </div>
                  <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 14, color: '#7a9cc5', fontWeight: 700 }}>
                    {projetoAberto.prazo}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h2 style={{ ...S.text, fontSize: 20, fontWeight: 600, marginBottom: 4 }}>Vitrine de Projetos</h2>
          <p style={{ fontSize: 13, color: '#3a5f8a', fontFamily: 'Space Grotesk, sans-serif' }}>
            Tipos de projetos que você oferece — use como referência na hora de vender
          </p>
        </div>
        <div style={{
          fontFamily: 'JetBrains Mono, monospace', fontSize: 12, color: '#3a8ef5',
          background: 'rgba(26,111,212,0.1)', padding: '6px 14px', borderRadius: 8,
          border: '1px solid rgba(26,111,212,0.2)',
        }}>
          {filtrados.length} projetos
        </div>
      </div>

      {/* Filtro de categorias */}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {CATEGORIAS.map(cat => (
          <button
            key={cat}
            onClick={() => setCategoriaSelecionada(cat)}
            style={{
              padding: '6px 14px', borderRadius: 20, fontSize: 12, cursor: 'pointer',
              fontFamily: 'Space Grotesk, sans-serif', fontWeight: 500, transition: 'all 0.15s',
              background: categoriaSelecionada === cat ? '#1a6fd4' : 'rgba(26,111,212,0.08)',
              border: categoriaSelecionada === cat ? '1px solid #1a6fd4' : '1px solid rgba(26,111,212,0.2)',
              color: categoriaSelecionada === cat ? '#fff' : '#7a9cc5',
            }}
          >{cat}</button>
        ))}
      </div>

      {/* Grid de projetos */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 14 }}>
        {filtrados.map(projeto => (
          <div
            key={projeto.id}
            onClick={() => setProjetoAberto(projeto)}
            style={{
              ...S.card,
              cursor: 'pointer',
              borderColor: `${projeto.cor}22`,
              transition: 'border-color 0.2s, transform 0.15s',
              position: 'relative', overflow: 'hidden',
            }}
            onMouseEnter={e => {
              const el = e.currentTarget as HTMLDivElement
              el.style.borderColor = `${projeto.cor}55`
              el.style.transform = 'translateY(-2px)'
            }}
            onMouseLeave={e => {
              const el = e.currentTarget as HTMLDivElement
              el.style.borderColor = `${projeto.cor}22`
              el.style.transform = 'translateY(0)'
            }}
          >
            {/* Glow decorativo */}
            <div style={{
              position: 'absolute', top: -20, right: -20, width: 80, height: 80, borderRadius: '50%',
              background: `${projeto.cor}08`, pointerEvents: 'none',
            }} />

            {/* Topo */}
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{
                  width: 38, height: 38, borderRadius: 10, fontSize: 18,
                  background: `${projeto.cor}15`, border: `1px solid ${projeto.cor}30`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                }}>{projeto.icone}</div>
                <div>
                  <div style={{ ...S.text, fontSize: 14, fontWeight: 600 }}>{projeto.nome}</div>
                  <div style={{ fontSize: 10, color: projeto.cor, fontFamily: 'JetBrains Mono, monospace', marginTop: 2 }}>
                    {projeto.categoria}
                  </div>
                </div>
              </div>
              <span style={{ fontSize: 11, color: '#3a5f8a', fontFamily: 'Space Grotesk, sans-serif' }}>↗ detalhes</span>
            </div>

            {/* Descrição curta */}
            <p style={{
              fontSize: 12, color: '#7a9cc5', fontFamily: 'Space Grotesk, sans-serif',
              lineHeight: 1.6, marginBottom: 14,
              display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden',
            } as React.CSSProperties}>
              {projeto.desc}
            </p>

            {/* Tecnologias */}
            <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap', marginBottom: 14 }}>
              {projeto.tecnologias.slice(0, 3).map(t => (
                <span key={t} style={{
                  fontFamily: 'JetBrains Mono, monospace', fontSize: 10,
                  padding: '2px 7px', borderRadius: 5,
                  background: 'rgba(26,111,212,0.08)', border: '1px solid rgba(26,111,212,0.18)',
                  color: '#3a8ef5',
                }}>{t}</span>
              ))}
              {projeto.tecnologias.length > 3 && (
                <span style={{ fontSize: 10, color: '#3a5f8a', fontFamily: 'Space Grotesk, sans-serif', padding: '2px 4px' }}>
                  +{projeto.tecnologias.length - 3}
                </span>
              )}
            </div>

            {/* Rodapé */}
            <div style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              paddingTop: 12, borderTop: '1px solid rgba(26,111,212,0.1)',
            }}>
              <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 12, color: projeto.cor, fontWeight: 700 }}>
                {projeto.preco}
              </span>
              <span style={{ fontSize: 11, color: '#3a5f8a', fontFamily: 'Space Grotesk, sans-serif' }}>
                ⏱ {projeto.prazo}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
