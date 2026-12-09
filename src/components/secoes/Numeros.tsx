import { useEffect, useRef, useState } from 'react'
import { numeros } from '../../content.ts'
import { atraso } from '../../estilo.ts'

const DURACAO_MS = 1400

// conta de 0 ate o alvo quando o numero aparece; sem JS ou com movimento
// reduzido, o valor final ja esta na tela
function Numero({ valor, contar, mais }: { valor: number; contar?: boolean; mais?: boolean }) {
  const ref = useRef<HTMLElement>(null)
  const [atual, setAtual] = useState(valor)

  useEffect(() => {
    const el = ref.current
    if (!contar || !el || !('IntersectionObserver' in window)) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let quadro = 0
    const obs = new IntersectionObserver(
      ([entrada]) => {
        if (!entrada.isIntersecting) return
        obs.disconnect()
        const inicio = performance.now()
        const passo = (agora: number) => {
          const t = Math.min(Math.max((agora - inicio) / DURACAO_MS, 0), 1)
          setAtual(Math.round(valor * (1 - (1 - t) ** 3)))
          if (t < 1) quadro = requestAnimationFrame(passo)
        }
        quadro = requestAnimationFrame(passo)
      },
      { threshold: 0.6 },
    )
    obs.observe(el)
    return () => {
      obs.disconnect()
      cancelAnimationFrame(quadro)
    }
  }, [valor, contar])

  return (
    <strong ref={ref}>
      {atual.toLocaleString('pt-BR')}
      {mais && <em>+</em>}
    </strong>
  )
}

export function Numeros() {
  return (
    <section className="numeros container" aria-labelledby="numeros-titulo">
      <div className="titulo-secao revelar">
        <p className="rotulo">O que fazemos</p>
        <h2 id="numeros-titulo">
          Cerimonial, decoração <em>e celebrante, juntos</em>
        </h2>
        <p>Há mais de 15 anos em Uberlândia, a nossa equipe cuida do roteiro, dos fornecedores e dos bastidores para que a família aproveite a própria festa.</p>
        <p className="lema">Assessoria, Cerimonial, Celebração, Decoração e Buffet, para momentos únicos e especiais</p>
      </div>
      <ul className="numeros__grade">
        {numeros.map((n, i) => (
          <li key={n.legenda} className="revelar" style={atraso(i)}>
            <Numero valor={n.valor} contar={n.contar} mais={n.mais} />
            <span>{n.legenda}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
