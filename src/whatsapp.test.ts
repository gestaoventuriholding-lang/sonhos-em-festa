import { describe, expect, it } from 'vitest'
import { montarLinkDeOrcamento } from './whatsapp.ts'

const base = { nome: 'Ana', tipo: 'Casamento', data: '', whatsapp: '', mensagem: '' }
const textoDe = (link: string | null) => new URL(link!).searchParams.get('text')

describe('montarLinkDeOrcamento', () => {
  it('montarLinkDeOrcamento_nomeSoComEspacos_retornaNull', () => {
    // Arrange
    const pedido = { ...base, nome: '   ' }
    // Act
    const link = montarLinkDeOrcamento(pedido)
    // Assert
    expect(link).toBeNull()
  })

  it('montarLinkDeOrcamento_soNome_dataADefinir', () => {
    // Arrange
    const pedido = { ...base, nome: '  Ana  ' }
    // Act
    const link = montarLinkDeOrcamento(pedido)
    // Assert
    expect(link).toMatch(/^https:\/\/wa\.me\/5534998880748\?text=/)
    expect(textoDe(link)).toBe('Olá, Sandra! Meu nome é Ana.\nGostaria de um orçamento para: Casamento.\nData prevista: a definir.')
  })

  it('montarLinkDeOrcamento_todosOsCampos_formataDataECodificaTexto', () => {
    // Arrange
    const pedido = { ...base, data: '2027-05-09', whatsapp: '(34) 9 9999-9999', mensagem: ' 80 convidados & jardim ' }
    // Act
    const texto = textoDe(montarLinkDeOrcamento(pedido))
    // Assert
    expect(texto).toContain('Data prevista: 09/05/2027.')
    expect(texto).toContain('Meu WhatsApp: (34) 9 9999-9999.')
    expect(texto).toMatch(/\n\n80 convidados & jardim$/)
  })
})
