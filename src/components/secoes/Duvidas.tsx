import { perguntas } from '../../content.ts'
import { atraso } from '../../estilo.ts'
import { LINK_WHATSAPP } from '../../whatsapp.ts'
import { LinkExterno } from '../LinkExterno.tsx'

export function Duvidas() {
  return (
    <section className="faq container" id="duvidas" aria-labelledby="faq-titulo">
      <div className="faq__topo revelar">
        <p className="rotulo">Antes de contratar</p>
        <h2 id="faq-titulo">
          Perguntas <em>frequentes</em>
        </h2>
        <p>
          Não encontrou o que procurava? <LinkExterno href={LINK_WHATSAPP}>Chame no WhatsApp</LinkExterno>.
        </p>
      </div>
      <div className="faq__lista revelar" style={atraso(1)}>
        {perguntas.map((p) => (
          <details key={p.pergunta} className="faq__item">
            <summary>
              {p.pergunta}
              <span className="faq__icone" aria-hidden="true" />
            </summary>
            <p>{p.resposta}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
