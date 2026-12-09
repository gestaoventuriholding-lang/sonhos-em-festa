// para onde a seta leva: a proxima posicao de parada naquele sentido. Nas pontas
// varios itens param no mesmo lugar, entao nao basta andar a largura de um item.
export function proximaParada(paradas: number[], atual: number, direcao: 1 | -1) {
  const adiante = paradas.filter((p) => (p - atual) * direcao > 2)
  if (!adiante.length) return atual
  return direcao === 1 ? Math.min(...adiante) : Math.max(...adiante)
}
