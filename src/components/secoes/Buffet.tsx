import { atraso } from '../../estilo.ts'
import { imagem } from '../../imagens.ts'
import { LINK_BUFFET, TELEFONE_BUFFET } from '../../whatsapp.ts'
import { Icone } from '../Icone.tsx'
import { LinkExterno } from '../LinkExterno.tsx'

const fotos = [
  { nome: 'buffet-frios', alt: 'Tábua de frios com queijos, embutidos, pães e melão decorado com uvas' },
  { nome: 'buffet-mesa', alt: 'Mesa de buffet com várias travessas de frios e frutas, com o bolo ao fundo' },
] as const

export function Buffet() {
  return (
    <section className="buffet container" id="buffet" aria-labelledby="buffet-titulo">
      <div className="titulo-secao revelar">
        <p className="rotulo">Gastronomia</p>
        <h2 id="buffet-titulo">
          JB Buffet <em>Sonhos em Festas</em>
        </h2>
        <p>O buffet do esposo da Sandra. Fale direto pelo WhatsApp do buffet para saber o que pode ser servido na sua celebração.</p>
        <LinkExterno href={LINK_BUFFET} className="btn btn--cheio">
          <Icone nome="whatsapp" /> Buffet {TELEFONE_BUFFET}
        </LinkExterno>
      </div>
      <div className="buffet__fotos">
        {fotos.map((f, i) => (
          <img key={f.nome} className="revelar" style={atraso(i)} {...imagem(f.nome, '(max-width: 900px) 50vw, 30vw')} alt={f.alt} loading="lazy" />
        ))}
      </div>
    </section>
  )
}
