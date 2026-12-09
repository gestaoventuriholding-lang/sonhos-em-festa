import { describe, expect, it } from 'vitest'
import { grade, posicao } from './mosaico.ts'

describe('mosaico', () => {
  it('grade_muitasFotos_temCelulaParaTodas', () => {
    // Arrange
    const tela = { largura: 390, altura: 700 }
    const celula = { largura: 180, altura: 230 }
    // Act
    const { colunas, linhas } = grade(tela, celula, 24)
    // Assert
    expect(colunas * linhas).toBeGreaterThanOrEqual(24)
    expect((colunas - 1) * celula.largura).toBeGreaterThanOrEqual(tela.largura)
    expect((linhas - 1) * celula.altura).toBeGreaterThanOrEqual(tela.altura)
  })

  it('posicao_qualquerDeslocamento_ficaDentroDaVolta', () => {
    // Arrange
    const deslocamentos = [0, 99, -99, 12345, -12345]
    // Act
    const posicoes = deslocamentos.flatMap((d) => [0, 1, 2, 3].map((i) => posicao(i, 100, 4, d)))
    // Assert
    expect(posicoes.every((p) => p >= -100 && p < 300)).toBe(true)
  })

  it('posicao_pecaQueSaiPelaEsquerda_voltaPelaDireita', () => {
    // Arrange
    const deslocamento = -101
    // Act
    const p = posicao(0, 100, 4, deslocamento)
    // Assert
    expect(p).toBe(299)
  })
})
