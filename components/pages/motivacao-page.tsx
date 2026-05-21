'use client'

import { useState, useEffect } from 'react'
import { Input } from '@/components/ui/input'
import { formatCurrency } from '@/lib/store'
import type { Meta, Projeto, Cliente, Pagamento } from '@/lib/types'
import { FRASES_MOTIVACIONAIS } from '@/lib/types'

interface MotivacaoPageProps {
  metas: Meta[]
  addMeta: (texto: string) => Promise<void> | void
  toggleMeta: (id: string) => Promise<void> | void
  projetos: Projeto[]
  clientes: Cliente[]
  pagamentos: Pagamento[]
}

interface Nicho {
  nome: string
  cor: string
  demanda: number
  crescimento: string
  oque: string
  comoIniciar: string[]
  ferramentas: string[]
  valorEstimado: string
}

const NICHOS_TENDENCIA: Nicho[] = [
  {
    nome: 'SaaS para pequenas empresas',
    cor: '#3a8ef5',
    demanda: 92,
    crescimento: '+38%',
    oque: 'Software como serviço (SaaS) são sistemas web vendidos como assinatura mensal. Pequenas empresas precisam de soluções acessíveis para gestão, controle financeiro, CRM, RH e muito mais — e pagam recorrentemente por isso.',
    comoIniciar: [
      'Escolha um nicho específico (ex: SaaS para salões de beleza, para clínicas, para academias)',
      'Mapeie as 3 maiores dores desse segmento e construa só o essencial primeiro',
      'Lance com plano básico gratuito ou trial de 14 dias para validar',
      'Use Next.js + Firebase ou Supabase para entrega rápida',
    ],
    ferramentas: ['Next.js', 'Firebase', 'Stripe', 'Tailwind'],
    valorEstimado: 'R$300–900/mês por cliente (recorrente)',
  },
  {
    nome: 'Automação com IA',
    cor: '#1d9e75',
    demanda: 97,
    crescimento: '+61%',
    oque: 'Criação de fluxos automatizados usando IA para tarefas repetitivas: atendimento via chatbot, geração de conteúdo, análise de dados, automação de e-mails e respostas. O mercado está explodindo e poucos devs sabem entregar isso.',
    comoIniciar: [
      'Domine a API da OpenAI ou Anthropic — é simples e bem documentada',
      'Crie um chatbot para WhatsApp usando a API + Evolution API ou Z-API',
      'Ofereça como serviço mensal: instalação + manutenção',
      'Comece com uma área específica: atendimento, vendas ou suporte',
    ],
    ferramentas: ['OpenAI API', 'LangChain', 'n8n', 'WhatsApp API'],
    valorEstimado: 'R$1.500–8.000 implantação + R$500/mês manutenção',
  },
  {
    nome: 'Apps de agendamento',
    cor: '#9b6ef5',
    demanda: 78,
    crescimento: '+24%',
    oque: 'Clínicas, salões, personal trainers, psicólogos e estúdios precisam de um sistema de agendamento online. Muitos ainda usam WhatsApp ou caderno. Um app simples e bonito resolve isso e cobra mensalidade.',
    comoIniciar: [
      'Foque em um segmento: clínicas de estética, psicólogos ou personal trainers',
      'Funcionalidades mínimas: cadastro de horários, agendamento pelo cliente, confirmação por WhatsApp',
      'Integre com Google Calendar para facilitar a vida do profissional',
      'Monetize com plano mensal por profissional ou por clínica',
    ],
    ferramentas: ['React', 'Node.js', 'Google Calendar API', 'Twilio'],
    valorEstimado: 'R$150–600/mês por cliente',
  },
  {
    nome: 'E-commerce personalizado',
    cor: '#f5a63a',
    demanda: 84,
    crescimento: '+19%',
    oque: 'Lojas virtuais feitas sob medida para marcas que não querem as limitações de plataformas como Shopify ou Nuvemshop. Performance superior, design exclusivo e integrações específicas são os diferenciais.',
    comoIniciar: [
      'Domine Next.js para performance e SEO — e-commerce precisa ranquear bem',
      'Integre com gateways como Mercado Pago, PagSeguro ou Stripe',
      'Ofereça pacote completo: loja + painel admin + integração com estoque',
      'Prospecte marcas locais que vendem pelo Instagram mas não têm site',
    ],
    ferramentas: ['Next.js', 'Mercado Pago API', 'Prisma', 'Cloudinary'],
    valorEstimado: 'R$5.000–20.000 desenvolvimento + R$500/mês manutenção',
  },
  {
    nome: 'Dashboards & BI',
    cor: '#3af5c8',
    demanda: 71,
    crescimento: '+31%',
    oque: 'Empresas têm dados espalhados em planilhas, sistemas legados e APIs diferentes. Um dashboard bem feito centraliza tudo em tempo real e ajuda gestores a tomar decisões. Alta complexidade = alto valor cobrado.',
    comoIniciar: [
      'Aprenda a consumir APIs e conectar múltiplas fontes de dados',
      'Domine uma biblioteca de gráficos: Recharts, Chart.js ou D3.js',
      'Prospecte empresas médias com operações complexas (transportadoras, distribuidoras)',
      'Ofereça como projeto + manutenção mensal dos dados',
    ],
    ferramentas: ['React', 'Recharts', 'D3.js', 'PostgreSQL', 'Node.js'],
    valorEstimado: 'R$8.000–30.000 por projeto',
  },
  {
    nome: 'Landing pages premium',
    cor: '#f53a6e',
    demanda: 88,
    crescimento: '+15%',
    oque: 'Landing pages de alta conversão para lançamentos, infoprodutos, cursos e serviços. A demanda é constante, a entrega é rápida e o diferencial está no design e na velocidade de carregamento.',
    comoIniciar: [
      'Monte um portfólio com 3 landing pages incríveis mesmo que fictícias',
      'Estude copywriting — o texto converte tanto quanto o design',
      'Ofereça pacote: landing page + integração com e-mail marketing + analytics',
      'Prospecte coaches, infoprodutores e profissionais liberais no Instagram',
    ],
    ferramentas: ['Next.js', 'Framer Motion', 'Vercel', 'Hotjar'],
    valorEstimado: 'R$1.500–6.000 por página',
  },
]

const TIPOS_PROJETO = [
  { tipo: 'Sites institucionais', valor: 'R$2–8k', prazo: '2–4 sem', icone: '🌐' },
  { tipo: 'E-commerce', valor: 'R$5–20k', prazo: '4–8 sem', icone: '🛒' },
  { tipo: 'Sistemas web (SaaS)', valor: 'R$15–60k', prazo: '8–24 sem', icone: '⚙️' },
  { tipo: 'App mobile', valor: 'R$12–40k', prazo: '8–20 sem', icone: '📱' },
  { tipo: 'Automações & bots', valor: 'R$3–15k', prazo: '1–4 sem', icone: '🤖' },
  { tipo: 'Dashboard / BI', valor: 'R$8–25k', prazo: '3–8 sem', icone: '📊' },
]

const EMPRESAS_SONDAR = [
  { nome: 'Clínicas & consultórios', desc: 'Agendamento, prontuário, site', potencial: 'Alto', cor: '#1d9e75' },
  { nome: 'Academias & studios', desc: 'App de treinos, planos online', potencial: 'Alto', cor: '#1d9e75' },
  { nome: 'Restaurantes locais', desc: 'Cardápio digital, delivery próprio', potencial: 'Médio', cor: '#ba7517' },
  { nome: 'Escritórios de advocacia', desc: 'CRM, site, área do cliente', potencial: 'Alto', cor: '#1d9e75' },
  { nome: 'Imobiliárias', desc: 'Portal de imóveis, CRM', potencial: 'Alto', cor: '#1d9e75' },
  { nome: 'Escolas & cursos', desc: 'Plataforma EAD, matrícula online', potencial: 'Médio', cor: '#ba7517' },
  { nome: 'Contabilidades', desc: 'Portal do cliente, automações', potencial: 'Médio', cor: '#ba7517' },
  { nome: 'Pet shops', desc: 'Agendamento, e-commerce', potencial: 'Médio', cor: '#ba7517' },
]

const S = {
  card: {
    background: '#0d1b2e',
    border: '1px solid rgba(26,111,212,0.18)',
    borderRadius: 14,
    padding: '20px 24px',
  } as React.CSSProperties,
  title: {
    fontSize: 13, fontWeight: 600, color: '#7a9cc5',
    textTransform: 'uppercase' as const, letterSpacing: '0.08em',
    marginBottom: 6, fontFamily: 'Space Grotesk, sans-serif',
  } as React.CSSProperties,
  subtitle: {
    fontSize: 12, color: '#3a5f8a', fontFamily: 'Space Grotesk, sans-serif',
    lineHeight: 1.6, marginBottom: 16,
  } as React.CSSProperties,
  text: { fontFamily: 'Space Grotesk, sans-serif', color: '#e8f0f8' } as React.CSSProperties,
}

export function MotivacaoPage({ metas, addMeta, toggleMeta, projetos, clientes, pagamentos }: MotivacaoPageProps) {
  const [fraseIdx, setFraseIdx] = useState(0)
  const [metaInput, setMetaInput] = useState('')
  const [nichoSelecionado, setNichoSelecionado] = useState<Nicho | null>(null)

  const frase = FRASES_MOTIVACIONAIS[fraseIdx]
  const projetosConcluidos = projetos.filter(p => p.status === 'Concluído').length
  const totalFaturado = pagamentos.filter(p => p.status === 'Recebido').reduce((acc, p) => acc + p.valor, 0)
  const projetosAtivos = projetos.filter(p => p.status === 'Em andamento').length

  useEffect(() => {
    setFraseIdx(Math.floor(Math.random() * FRASES_MOTIVACIONAIS.length))
  }, [])

  const handleAddMeta = () => {
    if (!metaInput.trim()) return
    addMeta(metaInput)
    setMetaInput('')
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

      {/* Modal de nicho */}
      {nichoSelecionado && (
        <div
          onClick={() => setNichoSelecionado(null)}
          style={{
            position: 'fixed', inset: 0, zIndex: 50,
            background: 'rgba(0,0,0,0.7)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: 24,
          }}
        >
          <div
            onClick={e => e.stopPropagation()}
            style={{
              background: '#0d1b2e', borderRadius: 16, maxWidth: 560, width: '100%',
              border: `1px solid ${nichoSelecionado.cor}44`,
              boxShadow: `0 24px 64px rgba(0,0,0,0.6), 0 0 0 1px ${nichoSelecionado.cor}22`,
              maxHeight: '85vh', overflowY: 'auto',
            }}
          >
            {/* Header do modal */}
            <div style={{
              padding: '20px 24px 16px',
              borderBottom: '1px solid rgba(26,111,212,0.12)',
              display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start',
            }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
                  <div style={{ width: 10, height: 10, borderRadius: '50%', background: nichoSelecionado.cor, flexShrink: 0 }} />
                  <span style={{ ...S.text, fontSize: 16, fontWeight: 700 }}>{nichoSelecionado.nome}</span>
                </div>
                <div style={{ display: 'flex', gap: 8, marginLeft: 20 }}>
                  <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, color: '#1d9e75', background: 'rgba(29,158,117,0.12)', padding: '2px 8px', borderRadius: 20 }}>
                    {nichoSelecionado.crescimento} crescimento
                  </span>
                  <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, color: '#7a9cc5', background: 'rgba(26,111,212,0.1)', padding: '2px 8px', borderRadius: 20 }}>
                    {nichoSelecionado.demanda}% demanda
                  </span>
                </div>
              </div>
              <button onClick={() => setNichoSelecionado(null)} style={{
                background: 'rgba(26,111,212,0.1)', border: '1px solid rgba(26,111,212,0.2)',
                color: '#7a9cc5', borderRadius: 8, width: 32, height: 32,
                cursor: 'pointer', fontSize: 16, display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>×</button>
            </div>

            <div style={{ padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 20 }}>
              {/* O que é */}
              <div>
                <div style={{ fontSize: 11, color: '#3a5f8a', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8, fontFamily: 'Space Grotesk, sans-serif' }}>
                  O que é
                </div>
                <p style={{ ...S.text, fontSize: 13, lineHeight: 1.7, color: '#b8cfe8' }}>
                  {nichoSelecionado.oque}
                </p>
              </div>

              {/* Como iniciar */}
              <div>
                <div style={{ fontSize: 11, color: '#3a5f8a', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 10, fontFamily: 'Space Grotesk, sans-serif' }}>
                  Como iniciar
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {nichoSelecionado.comoIniciar.map((passo, i) => (
                    <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                      <div style={{
                        width: 20, height: 20, borderRadius: '50%', flexShrink: 0,
                        background: `${nichoSelecionado.cor}22`, border: `1px solid ${nichoSelecionado.cor}55`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontFamily: 'JetBrains Mono, monospace', fontSize: 10, color: nichoSelecionado.cor,
                      }}>
                        {i + 1}
                      </div>
                      <span style={{ ...S.text, fontSize: 13, lineHeight: 1.6, color: '#b8cfe8' }}>{passo}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Ferramentas */}
              <div>
                <div style={{ fontSize: 11, color: '#3a5f8a', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8, fontFamily: 'Space Grotesk, sans-serif' }}>
                  Stack recomendada
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {nichoSelecionado.ferramentas.map(f => (
                    <span key={f} style={{
                      fontFamily: 'JetBrains Mono, monospace', fontSize: 11,
                      padding: '4px 10px', borderRadius: 6,
                      background: 'rgba(26,111,212,0.1)', border: '1px solid rgba(26,111,212,0.25)',
                      color: '#3a8ef5',
                    }}>{f}</span>
                  ))}
                </div>
              </div>

              {/* Valor estimado */}
              <div style={{
                padding: '12px 16px', borderRadius: 10,
                background: `${nichoSelecionado.cor}11`,
                border: `1px solid ${nichoSelecionado.cor}33`,
              }}>
                <div style={{ fontSize: 11, color: '#3a5f8a', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4, fontFamily: 'Space Grotesk, sans-serif' }}>
                  Potencial de receita
                </div>
                <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 14, color: nichoSelecionado.cor, fontWeight: 700 }}>
                  {nichoSelecionado.valorEstimado}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Frase motivacional */}
      <div style={{
        ...S.card,
        background: 'linear-gradient(135deg, rgba(26,111,212,0.18), rgba(26,111,212,0.06))',
        border: '1px solid rgba(26,111,212,0.3)',
        textAlign: 'center', position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', right: 16, top: '50%', transform: 'translateY(-50%)',
          fontFamily: 'JetBrains Mono, monospace', fontSize: 90, color: 'rgba(26,111,212,0.06)',
          pointerEvents: 'none', lineHeight: 1,
        }}>{'</>'}</div>
        <p style={{ ...S.text, fontSize: 16, fontWeight: 500, lineHeight: 1.6, marginBottom: 8 }}>"{frase.t}"</p>
        <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 12, color: '#3a5f8a' }}>— {frase.a}</p>
        <button onClick={() => setFraseIdx(i => (i + 1) % FRASES_MOTIVACIONAIS.length)} style={{
          marginTop: 14, padding: '7px 20px', borderRadius: 8,
          background: 'rgba(26,111,212,0.25)', border: '1px solid rgba(26,111,212,0.4)',
          color: '#3a8ef5', fontSize: 13, fontFamily: 'Space Grotesk, sans-serif',
          cursor: 'pointer', fontWeight: 600,
        }}>Nova frase ↻</button>
      </div>

      {/* Resumo rápido */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
        {[
          { label: 'Projetos entregues', valor: projetosConcluidos, cor: '#1d9e75' },
          { label: 'Em andamento', valor: projetosAtivos, cor: '#3a8ef5' },
          { label: 'Total faturado', valor: formatCurrency(totalFaturado), cor: '#9b6ef5' },
        ].map(({ label, valor, cor }) => (
          <div key={label} style={{ ...S.card, textAlign: 'center' }}>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 26, fontWeight: 700, color: cor }}>{valor}</div>
            <div style={{ fontSize: 11, color: '#3a5f8a', marginTop: 4, fontFamily: 'Space Grotesk, sans-serif' }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Nichos em alta — clicáveis */}
      <div style={S.card}>
        <div style={S.title}>📈 Nichos em alta — onde o mercado está crescendo</div>
        <div style={S.subtitle}>
          Clique em cada nicho para ver o que é, como iniciar e o potencial de receita.
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {NICHOS_TENDENCIA.map((nicho) => (
            <div
              key={nicho.nome}
              onClick={() => setNichoSelecionado(nicho)}
              style={{ cursor: 'pointer' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5, alignItems: 'center' }}>
                <span style={{
                  ...S.text, fontSize: 13,
                  transition: 'color 0.15s',
                }}
                  onMouseEnter={e => (e.currentTarget.style.color = nicho.cor)}
                  onMouseLeave={e => (e.currentTarget.style.color = '#e8f0f8')}
                >
                  {nicho.nome}
                  <span style={{ marginLeft: 6, fontSize: 10, color: '#3a5f8a', fontFamily: 'Space Grotesk, sans-serif' }}>↗ ver detalhes</span>
                </span>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 12, color: '#1d9e75', background: 'rgba(29,158,117,0.12)', padding: '2px 8px', borderRadius: 20 }}>
                    {nicho.crescimento}
                  </span>
                  <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 12, color: '#7a9cc5' }}>{nicho.demanda}%</span>
                </div>
              </div>
              <div style={{ height: 5, borderRadius: 99, background: 'rgba(26,111,212,0.12)', overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${nicho.demanda}%`, borderRadius: 99, background: nicho.cor, transition: 'width 1s ease' }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tipos de projeto */}
      <div style={S.card}>
        <div style={S.title}>💡 Tipos de projeto que você pode oferecer</div>
        <div style={S.subtitle}>Referência de valores e prazos praticados no mercado brasileiro.</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10 }}>
          {TIPOS_PROJETO.map(({ tipo, valor, prazo, icone }) => (
            <div key={tipo} style={{
              background: 'rgba(26,111,212,0.06)', border: '1px solid rgba(26,111,212,0.15)',
              borderRadius: 10, padding: '12px 14px',
            }}>
              <div style={{ fontSize: 20, marginBottom: 6 }}>{icone}</div>
              <div style={{ ...S.text, fontSize: 13, fontWeight: 600, marginBottom: 4 }}>{tipo}</div>
              <div style={{ display: 'flex', gap: 8 }}>
                <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, color: '#1d9e75' }}>{valor}</span>
                <span style={{ fontSize: 11, color: '#3a5f8a' }}>·</span>
                <span style={{ fontSize: 11, color: '#7a9cc5', fontFamily: 'Space Grotesk, sans-serif' }}>{prazo}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Empresas para sondar */}
      <div style={S.card}>
        <div style={S.title}>🎯 Empresas para sondar na sua região</div>
        <div style={S.subtitle}>Segmentos sem presença digital de qualidade. Ótimos alvos para prospecção ativa.</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8 }}>
          {EMPRESAS_SONDAR.map(({ nome, desc, potencial, cor }) => (
            <div key={nome} style={{
              display: 'flex', alignItems: 'flex-start', gap: 10,
              background: 'rgba(26,111,212,0.04)', border: '1px solid rgba(26,111,212,0.12)',
              borderRadius: 10, padding: '10px 12px',
            }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: cor, marginTop: 5, flexShrink: 0 }} />
              <div>
                <div style={{ ...S.text, fontSize: 13, fontWeight: 600 }}>{nome}</div>
                <div style={{ fontSize: 11, color: '#7a9cc5', marginTop: 2, fontFamily: 'Space Grotesk, sans-serif' }}>{desc}</div>
                <div style={{ fontSize: 10, color: cor, marginTop: 4, fontFamily: 'JetBrains Mono, monospace' }}>potencial {potencial.toLowerCase()}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Metas */}
      <div style={S.card}>
        <div style={S.title}>✅ Metas & objetivos</div>
        <div style={S.subtitle}>Registre suas metas do mês. Clique em uma meta para marcar como concluída.</div>
        {metas.length === 0 ? (
          <div style={{ fontSize: 13, color: '#3a5f8a', fontFamily: 'Space Grotesk, sans-serif', marginBottom: 12 }}>
            Nenhuma meta ainda. Adicione uma abaixo!
          </div>
        ) : (
          <div style={{ marginBottom: 14 }}>
            {metas.map((meta) => (
              <div key={meta.id} onClick={() => toggleMeta(meta.id)} style={{
                display: 'flex', alignItems: 'flex-start', gap: 10,
                padding: '10px 0', borderBottom: '1px solid rgba(26,111,212,0.1)', cursor: 'pointer',
              }}>
                <div style={{
                  width: 18, height: 18, borderRadius: 5, flexShrink: 0, marginTop: 1,
                  border: meta.done ? 'none' : '1.5px solid rgba(26,111,212,0.4)',
                  background: meta.done ? '#1a6fd4' : 'transparent',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  {meta.done && <svg width="10" height="10" fill="none" stroke="#fff" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7"/></svg>}
                </div>
                <span style={{
                  ...S.text, fontSize: 13,
                  textDecoration: meta.done ? 'line-through' : 'none',
                  color: meta.done ? '#3a5f8a' : '#e8f0f8',
                }}>{meta.texto}</span>
              </div>
            ))}
          </div>
        )}
        <div style={{ display: 'flex', gap: 8 }}>
          <Input
            placeholder="Nova meta ou ideia..."
            value={metaInput}
            onChange={(e) => setMetaInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAddMeta()}
            style={{ flex: 1 }}
          />
          <button onClick={handleAddMeta} style={{
            padding: '0 16px', borderRadius: 8, border: 'none',
            background: '#1a6fd4', color: '#fff', fontSize: 13,
            fontFamily: 'Space Grotesk, sans-serif', fontWeight: 600, cursor: 'pointer', whiteSpace: 'nowrap',
          }}>+ Adicionar</button>
        </div>
      </div>

    </div>
  )
}
