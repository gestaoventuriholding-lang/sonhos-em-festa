import { useEffect, useRef, useState } from 'react'
import { menu } from '../content.ts'
import { LINK_WHATSAPP } from '../whatsapp.ts'
import { Icone } from './Icone.tsx'
import { LinkExterno } from './LinkExterno.tsx'

export function Topo() {
  const [rolou, setRolou] = useState(false)
  const [aberto, setAberto] = useState(false)
  const fechar = () => setAberto(false)
  const botao = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!aberto) return
    const telaLarga = matchMedia('(min-width: 901px)')
    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setAberto(false)
      botao.current?.focus()
    }
    const aoAlargar = () => {
      if (telaLarga.matches) setAberto(false)
    }
    document.documentElement.classList.add('menu-aberto')
    document.addEventListener('keydown', aoTeclar)
    telaLarga.addEventListener('change', aoAlargar)
    return () => {
      document.documentElement.classList.remove('menu-aberto')
      document.removeEventListener('keydown', aoTeclar)
      telaLarga.removeEventListener('change', aoAlargar)
    }
  }, [aberto])

  useEffect(() => {
    const aoRolar = () => setRolou(window.scrollY > 40)
    aoRolar()
    window.addEventListener('scroll', aoRolar, { passive: true })
    return () => window.removeEventListener('scroll', aoRolar)
  }, [])

  return (
    <header className={rolou || aberto ? 'topo rolou' : 'topo'} id="topo">
      <div className="topo__inner">
        <a href="#inicio" className="marca" aria-label="Sonhos em Festa, início">
          <img className="marca__logo" src="/assets/emblema-transparente.png" alt="" width="58" height="53" />
          <span>Sonhos em Festa</span>
        </a>

        <button
          ref={botao}
          type="button"
          className="menu-btn"
          aria-expanded={aberto}
          aria-controls="menu"
          aria-label={aberto ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setAberto(!aberto)}
        >
          <span />
          <span />
        </button>

        <nav className={aberto ? 'menu aberto' : 'menu'} id="menu" aria-label="Principal">
          {menu.map((item) => (
            <a key={item.href} href={item.href} onClick={fechar}>
              {item.texto}
            </a>
          ))}
          <LinkExterno href={LINK_WHATSAPP} className="btn btn--cheio btn--menu" onClick={fechar}>
            <Icone nome="whatsapp" /> Falar no WhatsApp
          </LinkExterno>
        </nav>
      </div>
    </header>
  )
}
