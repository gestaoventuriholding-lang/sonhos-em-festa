import { useRef } from 'react'
import { fotos, instagram } from '../../content.ts'
import { Setas, Trilho } from '../Carrossel.tsx'
import { LinkExterno } from '../LinkExterno.tsx'

export function Galeria() {
  const trilho = useRef<HTMLDivElement>(null)
  return (
    <section className="galeria container" id="galeria" aria-labelledby="galeria-titulo">
      <div className="titulo-secao revelar">
        <h2 id="galeria-titulo">
          Celebrações que <em>passaram por aqui.</em>
        </h2>
        <p>Mesas, doces e momentos de quem já celebrou com a gente.</p>
      </div>
      <Trilho ref={trilho} id="trilho-galeria" className="trilho trilho--fotos revelar" rotulo="Fotos de celebrações">
        {fotos.map((f) => (
          <figure key={f.src} className="foto">
            <img src={f.src} alt={f.alt} loading="lazy" />
            <figcaption>
              <strong>{f.titulo}</strong>
              <span>{f.legenda}</span>
            </figcaption>
          </figure>
        ))}
      </Trilho>
      <div className="galeria__acoes">
        <LinkExterno href={instagram.empresa.link} className="btn btn--contorno-caramelo">Ver mais no Instagram</LinkExterno>
        <Setas trilho={trilho} nome="Galeria" />
      </div>
    </section>
  )
}
