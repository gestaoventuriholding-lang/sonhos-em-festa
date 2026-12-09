import { comparativo } from '../../content.ts'
import { atraso } from '../../estilo.ts'

export function Comparativo() {
  return (
    <section className="comparativo">
      <div className="container comparativo__inner">
        <div className="titulo-secao revelar">
          <p className="rotulo">Com assessoria</p>
          <h2>
            Do corre-corre da organização <em>para um dia leve</em>
          </h2>
          <p>Veja o que muda quando alguém cuida do roteiro, da equipe e dos fornecedores por vocês.</p>
        </div>
        <ul className="mudancas">
          {comparativo.map(({ sem, com }, i) => (
            <li key={sem} className="revelar" style={atraso(i)}>
              {/* o risco nao e lido por leitor de tela: os rotulos dizem qual e qual */}
              <p className="mudancas__sem">
                <span className="so-leitor">Sem cerimonial: </span>
                <del>{sem}</del>
              </p>
              <p className="mudancas__com">
                <span className="so-leitor">Com a equipe: </span>
                {com}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
