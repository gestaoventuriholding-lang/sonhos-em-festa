import { instagram } from '../../content.ts'
import { atraso } from '../../estilo.ts'
import { Icone } from '../Icone.tsx'
import { LinkExterno } from '../LinkExterno.tsx'
import { imagem } from '../../imagens.ts'

const perfis = [
  { rotulo: 'Instagram da empresa', perfil: instagram.empresa },
  { rotulo: 'Instagram da Sandra', perfil: instagram.sandra },
]

export function Sobre() {
  return (
    <section className="sobre container" id="sobre">
      <figure className="sobre__foto revelar">
        <img {...imagem('sandra', '(max-width: 900px) 90vw, 36vw')} alt="Sandra Cássia, cerimonialista e celebrante, em pé, de braços cruzados e sorrindo, diante de um painel de luz" loading="lazy" />
      </figure>
      <div className="sobre__texto revelar" style={atraso(1)}>
        <p className="rotulo">A cerimonialista</p>
        <h2>
          Sandra <em>Cássia</em>
        </h2>
        <p>Cerimonialista e celebrante em Uberlândia há mais de 15 anos, com mais de 5.000 eventos realizados. Acompanho cada família desde a primeira conversa, monto o roteiro do dia, coordeno a equipe e os fornecedores e cuido da decoração para que os anfitriões possam aproveitar a própria festa.</p>
        <p>Minha história com os casamentos nasceu de um recomeço. Depois de um período muito difícil, em que precisei voltar a andar, recebi de Deus um propósito: unir famílias. Trabalhei como cozinheira, fiz muitos cursos e encontrei na decoração e no cerimonial a minha missão.</p>
        <p>Hoje, cada vez que estendo o tapete vermelho para uma noiva entrar, sinto que estou cumprindo esse propósito, e já levei essa missão a casamentos em muitas cidades.</p>
        <div className="redes">
          {perfis.map(({ rotulo, perfil }) => (
            <LinkExterno key={perfil.link} href={perfil.link}>
              <Icone nome="instagram" />
              <span>
                <small>{rotulo}</small>
                <strong>{perfil.usuario}</strong>
              </span>
            </LinkExterno>
          ))}
        </div>
      </div>
    </section>
  )
}
