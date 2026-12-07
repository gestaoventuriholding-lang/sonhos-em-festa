import { servicos } from '../../content.ts'
import { atraso } from '../../estilo.ts'
import { Seta } from '../Seta.tsx'

export function Servicos() {
  return (
    <section className="servicos container" id="servicos">
      <div className="titulo-secao revelar">
        <h2>
          Para cada celebração, <em>um jeito de cuidar.</em>
        </h2>
        <p>Assessoria, cerimonial e decoração, da primeira conversa até o último convidado.</p>
      </div>
      <div className="servicos__grade">
        {servicos.map((s, i) => (
          <article key={s.titulo} className="servico revelar" style={atraso(i)}>
            <div className={`servico__foto servico__foto--${s.variante}`}>
              <img src={s.foto} alt={s.alt} loading="lazy" />
            </div>
            <div className="servico__texto">
              <h3>{s.titulo}</h3>
              <p>{s.texto}</p>
              <a href="#contato" className="servico__link" aria-label={`Consultar data para ${s.titulo}`}>
                Consultar data <Seta />
              </a>
            </div>
          </article>
        ))}
      </div>
      <p className="nota revelar">Todos os serviços podem incluir a decoração do evento.</p>
    </section>
  )
}
