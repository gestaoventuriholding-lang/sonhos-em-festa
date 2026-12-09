// versoes em WebP geradas a partir das fotos de public/assets, que continuam
// la como originais: [largura, altura, larguras disponiveis]
export const imagens = {
  noiva: [1066, 1600, [480, 800, 1066]],
  debutante: [1000, 1500, [480, 800, 1000]],
  'debutante-2': [1289, 859, [480, 800, 1200]],
  'servico-bodas': [440, 550, [440]],
  'servico-formatura': [900, 750, [480, 800, 900]],
  'servico-casamento': [410, 520, [410]],
  'servico-15anos': [530, 580, [480, 530]],
  'mesa-madeira': [1400, 1050, [480, 800, 1200]],
  mesa: [900, 1600, [480, 800, 900]],
  hero: [1600, 900, [480, 800, 1200, 1600]],
  sandra: [1024, 1536, [480, 800, 1024]],
  'sandra-recorte': [338, 900, [338]],
  'sandra-retrato': [1200, 1600, [480, 800, 1200]],
  'logo-transparente': [560, 532, [280, 420]],
  'buffet-frios': [920, 1600, [480, 800, 920]],
  'buffet-mesa': [925, 1600, [480, 800, 925]],
  'cerimonia-palmeiras': [1200, 1600, [480, 800, 1200]],
  'cerimonia-lago': [900, 1600, [480, 800, 900]],
  'cerimonia-jardim': [1080, 1349, [480, 800, 1080]],
  'salao-vermelho': [640, 960, [480, 640]],
  'sandra-mesa-azul': [898, 1600, [480, 800, 898]],
  'mesa-lilas': [1200, 1600, [480, 800, 1200]],
  'mesa-flores-suspensas': [900, 1600, [480, 800, 900]],
  'buffet-frutas': [1200, 800, [480, 1200]],
  'buffet-travessas': [960, 1280, [480, 960]],
} as const

export type NomeDeImagem = keyof typeof imagens

const arquivo = (nome: NomeDeImagem, largura: number) => `/assets/web/${nome}-${largura}.webp`

/** Atributos do <img>; `sizes` e a largura em que a foto aparece. */
export function imagem(nome: NomeDeImagem, sizes: string) {
  const [width, height, larguras] = imagens[nome]
  return {
    src: arquivo(nome, larguras[larguras.length - 1]),
    srcSet: larguras.map((l) => `${arquivo(nome, l)} ${l}w`).join(', '),
    sizes,
    width,
    height,
  }
}

/**
 * Foto que preenche um cartao em pe (object-fit: cover): a deitada e cortada
 * nas laterais, entao precisa ser pedida pela altura do cartao.
 */
export function imagemDeCartao(nome: NomeDeImagem, alturaDoCartao: number, sizes: string) {
  const [width, height] = imagens[nome]
  return imagem(nome, width > height ? `${Math.round((alturaDoCartao * width) / height)}px` : sizes)
}
