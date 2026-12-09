import { useRef } from 'react'
import { depoimentos } from '../../content.ts'
import { atraso } from '../../estilo.ts'
import { Setas, Trilho } from '../Carrossel.tsx'

export function Depoimentos() {
  const trilho = useRef<HTMLDivElement>(null)
  return (
    <section className="depoimentos" aria-labelledby="dep-titulo">
      <div className="container">
        <div className="titulo-secao revelar">
          <p className="rotulo">Depoimentos</p>
          <h2 id="dep-titulo">
            Quem celebrou <em>com a gente</em>
          </h2>
          <p>Palavras de noivas e casais sobre a cerimônia, a organização e o carinho da equipe.</p>
        </div>
        <Trilho ref={trilho} id="trilho-depo" className="trilho trilho--depo" rotulo="Depoimentos">
          {depoimentos.map((d, i) => (
            <figure key={d.texto} className={d.escuro ? 'depo depo--escuro revelar' : 'depo revelar'} style={atraso(i % 2)}>
              <blockquote>“{d.texto}”</blockquote>
              {d.completo && (
                <details className="depo__mais">
                  <summary>Ler o depoimento completo</summary>
                  {d.completo.map((paragrafo) => <p key={paragrafo}>{paragrafo}</p>)}
                </details>
              )}
              <figcaption>{d.autor}</figcaption>
            </figure>
          ))}
        </Trilho>
        <Setas trilho={trilho} nome="Depoimentos" />
        <p className="depoimentos__lema">Sonhos em Festa entregando mais um sonho</p>
      </div>
    </section>
  )
}
