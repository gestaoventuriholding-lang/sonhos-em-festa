import { describe, expect, it } from 'vitest'
import { LINK_BUFFET, TELEFONE_BUFFET, dataDeHoje, montarOrcamento, type PedidoDeOrcamento } from './whatsapp.ts'

const base = { nome: 'Ana', tipo: 'Casamento', data: '', whatsapp: '', mensagem: '' }
const HOJE = '2026-12-07'
const linkDe = (pedido: PedidoDeOrcamento) => {
  const r = montarOrcamento(pedido, HOJE)
  return 'link' in r ? r.link : ''
}
const textoDe = (pedido: PedidoDeOrcamento) => new URL(linkDe(pedido)).searchParams.get('text')

describe('montarOrcamento', () => {
  it('montarOrcamento_nomeSoComEspacos_erroNoNome', () => {
    // Arrange
    const pedido = { ...base, nome: '   ' }
    // Act
    const r = montarOrcamento(pedido, HOJE)
    // Assert
    expect(r).toEqual({ erro: 'nome' })
  })

  it('montarOrcamento_dataPassada_erroNaData', () => {
    // Arrange
    const pedido = { ...base, data: '2026-12-06' }
    // Act
    const r = montarOrcamento(pedido, HOJE)
    // Assert
    expect(r).toEqual({ erro: 'data' })
  })

  it('montarOrcamento_dataDeHoje_aceita', () => {
    // Arrange
    const pedido = { ...base, data: HOJE }
    // Act
    const texto = textoDe(pedido)
    // Assert
    expect(texto).toContain('Data prevista: 07/12/2026.')
  })

  it('dataDeHoje_mesEDiaDeUmDigito_completaComZero', () => {
    // Arrange
    const agora = new Date(2027, 0, 5, 23, 30)
    // Act
    const r = dataDeHoje(agora)
    // Assert
    expect(r).toBe('2027-01-05')
  })

  it('montarOrcamento_soNome_dataADefinir', () => {
    // Arrange
    const pedido = { ...base, nome: '  Ana  ' }
    // Act
    const link = linkDe(pedido)
    // Assert
    expect(link).toMatch(/^https:\/\/wa\.me\/5534998880748\?text=/)
    expect(textoDe(pedido)).toBe('Olá, Sandra! Meu nome é Ana.\nGostaria de um orçamento para: Casamento.\nData prevista: a definir.')
  })

  it('montarOrcamento_todosOsCampos_formataDataECodificaTexto', () => {
    // Arrange
    const pedido = { ...base, data: '2027-05-09', whatsapp: '(34) 9 9999-9999', mensagem: ' 80 convidados & jardim ' }
    // Act
    const texto = textoDe(pedido)
    // Assert
    expect(texto).toContain('Data prevista: 09/05/2027.')
    expect(texto).toContain('Meu WhatsApp: (34) 9 9999-9999.')
    expect(texto).toMatch(/\n\n80 convidados & jardim$/)
  })
})

describe('buffet', () => {
  it('linkDoBuffet_telefoneExibido_apontaParaOMesmoNumero', () => {
    // Arrange
    const digitos = TELEFONE_BUFFET.replace(/\D/g, '')
    // Act
    const link = LINK_BUFFET
    // Assert
    expect(link).toBe(`https://wa.me/55${digitos}`)
  })
})
