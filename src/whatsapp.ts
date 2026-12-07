// Regras do contato: todo link wa.me passa por aqui.
export const NUMERO_WHATSAPP = '5534998880748'
export const TELEFONE_EXIBIDO = '(34) 99888-0748'
export const LINK_WHATSAPP = `https://wa.me/${NUMERO_WHATSAPP}`

export interface PedidoDeOrcamento {
  nome: string
  tipo: string
  /** formato do <input type="date">: AAAA-MM-DD, ou vazio */
  data: string
  whatsapp: string
  mensagem: string
}

/** Devolve null quando falta o nome, unico campo obrigatorio. */
export function montarLinkDeOrcamento(pedido: PedidoDeOrcamento): string | null {
  const nome = pedido.nome.trim()
  if (!nome) return null

  const data = pedido.data ? pedido.data.split('-').reverse().join('/') : 'a definir'
  const linhas = [
    `Olá, Sandra! Meu nome é ${nome}.`,
    `Gostaria de um orçamento para: ${pedido.tipo}.`,
    `Data prevista: ${data}.`,
    pedido.whatsapp ? `Meu WhatsApp: ${pedido.whatsapp}.` : '',
    pedido.mensagem ? `\n${pedido.mensagem.trim()}` : '',
  ].filter(Boolean)

  return `${LINK_WHATSAPP}?text=${encodeURIComponent(linhas.join('\n'))}`
}
