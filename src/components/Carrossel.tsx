import type { ReactNode, RefObject } from 'react'

export function Setas({ trilho, nome }: { trilho: RefObject<HTMLDivElement | null>; nome: string }) {
  const rolar = (direcao: 1 | -1) => {
    const primeiro = trilho.current?.firstElementChild
    if (!primeiro) return
    const passo = primeiro.getBoundingClientRect().width + 18
    trilho.current?.scrollBy({ left: passo * direcao, behavior: 'smooth' })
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

export function Trilho({ ref, id, className, rotulo, children }: TrilhoProps) {
  return (
    <div ref={ref} className={className} id={id} tabIndex={0} aria-label={rotulo}>
      {children}
    </div>
  )
}
