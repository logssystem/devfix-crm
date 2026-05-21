// lib/types.ts
// ATENÇÃO: os campos `id` agora são string (IDs automáticos do Firestore)
// Os campos `clienteId` em Projeto, Demanda e Pagamento também são string

export interface Cliente {
  id: string
  nome: string
  empresa: string
  email: string
  tel: string
  seg: string
  obs: string
  cor: AvatarColor
}

export interface Projeto {
  id: string
  nome: string
  clienteId: string
  host: string
  urlSite: string
  urlApp: string
  prazo: string
  valor: number
  prog: number
  status: 'Em andamento' | 'Aguardando cliente' | 'Concluído' | 'Pausado'
  desc: string
}

export interface Demanda {
  id: string
  titulo: string
  clienteId: string
  prio: 'Normal' | 'Alta' | 'Urgente' | 'Baixa'
  desc: string
  done: boolean
}

export interface Pagamento {
  id: string
  clienteId: string
  desc: string
  valor: number
  venc: string
  status: 'Pendente' | 'Recebido' | 'Atrasado'
}

export interface Meta {
  id: string
  texto: string
  done: boolean
}

export type AvatarColor = 'av0' | 'av1' | 'av2' | 'av3'

export const AVATAR_COLORS: AvatarColor[] = ['av0', 'av1', 'av2', 'av3']

export const SEGMENTOS = [
  'E-commerce',
  'Saúde',
  'Educação',
  'Serviços',
  'Tecnologia',
  'Alimentação',
  'Outro',
] as const

export const HOSPEDAGENS = [
  'Hostinger',
  'AWS',
  'GoDaddy',
  'Vercel',
  'GitHub Pages',
  'WP Engine',
  'DigitalOcean',
  'Outro',
] as const

export const STATUS_PROJETO = [
  'Em andamento',
  'Aguardando cliente',
  'Concluído',
  'Pausado',
] as const

export const PRIORIDADES = ['Normal', 'Alta', 'Urgente', 'Baixa'] as const

export const STATUS_PAGAMENTO = ['Pendente', 'Recebido', 'Atrasado'] as const

export const FRASES_MOTIVACIONAIS = [
  { t: 'O código que você escreve hoje é o legado que você deixa amanhã.', a: 'DevFix' },
  { t: 'Cada bug corrigido é uma batalha vencida. Continue.', a: 'DevFix' },
  { t: 'Grandes projetos começam com uma única linha de código.', a: 'DevFix' },
  { t: 'A disciplina é a ponte entre metas e conquistas.', a: 'Jim Rohn' },
  { t: 'Não é sobre ter tempo, é sobre fazer tempo.', a: 'Anônimo' },
  { t: 'Sucesso é a soma de pequenos esforços repetidos dia após dia.', a: 'Robert Collier' },
  { t: 'O segredo de avançar é começar.', a: 'Mark Twain' },
  { t: 'Você não precisa ser ótimo para começar, mas precisa começar para ser ótimo.', a: 'Zig Ziglar' },
  { t: 'Cada cliente satisfeito é prova do seu talento.', a: 'DevFix' },
  { t: 'Programar é transformar café em soluções.', a: 'DevFix' },
]
