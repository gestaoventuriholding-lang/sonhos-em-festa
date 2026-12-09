import { useRef } from 'react'
import { fotos, instagram } from '../../content.ts'
import { Setas, Trilho } from '../Carrossel.tsx'
import { Icone } from '../Icone.tsx'
import { LinkExterno } from '../LinkExterno.tsx'
import { TituloRolante } from '../TituloRolante.tsx'
import { imagemDeCartao } from '../../imagens.ts'

export function Galeria() {
  const trilho = useRef<HTMLDivElement>(null)
  return (
    <section className="galeria container" id="galeria" aria-labelledby="galeria-titulo">
      <div className="titulo-secao revelar">
        <p className="rotulo">Galeria</p>
        <h2 id="galeria-titulo">
          Celebrações que <em>passaram por aqui</em>
        </h2>
        <p>Cerimônias, mesas, doces e momentos de quem já celebrou com a gente.</p>
      </div>
      <Trilho ref={trilho} id="trilho-galeria" className="trilho trilho--fotos revelar" rotulo="Fotos de celebrações">
        {fotos.map((f) => (
          <figure key={f.src} className="foto cartao">
            <img {...imagemDeCartao(f.src, 560, '(max-width: 900px) 74vw, 36vw')} alt={f.alt} loading="lazy" />
            <figcaption className="cartao__corpo">
              <div className="cartao__texto">
                <strong>
                  <TituloRolante texto={f.titulo} />
                </strong>
                <p>{f.legenda}</p>
              </div>
            </figcaption>
          </figure>
        ))}
      </Trilho>
      <div className="galeria__acoes">
        <LinkExterno href={instagram.empresa.link} className="btn btn--contorno-caramelo">
          <Icone nome="instagram" /> Ver mais no Instagram
        </LinkExterno>
        <Setas trilho={trilho} nome="Galeria" />
      </div>
    </section>
  )
}
