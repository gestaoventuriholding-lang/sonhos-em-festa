import { useEffect } from 'react'

// Animacao de entrada: todo elemento .revelar ganha .visivel ao aparecer na tela.
export function useRevelar() {
  useEffect(() => {
    const itens = document.querySelectorAll('.revelar')
    if (!('IntersectionObserver' in window)) {
      itens.forEach((el) => el.classList.add('visivel'))
      return
    }
    const obs = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add('visivel')
            obs.unobserve(en.target)
          }
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
    )
    itens.forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [])
}
