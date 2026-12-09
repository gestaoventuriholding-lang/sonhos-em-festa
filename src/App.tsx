import { BarraDeProgresso } from './components/BarraDeProgresso.tsx'
import { Portfolio } from './components/Portfolio.tsx'
import { Rodape } from './components/Rodape.tsx'
import { Topo } from './components/Topo.tsx'
import { WhatsAppFlutuante } from './components/WhatsAppFlutuante.tsx'
import { Buffet } from './components/secoes/Buffet.tsx'
import { Celebrante } from './components/secoes/Celebrante.tsx'
import { Chamada } from './components/secoes/Chamada.tsx'
import { Comparativo } from './components/secoes/Comparativo.tsx'
import { Contato } from './components/secoes/Contato.tsx'
import { Depoimentos } from './components/secoes/Depoimentos.tsx'
import { Duvidas } from './components/secoes/Duvidas.tsx'
import { Galeria } from './components/secoes/Galeria.tsx'
import { Hero } from './components/secoes/Hero.tsx'
import { Numeros } from './components/secoes/Numeros.tsx'
import { Passos } from './components/secoes/Passos.tsx'
import { Servicos } from './components/secoes/Servicos.tsx'
import { Sobre } from './components/secoes/Sobre.tsx'
import { useRevelar } from './useRevelar.ts'

export default function App() {
  useRevelar()

  return (
    <>
      <BarraDeProgresso />
      <Topo />
      <main>
        <Hero />
        <Numeros />
        <Servicos />
        <Sobre />
        <Passos />
        <Chamada />
        <Depoimentos />
        <Galeria />
        <Celebrante />
        <Buffet />
        <Comparativo />
        <Duvidas />
        <Contato />
      </main>
      <Rodape />
      <WhatsAppFlutuante />
      <Portfolio />
    </>
  )
}
