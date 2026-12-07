import { servicos } from '../../content.ts'
import { atraso } from '../../estilo.ts'
import { Seta } from '../Seta.tsx'
import { TituloRolante } from '../TituloRolante.tsx'
import { imagemDeCartao } from '../../imagens.ts'

export function Servicos() {
  return (
    <section className="servicos container" id="servicos">
      <div className="titulo-secao revelar">
        <h2>
          Para cada celebração, <em>um jeito de cuidar</em>
        </h2>
        <p>Assessoria, cerimonial e decoração, da primeira conversa até o último convidado.</p>
      </div>
      <div className="servicos__grade">
        {servicos.map((s, i) => (
          <article key={s.titulo} className="servico cartao revelar" style={atraso(i)}>
            <div className={`servico__foto servico__foto--${s.variante}`}>
              <img {...imagemDeCartao(s.foto, 600, '(max-width: 640px) 100vw, (max-width: 900px) 50vw, 25vw')} alt={s.alt} loading="lazy" />
            </div>
            <a href="#contato" className="cartao__corpo">
              <Seta />
              <div className="cartao__texto">
                <h3>
                  <TituloRolante texto={s.titulo} />
                </h3>
                <p>{s.texto}</p>
                <span className="so-leitor">Consultar data</span>
              </div>
            </a>
          </article>
        ))}
      </div>
      <p className="nota revelar">Todos os serviços podem incluir a decoração do evento.</p>
    </section>
  )
}
