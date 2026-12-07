import { existsSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { imagem, imagemDeCartao, imagens, type NomeDeImagem } from './imagens.ts'

const nomes = Object.keys(imagens) as NomeDeImagem[]

describe('imagens', () => {
  it('imagem_todasAsVersoesListadas_existemEmPublic', () => {
    // Arrange
    const caminhos = nomes.flatMap((n) => imagem(n, '100vw').srcSet.split(', ').map((v) => v.split(' ')[0]))
    // Act
    const faltando = caminhos.filter((c) => !existsSync(`public${c}`))
    // Assert
    expect(faltando).toEqual([])
  })

  it('imagemDeCartao_fotoDeitada_pedeLarguraPelaAltura', () => {
    // Arrange
    const alturaDoCartao = 600
    // Act
    const { sizes } = imagemDeCartao('hero', alturaDoCartao, '25vw')
    // Assert
    expect(sizes).toBe('1067px')
  })
})
