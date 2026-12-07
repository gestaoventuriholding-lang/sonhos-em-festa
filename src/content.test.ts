import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { depoimentos, perguntas } from './content.ts'

describe('perguntas frequentes', () => {
  it('perguntas_dadosEstruturadosDoIndex_iguaisAoTextoDaPagina', () => {
    // Arrange
    const html = readFileSync('index.html', 'utf8')
    const blocos = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)]
    const faq = blocos.map((b) => JSON.parse(b[1])).find((j) => j['@type'] === 'FAQPage')
    // Act
    const doIndex = faq.mainEntity.map((q: { name: string; acceptedAnswer: { text: string } }) => ({
      pergunta: q.name,
      resposta: q.acceptedAnswer.text,
    }))
    // Assert
    expect(doIndex).toEqual(perguntas)
  })
})

describe('depoimentos', () => {
  it('depoimentos_comTextoCompleto_trechoEstaDentroDele', () => {
    // Arrange
    const longos = depoimentos.filter((d) => d.completo)
    // Act
    const forados = longos.filter((d) => !d.completo!.join(' ').includes(d.texto))
    // Assert
    expect(longos.length).toBeGreaterThan(0)
    expect(forados).toEqual([])
  })
})
