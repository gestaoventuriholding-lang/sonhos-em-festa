import type { ComponentProps, CSSProperties } from 'react'
import { Icone } from './Icone.tsx'

// foto como retrato de album: papel branco, fio dourado e um coracao embaixo
export function Moldura({ tamanho, ...img }: ComponentProps<'img'> & { tamanho?: CSSProperties }) {
  return (
    <span className="moldura" style={tamanho}>
      <img {...img} draggable={false} />
      <Icone nome="coracao" />
    </span>
  )
}
