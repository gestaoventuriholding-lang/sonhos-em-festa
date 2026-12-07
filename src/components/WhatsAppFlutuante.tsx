import { LINK_WHATSAPP } from '../whatsapp.ts'
import { Icone } from './Icone.tsx'
import { LinkExterno } from './LinkExterno.tsx'

export function WhatsAppFlutuante() {
  return (
    <LinkExterno href={LINK_WHATSAPP} className="whats-flutuante" aria-label="Falar no WhatsApp">
      <Icone nome="whatsapp" />
    </LinkExterno>
  )
}
