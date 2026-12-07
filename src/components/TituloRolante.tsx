import { Fragment } from 'react'
import { atrasoDaLetra } from '../estilo.ts'

/**
 * Titulo cujas letras rolam no hover do cartao. O texto fica inteiro para o
 * leitor de tela e para a busca; as letras animadas sao desenhadas pelo CSS.
 */
export function TituloRolante({ texto }: { texto: string }) {
  const palavras = texto.split(' ')
  return (
    <>
      <span className="so-leitor">{texto}</span>
      <span aria-hidden="true">
        {palavras.map((palavra, p) => {
          const antes = palavras.slice(0, p).join('').length
          return (
            <Fragment key={p}>
              {p > 0 && ' '}
              <span className="rola__palavra">
                {[...palavra].map((letra, i) => (
                  <span key={i} className="rola__letra" data-letra={letra} style={atrasoDaLetra(antes + i)} />
                ))}
              </span>
            </Fragment>
          )
        })}
      </span>
    </>
  )
}
