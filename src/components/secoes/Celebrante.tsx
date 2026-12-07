import { Seta } from '../Seta.tsx'
import { imagem } from '../../imagens.ts'

export function Celebrante() {
  return (
    <section className="celebrante-bloco container" id="celebrante">
      <div className="celebrante cartao revelar">
        <a href="#contato" className="celebrante__texto">
          <Seta />
          <p className="rotulo rotulo--ouro">Celebrante</p>
          <h2>
            A cerimônia conduzida por quem <em>conhece a história de vocês</em>
          </h2>
          <p>Além do cerimonial, a Sandra escreve e conduz a cerimônia a partir das conversas com o casal, no tom que faz sentido para cada família.</p>
          <span className="so-leitor">Consultar data</span>
        </a>
        <div className="celebrante__midia">
          <img className="celebrante__foto" {...imagem('mesa', '(max-width: 900px) 100vw, 45vw')} alt="Mesa de cerimônia com copos-de-leite em vasos de cristal e bolo branco" loading="lazy" />
        </div>
      </div>
    </section>
  )
}
