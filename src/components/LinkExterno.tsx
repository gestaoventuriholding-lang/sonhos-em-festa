import type { ComponentProps } from 'react'

// link que abre em nova aba sem dar acesso a pagina de origem
export function LinkExterno(props: ComponentProps<'a'>) {
  return <a target="_blank" rel="noopener" {...props} />
}
