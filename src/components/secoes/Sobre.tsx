import { instagram } from '../../content.ts'
import { atraso } from '../../estilo.ts'
import { LinkExterno } from '../LinkExterno.tsx'

const perfis = [
  { rotulo: 'Instagram da empresa', perfil: instagram.empresa },
  { rotulo: 'Instagram da Sandra', perfil: instagram.sandra },
]

export function Sobre() {
  return (
    <section className="sobre container" id="sobre">
      <figure className="sobre__foto revelar">
        <img src="/assets/sandra.jpg" alt="Sandra Cássia, cerimonialista e celebrante" loading="lazy" />
      </figure>
      <div className="sobre__texto revelar" style={atraso(1)}>
        <p className="rotulo">Quem cuida do seu evento</p>
        <h2>
          Sandra <em>Cássia.</em>
        </h2>
        <p>Cerimonialista e celebrante em Uberlândia há mais de 15 anos, com mais de 5.000 eventos realizados. Acompanho cada família desde a primeira conversa, monto o roteiro do dia, coordeno a equipe e os fornecedores e cuido da decoração para que os anfitriões possam aproveitar a própria festa.</p>
        <p>Minha história com os casamentos nasceu de um recomeço. Depois de um período muito difícil, em que precisei voltar a andar, recebi de Deus um propósito: unir famílias. Trabalhei como cozinheira, fiz muitos cursos e encontrei na decoração e no cerimonial a minha missão.</p>
        <p>Hoje, cada vez que estendo o tapete vermelho para uma noiva entrar, sinto que estou cumprindo esse propósito, e já levei essa missão a casamentos em muitas cidades.</p>
        <div className="redes">
          {perfis.map(({ rotulo, perfil }) => (
            <LinkExterno key={perfil.link} href={perfil.link}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <path d="M17.5 6.5h.01" />
              </svg>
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
