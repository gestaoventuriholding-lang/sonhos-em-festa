import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { imagemDeCartao } from '../imagens.ts'
import { grade, posicao } from '../mosaico.ts'
import type { Album } from '../portfolio.ts'
import { Moldura } from './Moldura.tsx'

const medidas = () =>
  window.innerWidth <= 640
    ? { largura: 178, altura: 236, foto: { largura: 150, altura: 200 } }
    : { largura: 304, altura: 360, foto: { largura: 240, altura: 308 } }

type Props = { fotos: Album['fotos']; aoAbrir: (indice: number) => void }

/** Fotos em tela cheia que se repetem sem fim ao arrastar, rolar ou usar as setas. */
export function Mosaico({ fotos, aoAbrir }: Props) {
  const area = useRef<HTMLDivElement>(null)
  const pecas = useRef<(HTMLButtonElement | null)[]>([])
  const estado = useRef({ x: 0, y: 0, vx: 0, vy: 0, arrastando: false, andou: 0, px: 0, py: 0 })
  const pedirQuadro = useRef(() => {})
  const [layout, setLayout] = useState<ReturnType<typeof grade> & ReturnType<typeof medidas>>()

  useEffect(() => {
    const el = area.current!
    // observa em vez de medir na hora: este efeito roda antes de a janela abrir
    const obs = new ResizeObserver(() => {
      if (!el.clientWidth) return
      const m = medidas()
      setLayout({ ...m, ...grade({ largura: el.clientWidth, altura: el.clientHeight }, m, fotos.length) })
    })
    obs.observe(el)
    return () => obs.disconnect()
  }, [fotos])

  useEffect(() => {
    if (!layout) return
    const el = area.current!
    const s = estado.current
    let quadro = 0
    const desenhar = () => {
      quadro = 0
      if (!s.arrastando && Math.abs(s.vx) + Math.abs(s.vy) > 0.2) {
        s.x += s.vx
        s.y += s.vy
        s.vx *= 0.93
        s.vy *= 0.93
        quadro = requestAnimationFrame(desenhar)
      }
      pecas.current.forEach((peca, i) => {
        if (!peca) return
        const x = posicao(i % layout.colunas, layout.largura, layout.colunas, s.x)
        const y = posicao(Math.floor(i / layout.colunas), layout.altura, layout.linhas, s.y)
        peca.style.transform = `translate3d(${x}px, ${y}px, 0)`
      })
    }
    pedirQuadro.current = () => {
      quadro ||= requestAnimationFrame(desenhar)
    }
    // fora do React para poder impedir a rolagem e o "voltar" do touchpad
    const rodar = (e: WheelEvent) => {
      e.preventDefault()
      s.vx = s.vy = 0
      s.x -= e.shiftKey ? e.deltaY : e.deltaX
      s.y -= e.shiftKey ? 0 : e.deltaY
      pedirQuadro.current()
    }
    el.addEventListener('wheel', rodar, { passive: false })
    desenhar()
    return () => {
      el.removeEventListener('wheel', rodar)
      cancelAnimationFrame(quadro)
    }
  }, [layout])

  const pegar = (e: PointerEvent) => {
    if (e.button !== 0) return
    Object.assign(estado.current, { arrastando: true, andou: 0, vx: 0, vy: 0, px: e.clientX, py: e.clientY })
  }
  const mover = (e: PointerEvent) => {
    const s = estado.current
    if (!s.arrastando) return
    s.vx = e.clientX - s.px
    s.vy = e.clientY - s.py
    s.px = e.clientX
    s.py = e.clientY
    s.x += s.vx
    s.y += s.vy
    s.andou += Math.abs(s.vx) + Math.abs(s.vy)
    // so captura depois de arrastar de fato, senao o clique nao chega na foto
    if (s.andou > 6) area.current!.setPointerCapture(e.pointerId)
    pedirQuadro.current()
  }
  const soltar = () => {
    estado.current.arrastando = false
    pedirQuadro.current()
  }
  const teclar = (e: KeyboardEvent) => {
    const passos: Record<string, [number, number]> = { ArrowLeft: [1, 0], ArrowRight: [-1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }
    const passo = passos[e.key]
    if (!passo) return
    e.preventDefault()
    estado.current.vx = passo[0] * 18
    estado.current.vy = passo[1] * 18
    pedirQuadro.current()
  }

  return (
    <div
      ref={area}
      className="mosaico"
      tabIndex={0}
      role="group"
      aria-label="Mosaico de fotos. Use as setas para mover ou escolha Ver em grade."
      onPointerDown={pegar}
      onPointerMove={mover}
      onPointerUp={soltar}
      onPointerCancel={soltar}
      onKeyDown={teclar}
    >
      {layout &&
        Array.from({ length: layout.colunas * layout.linhas }, (_, i) => {
          const indice = i % fotos.length
          const [nome, alt] = fotos[indice]
          return (
            <button
              key={i}
              ref={(el) => {
                pecas.current[i] = el
              }}
              type="button"
              className="mosaico__peca"
              style={{ width: layout.largura, height: layout.altura }}
              // as pecas se repetem: quem navega por teclado ou leitor usa a grade
              tabIndex={-1}
              aria-hidden="true"
              onClick={() => {
                if (estado.current.andou <= 6) aoAbrir(indice)
              }}
            >
              <Moldura
                {...imagemDeCartao(nome, layout.foto.altura, `${layout.foto.largura}px`)}
                tamanho={{ width: layout.foto.largura, height: layout.foto.altura }}
                alt={alt}
              />
            </button>
          )
        })}
    </div>
  )
}
