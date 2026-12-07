import { useEffect, useRef } from 'react'
import { instagram } from '../content.ts'
import { LINK_BUFFET, LINK_WHATSAPP, TELEFONE_BUFFET, TELEFONE_EXIBIDO } from '../whatsapp.ts'
import { Icone } from './Icone.tsx'
import { LinkExterno } from './LinkExterno.tsx'
import { Seta } from './Seta.tsx'
import { imagem } from '../imagens.ts'

const ANO_DO_BUILD = new Date().getFullYear()

export function Rodape() {
  const ano = useRef<HTMLSpanElement>(null)

  // o HTML pre-renderizado traz o ano do build; o navegador corrige para o atual
  useEffect(() => {
    if (ano.current) ano.current.textContent = String(new Date().getFullYear())
  }, [])

  return (
    <footer className="rodape">
      <div className="container rodape__inner">
        <div className="rodape__marca">
          <img className="rodape__logo" {...imagem('logo-transparente', '140px')} alt="Sonhos em Festa, assessoria e cerimonial" loading="lazy" />
          <p className="rodape__frase">Cada detalhe da sua festa, cuidado de perto</p>
          <div className="rodape__redes">
            <LinkExterno href={instagram.empresa.link}><Icone nome="instagram" /> Instagram</LinkExterno>
            <LinkExterno href={LINK_WHATSAPP}><Icone nome="whatsapp" /> WhatsApp</LinkExterno>
          </div>
        </div>
        <div className="rodape__contato">
          <p className="rodape__titulo">Dê o primeiro passo para a celebração que vocês sonham</p>
          <a href="#contato" className="btn btn--claro">
            Solicitar orçamento <Seta />
          </a>
          <dl className="rodape__dados">
            <div>
              <dt>Telefone e WhatsApp</dt>
              <dd><LinkExterno href={LINK_WHATSAPP}>{TELEFONE_EXIBIDO}</LinkExterno></dd>
            </div>
            <div>
              <dt>Onde atendemos</dt>
              <dd>Uberlândia, MG, e região</dd>
            </div>
            <div>
              <dt>JB Buffet Sonhos em Festas</dt>
              <dd><LinkExterno href={LINK_BUFFET}>{TELEFONE_BUFFET}</LinkExterno></dd>
            </div>
            <div>
              <dt>A Sandra no Instagram</dt>
              <dd><LinkExterno href={instagram.sandra.link}>{instagram.sandra.usuario}</LinkExterno></dd>
            </div>
            <div>
              <dt>Celebrações</dt>
              <dd>Casamentos, bodas, 15 anos e formaturas</dd>
            </div>
          </dl>
        </div>
        <p className="rodape__copy">
          © <span id="ano" ref={ano} suppressHydrationWarning>{ANO_DO_BUILD}</span> Sonhos em Festa
        </p>
      </div>
    </footer>
  )
}
