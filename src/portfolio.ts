// galeria aberta pelo cartao de cada servico; servico sem foto nao entra aqui
import type { NomeDeImagem } from './imagens.ts'

export type Album = { slug: string; titulo: string; fotos: [NomeDeImagem, string][] }

export const albuns: Album[] = [
  {
    slug: 'casamentos',
    titulo: 'Casamentos',
    fotos: [
      ['casamento-14', 'Noivos se beijando sobre a passarela espelhada ao pôr do sol'],
      ['casamento-16', 'Altar com cortinas e flores brancas diante de um lago'],
      ['casamento-04', 'Sandra Cássia ao lado da noiva, diante de um arco de flores'],
      ['casamento-12', 'Noivos de mãos dadas diante de um arco de flores, à noite'],
      ['casamento-22', 'Mesa de bolo com flores vermelhas e luzes pendentes'],
      ['casamento-08', 'Noivos com a equipe da cerimônia no gramado, à noite'],
      ['casamento-21', 'Cadeiras da cerimônia no jardim, com flores brancas no corredor'],
      ['casamento-19', 'Bolo branco com cascata de folhagem e flores'],
      ['casamento-15', 'Sandra Cássia no altar à beira do lago'],
      ['casamento-09', 'Noivos se beijando, com o véu longo estendido na passarela'],
      ['casamento-17', 'Mesa de bolo ao ar livre com arranjos coloridos'],
      ['casamento-24', 'Noivos ao lado do bolo, sob folhagem e luzes'],
      ['casamento-03', 'Sandra Cássia na mesa do celebrante, sob um arco de flores'],
      ['casamento-23', 'Bolo alto cercado de folhagem e flores claras'],
      ['casamento-13', 'Noivos com duas integrantes da equipe no jardim'],
      ['casamento-11', 'Bolo sobre um pedestal de madeira cercado de flores'],
      ['casamento-07', 'Mesa dos noivos com duas cadeiras decoradas com corações de madeira'],
      ['casamento-20', 'Mesa principal com móveis de madeira, lustres e arranjos brancos'],
      ['casamento-01', 'Noiva e convidados reunidos sob flores suspensas'],
      ['casamento-10', 'Mesa de bolo em madeira com vista para o jardim'],
      ['casamento-18', 'Mesa de bolo com folhagem suspensa e arranjos brancos'],
      ['casamento-02', 'Mesas de convidados com laços cor-de-rosa nas cadeiras'],
      ['casamento-06', 'Noivos com convidados no salão'],
    ],
  },
  {
    slug: 'bodas',
    titulo: 'Bodas',
    fotos: [
      ['bodas-07', 'Bolo de quatro andares com folhagem suspensa e flores brancas'],
      ['bodas-01', 'Mesa antiga com bolo, doces e flores cor-de-rosa'],
      ['bodas-02', 'Sandra Cássia atrás da mesa de doces em tons de laranja'],
      ['bodas-05', 'Doces e flores em tons de laranja sobre mesa verde'],
      ['bodas-06', 'Mesa com copos-de-leite e folhagens'],
      ['bodas-04', 'Mesa de doces em ferro verde com flores e folhagem'],
      ['bodas-03', 'Mesa de convidados posta diante da mesa de doces'],
      ['bodas-08', 'Salão com mesa de doces e painel de folhagem em tons terrosos'],
    ],
  },
  {
    slug: '15-anos',
    titulo: '15 anos',
    fotos: [
      ['15anos-08', 'Debutante de vestido vermelho ao lado de uma integrante da equipe'],
      ['15anos-02', 'Mesa de doces com flores em tons de lilás'],
      ['15anos-04', 'Salão com mesas de toalha azul e cadeiras douradas'],
      ['15anos-03', 'Debutante de vestido lilás em uma selfie diante da mesa decorada'],
      ['15anos-09', 'Mesa de 15 anos em azul, com arco de balões e bolo'],
      ['15anos-06', 'Debutante de vestido verde-água ao lado de uma mulher de preto'],
      ['15anos-01', 'Arranjos de flores lilás ao redor do bolo'],
      ['15anos-11', 'Debutante de vestido dourado com a equipe'],
      ['15anos-05', 'Mesa comprida de madeira posta com guardanapos verdes'],
      ['15anos-07', 'Mesa de bolo com flores azuis à beira da água'],
      ['15anos-10', 'Mesa de convidados com taças e guardanapos em lilás'],
    ],
  },
]

export const albumDoServico = (titulo: string) => albuns.find((a) => a.titulo === titulo)

export const enderecoDoAlbum = (album: Album) => `#portfolio-${album.slug}`

export const albumDoEndereco = (hash: string) => albuns.find((a) => enderecoDoAlbum(a) === hash)
