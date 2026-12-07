// Regras do contato: todo link wa.me passa por aqui.
export const NUMERO_WHATSAPP = '5534998880748'
export const TELEFONE_EXIBIDO = '(34) 99888-0748'
export const LINK_WHATSAPP = `https://wa.me/${NUMERO_WHATSAPP}`

// JB Buffet Sonhos em Festas: contato proprio
export const TELEFONE_BUFFET = '(34) 99798-9871'
export const LINK_BUFFET = 'https://wa.me/5534997989871'

export interface PedidoDeOrcamento {
  nome: string
  tipo: string
  /** formato do <input type="date">: AAAA-MM-DD, ou vazio */
  data: string
  whatsapp: string
  mensagem: string
}

export type Orcamento = { link: string } | { erro: 'nome' | 'data' }

/** Data local no formato do <input type="date">. */
export const dataDeHoje = (agora = new Date()) =>
  [agora.getFullYear(), agora.getMonth() + 1, agora.getDate()].map((n) => String(n).padStart(2, '0')).join('-')

/** O nome e obrigatorio; a data e opcional, mas nao pode ter passado. */
export function montarOrcamento(pedido: PedidoDeOrcamento, hoje = dataDeHoje()): Orcamento {
  const nome = pedido.nome.trim()
  if (!nome) return { erro: 'nome' }
  if (pedido.data && pedido.data < hoje) return { erro: 'data' }

  const data = pedido.data ? pedido.data.split('-').reverse().join('/') : 'a definir'
  const linhas = [
    `Olá, Sandra! Meu nome é ${nome}.`,
    `Gostaria de um orçamento para: ${pedido.tipo}.`,
    `Data prevista: ${data}.`,
    pedido.whatsapp ? `Meu WhatsApp: ${pedido.whatsapp}.` : '',
    pedido.mensagem ? `\n${pedido.mensagem.trim()}` : '',
  ].filter(Boolean)

  return { link: `${LINK_WHATSAPP}?text=${encodeURIComponent(linhas.join('\n'))}` }
}
