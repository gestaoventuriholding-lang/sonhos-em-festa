import { Seta } from '../Seta.tsx'

export function Chamada() {
  return (
    <section className="chamada" aria-labelledby="chamada-titulo">
      <div className="container revelar">
        <p className="rotulo">No dia da festa</p>
        <h2 id="chamada-titulo">
          Vocês vivem o momento <span>A gente cuida do resto</span>
        </h2>
        <p>Cerimonial, assessoria e celebrante, com atenção a cada etapa da sua celebração.</p>
        <a href="#contato" className="btn btn--claro">
          Consultar minha data <Seta />
        </a>
        <small>Uberlândia e região</small>
      </div>
    </section>
  )
}
