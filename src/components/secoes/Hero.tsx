import { tiposDeEvento } from '../../content.ts'
import { atraso } from '../../estilo.ts'
import { Seta } from '../Seta.tsx'

export function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="container hero__grade">
        <div className="hero__texto">
          <p className="selo entra" style={atraso(0)}>Cerimonialista e celebrante em Uberlândia</p>
          <h1 className="entra" style={atraso(1)}>
            Cada detalhe da sua festa, <em>cuidado de perto.</em>
          </h1>
          <p className="hero__sub entra" style={atraso(2)}>
            Há mais de 15 anos a Sandra Cássia organiza casamentos, bodas, 15 anos e formaturas para que vocês só precisem viver o momento.
          </p>
          <div className="acoes entra" style={atraso(3)}>
            <a href="#contato" className="btn btn--seta">
              Solicitar orçamento <Seta />
            </a>
            <a href="#servicos" className="btn btn--contorno">Ver serviços</a>
          </div>
          <ul className="etiquetas entra" style={atraso(4)} aria-label="Tipos de evento">
            {tiposDeEvento.map((tipo) => <li key={tipo}>{tipo}</li>)}
          </ul>
        </div>

        <div className="hero__visual">
          <div className="hero__circulo" aria-hidden="true" />
          <div className="hero__arco hero__arco--1" aria-hidden="true" />
          <div className="hero__arco hero__arco--2" aria-hidden="true" />
          <img className="hero__sandra" src="/assets/sandra-recorte.png" alt="Sandra Cássia, cerimonialista, de braços cruzados e sorrindo" width="338" height="900" />
        </div>
      </div>
    </section>
  )
}
