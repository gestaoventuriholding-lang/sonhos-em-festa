import { passos } from '../../content.ts'
import { atraso } from '../../estilo.ts'

const icones = {
  conversa: <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z" />,
  proposta: (
    <>
      <path d="M7 3h7l4 4v14H7z" />
      <path d="M14 3v4h4M10 12h5M10 16h5" />
    </>
  ),
  agenda: (
    <>
      <rect x="4" y="5" width="16" height="15" rx="2" />
      <path d="M4 10h16M8 3v4M16 3v4" />
    </>
  ),
  coracao: <path d="M12 20s-8-4.7-8-10.4A4.4 4.4 0 0 1 12 7a4.4 4.4 0 0 1 8 2.6C20 15.3 12 20 12 20Z" />,
}

export function Passos() {
  return (
    <section className="passos container" aria-labelledby="passos-titulo">
      <div className="titulo-secao revelar">
        <p className="rotulo">Passo a passo</p>
        <h2 id="passos-titulo">
          Do planejamento <em>ao último brinde</em>
        </h2>
        <p>Do primeiro contato ao dia da festa, em um processo simples e próximo.</p>
      </div>
      <ol className="passos__grade">
        {passos.map((p, i) => (
          <li key={p.titulo} className="revelar" style={atraso(i)}>
            <span className="passos__icone">
              <svg viewBox="0 0 24 24" aria-hidden="true">{icones[p.icone]}</svg>
            </span>
            <h3>{p.titulo}</h3>
            <p>{p.texto}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
