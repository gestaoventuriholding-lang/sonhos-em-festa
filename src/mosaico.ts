// contas do mosaico sem fim: uma grade maior que a tela, em que a peca que sai
// por um lado volta pelo outro

export type Celula = { largura: number; altura: number }

/** Colunas e linhas que cobrem a tela com sobra e mostram todas as fotos. */
export function grade(tela: Celula, celula: Celula, total: number) {
  const colunas = Math.ceil(tela.largura / celula.largura) + 1
  const linhas = Math.max(Math.ceil(tela.altura / celula.altura) + 1, Math.ceil(total / colunas))
  return { colunas, linhas }
}

/** Posicao de uma peca num eixo, entre -tamanho e (quantas - 1) * tamanho. */
export function posicao(indice: number, tamanho: number, quantas: number, deslocamento: number) {
  const volta = tamanho * quantas
  return ((((indice * tamanho + deslocamento + tamanho) % volta) + volta) % volta) - tamanho
}
