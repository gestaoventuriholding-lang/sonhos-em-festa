import { comparativo } from '../../content.ts'
import { atraso } from '../../estilo.ts'

function Lado({ titulo, itens, className, d }: { titulo: string; itens: string[]; className: string; d: number }) {
  return (
    <div className={className} style={atraso(d)}>
      <p className="lado__titulo">{titulo}</p>
      <ul>
        {itens.map((item) => <li key={item}>{item}</li>)}
      </ul>
    </div>
  )
}

export function Comparativo() {
  return (
    <section className="comparativo">
      <div className="container comparativo__inner">
        <div className="titulo-secao revelar">
          <h2>
            Do corre-corre da organização <em>para um dia leve.</em>
          </h2>
          <p>Veja o que muda quando alguém cuida do roteiro, da equipe e dos fornecedores por vocês.</p>
        </div>
        <div className="comparativo__grade">
          <Lado titulo="Sem cerimonial" itens={comparativo.sem} className="lado lado--sem revelar" d={0} />
          <Lado titulo="Com a Sandra" itens={comparativo.com} className="lado lado--com revelar" d={1} />
        </div>
      </div>
    </section>
  )
}
