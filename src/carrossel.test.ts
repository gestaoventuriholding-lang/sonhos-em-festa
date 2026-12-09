import { describe, expect, it } from 'vitest'
import { proximaParada } from './carrossel.ts'

describe('proximaParada', () => {
  const paradas = [0, 120, 420, 600, 600]

  it('proximaParada_avancando_vaiParaAMaisProximaAdiante', () => {
    // Arrange
    const atual = 0
    // Act
    const destino = proximaParada(paradas, atual, 1)
    // Assert
    expect(destino).toBe(120)
  })

  it('proximaParada_voltando_vaiParaAMaisProximaAtras', () => {
    // Arrange
    const atual = 600
    // Act
    const destino = proximaParada(paradas, atual, -1)
    // Assert
    expect(destino).toBe(420)
  })

  it('proximaParada_naPonta_ficaOndeEsta', () => {
    // Arrange
    const atual = 600
    // Act
    const destino = proximaParada(paradas, atual, 1)
    // Assert
    expect(destino).toBe(600)
  })
})
