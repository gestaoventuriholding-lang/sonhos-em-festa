import { useEffect, useState, type ReactNode, type RefObject } from 'react'
import { proximaParada } from '../carrossel.ts'
import { Icone } from './Icone.tsx'

export function Setas({ trilho, nome }: { trilho: RefObject<HTMLDivElement | null>; nome: string }) {
  const [pontas, setPontas] = useState({ inicio: true, fim: false })

  useEffect(() => {
    const el = trilho.current
    if (!el) return
    const atualizar = () =>
      setPontas({ inicio: el.scrollLeft <= 1, fim: el.scrollWidth - el.clientWidth - el.scrollLeft <= 1 })
    atualizar()
    el.addEventListener('scroll', atualizar, { passive: true })
    window.addEventListener('resize', atualizar)
    return () => {
      el.removeEventListener('scroll', atualizar)
      window.removeEventListener('resize', atualizar)
    }
  }, [trilho])

  const rolar = (direcao: 1 | -1) => {
    const el = trilho.current
    if (!el) return
    // onde cada item para: no meio, limitado pelas pontas do trilho
    const area = el.getBoundingClientRect()
    const maximo = el.scrollWidth - el.clientWidth
    const paradas = Array.from(el.children, (item) => {
      const caixa = item.getBoundingClientRect()
      const centro = el.scrollLeft + caixa.left + caixa.width / 2 - (area.left + area.width / 2)
      return Math.min(maximo, Math.max(0, centro))
    })
    const reduzido = matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollTo({ left: proximaParada(paradas, el.scrollLeft, direcao), behavior: reduzido ? 'auto' : 'smooth' })
  }
  return (
    <div className="setas">
      {/* aria-disabled em vez de disabled: o botao nao perde o foco do teclado na ponta */}
      <button type="button" aria-label={`${nome}: anterior`} aria-disabled={pontas.inicio} onClick={() => rolar(-1)}>
        <Icone nome="anterior" />
      </button>
      <button type="button" aria-label={`${nome}: próximo`} aria-disabled={pontas.fim} onClick={() => rolar(1)}>
        <Icone nome="proximo" />
      </button>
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

// largura do fade: o CSS reduz no celular, para nao passar por cima do item
const FADE = 'var(--fade, 56px)'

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
