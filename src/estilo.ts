import type { CSSProperties } from 'react'

// --d e o atraso escalonado das animacoes (ver .entra e .revelar no CSS)
export const atraso = (d: number) => ({ '--d': d }) as CSSProperties
