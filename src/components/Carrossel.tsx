import { useEffect, type ReactNode, type RefObject } from 'react'

export function Setas({ trilho, nome }: { trilho: RefObject<HTMLDivElement | null>; nome: string }) {
  const rolar = (direcao: 1 | -1) => {
    const primeiro = trilho.current?.firstElementChild
    if (!primeiro) return
    const passo = primeiro.getBoundingClientRect().width + 18
    const reduzido = matchMedia('(prefers-reduced-motion: reduce)').matches
    trilho.current?.scrollBy({ left: passo * direcao, behavior: reduzido ? 'auto' : 'smooth' })
  }
  return (
    <div className="setas">
      <button type="button" aria-label={`${nome}: anterior`} onClick={() => rolar(-1)}>←</button>
      <button type="button" aria-label={`${nome}: próximo`} onClick={() => rolar(1)}>→</button>
    </div>
  )
}

interface TrilhoProps {
  ref: RefObject<HTMLDivElement | null>
  id: string
  className: string
  rotulo: string
  children: ReactNode
}

const FADE = '56px'

export function Trilho({ ref, id, className, rotulo, children }: TrilhoProps) {
  // o fade aparece so no lado em que ainda ha conteudo escondido
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const atualizar = () => {
      const resto = el.scrollWidth - el.clientWidth - el.scrollLeft
      el.style.setProperty('--fade-inicio', el.scrollLeft > 1 ? FADE : '0px')
      el.style.setProperty('--fade-fim', resto > 1 ? FADE : '0px')
    }
    atualizar()
    el.addEventListener('scroll', atualizar, { passive: true })
    window.addEventListener('resize', atualizar)
    return () => {
      el.removeEventListener('scroll', atualizar)
      window.removeEventListener('resize', atualizar)
    }
  }, [ref])

  return (
    <div ref={ref} className={className} id={id} tabIndex={0} aria-label={rotulo}>
      {children}
    </div>
  )
}
