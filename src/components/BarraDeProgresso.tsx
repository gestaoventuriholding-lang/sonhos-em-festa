import { useEffect, useRef } from 'react'

export function BarraDeProgresso() {
  const barra = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let pedido = 0
    const quadro = () => {
      pedido = 0
      const max = document.documentElement.scrollHeight - innerHeight
      if (barra.current) barra.current.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`
    }
    const aoRolar = () => {
      if (!pedido) pedido = requestAnimationFrame(quadro)
    }
    addEventListener('scroll', aoRolar, { passive: true })
    addEventListener('resize', quadro)
    quadro()
    return () => {
      removeEventListener('scroll', aoRolar)
      removeEventListener('resize', quadro)
      cancelAnimationFrame(pedido)
    }
  }, [])

  return <div ref={barra} className="progresso" id="progresso" aria-hidden="true" />
}
