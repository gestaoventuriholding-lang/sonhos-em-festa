import { tiposDeEvento } from '../../content.ts'
import { atraso } from '../../estilo.ts'
import { Seta } from '../Seta.tsx'
import { imagem } from '../../imagens.ts'

export function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="container hero__grade">
        <div className="hero__texto">
          <p className="rotulo entra" style={atraso(0)}>Transformando sonhos em eventos inesquecíveis!</p>
          <h1 className="entra" style={atraso(1)}>
            Cada detalhe da sua festa, <em>cuidado de perto</em>
          </h1>
          <p className="hero__sub entra" style={atraso(2)}>
            Há mais de 15 anos a equipe da Sonhos em Festa organiza casamentos, bodas, 15 anos e formaturas para que vocês só precisem viver o momento.
          </p>
          <div className="acoes entra" style={atraso(3)}>
            <a href="#contato" className="btn btn--claro">
              Solicitar orçamento <Seta />
            </a>
            <a href="#servicos" className="btn btn--contorno">Ver serviços</a>
          </div>
          <ul className="etiquetas entra" style={atraso(4)} aria-label="Tipos de evento">
            {tiposDeEvento.map((tipo) => <li key={tipo}>{tipo}</li>)}
          </ul>
        </div>

        <div className="hero__visual">
          <figure className="hero__equipe">
            <img {...imagem('equipe-01', '(max-width: 900px) 100vw, 46vw')} alt="A equipe da Sonhos em Festa: Sandra Cássia, de braços cruzados, ao centro, com quatro integrantes sorrindo" fetchPriority="high" />
          </figure>
        </div>
      </div>
    </section>
  )
}
