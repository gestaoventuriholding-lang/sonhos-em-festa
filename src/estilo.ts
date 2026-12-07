import type { CSSProperties } from 'react'

// --d e o atraso escalonado das animacoes (ver .entra e .revelar no CSS)
export const atraso = (d: number) => ({ '--d': d }) as CSSProperties

/** Posicao da letra na animacao de rolagem do titulo. */
export const atrasoDaLetra = (i: number) => ({ '--i': i }) as CSSProperties
