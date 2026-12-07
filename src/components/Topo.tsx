import { useEffect, useState } from 'react'
import { menu } from '../content.ts'
import { LINK_WHATSAPP } from '../whatsapp.ts'
import { LinkExterno } from './LinkExterno.tsx'

export function Topo() {
  const [rolou, setRolou] = useState(false)
  const [aberto, setAberto] = useState(false)
  const fechar = () => setAberto(false)

  useEffect(() => {
    const aoRolar = () => setRolou(window.scrollY > 40)
    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setAberto(false)
    }
    aoRolar()
    window.addEventListener('scroll', aoRolar, { passive: true })
    document.addEventListener('keydown', aoTeclar)
    return () => {
      window.removeEventListener('scroll', aoRolar)
      document.removeEventListener('keydown', aoTeclar)
    }
  }, [])

  return (
    <header className={rolou || aberto ? 'topo rolou' : 'topo'} id="topo">
      <div className="topo__inner">
        <a href="#inicio" className="marca" aria-label="Sonhos em Festa, início">
          <img className="marca__logo" src="/assets/emblema-transparente.png" alt="" width="58" height="53" />
          <span>Sonhos em Festa</span>
        </a>

        <button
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
          <LinkExterno href={LINK_WHATSAPP} className="btn btn--escuro btn--menu" onClick={fechar}>
            Falar no WhatsApp
          </LinkExterno>
        </nav>
      </div>
    </header>
  )
}
