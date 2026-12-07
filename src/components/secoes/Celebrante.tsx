import { Seta } from '../Seta.tsx'

export function Celebrante() {
  return (
    <section className="celebrante-bloco container" id="celebrante">
      <div className="celebrante revelar">
        <div className="celebrante__texto">
          <p className="rotulo rotulo--ouro">Celebrante</p>
          <h2>
            A cerimônia conduzida por quem <em>conhece a história de vocês</em>
          </h2>
          <p>Além do cerimonial, a Sandra escreve e conduz a cerimônia a partir das conversas com o casal, no tom que faz sentido para cada família.</p>
          <a href="#contato" className="btn btn--seta">
            Consultar data <Seta />
          </a>
        </div>
        <img className="celebrante__foto" src="/assets/mesa.jpg" alt="Mesa de cerimônia com copos-de-leite em vasos de cristal e bolo branco" loading="lazy" />
      </div>
    </section>
  )
}
