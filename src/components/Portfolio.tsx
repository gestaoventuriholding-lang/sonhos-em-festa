import { useEffect, useRef, useState } from 'react'
import { imagem } from '../imagens.ts'
import { albumDoEndereco, type Album } from '../portfolio.ts'
import { Icone } from './Icone.tsx'
import { Moldura } from './Moldura.tsx'
import { Mosaico } from './Mosaico.tsx'

// marca a entrada do historico: aberta por um clique no site ou direto pelo endereco
function voltar() {
  if (history.state?.deDentro) {
    history.back()
    return
  }
  history.replaceState(null, '', '#servicos')
  dispatchEvent(new HashChangeEvent('hashchange'))
  document.getElementById('servicos')?.scrollIntoView()
}

/** Abre a galeria do servico quando o endereco e #portfolio-nome. */
export function Portfolio() {
  const [album, setAlbum] = useState<Album>()

  useEffect(() => {
    const ler = () => {
      const achado = albumDoEndereco(location.hash)
      if (achado && !history.state) history.replaceState({ deDentro: true }, '')
      setAlbum(achado)
    }
    if (albumDoEndereco(location.hash) && !history.state) history.replaceState({ deDentro: false }, '')
    ler()
    window.addEventListener('hashchange', ler)
    return () => window.removeEventListener('hashchange', ler)
  }, [])

  return album ? <Tela key={album.slug} album={album} /> : null
}

function Tela({ album }: { album: Album }) {
  const tela = useRef<HTMLDialogElement>(null)
  // quem pede menos movimento comeca na grade
  const [emGrade, setEmGrade] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [aberta, setAberta] = useState<number | null>(null)

  useEffect(() => {
    const antes = document.activeElement as HTMLElement | null
    if (!tela.current!.open) tela.current!.showModal()
    return () => antes?.focus({ preventScroll: true })
  }, [])

  return (
    <dialog ref={tela} className="portfolio" aria-labelledby="portfolio-titulo" onClose={(e) => e.target === tela.current && voltar()}>
      <header className="portfolio__barra">
        <button type="button" className="btn btn--cheio" onClick={voltar}>
          <Icone nome="anterior" />
          <span>
            Voltar<span className="portfolio__longo"> para a página inicial</span>
          </span>
        </button>
        <div className="portfolio__titulo">
          <p className="rotulo">Portfólio</p>
          <h2 id="portfolio-titulo">{album.titulo}</h2>
        </div>
        <div className="portfolio__acoes">
          <button type="button" className="btn btn--contorno-caramelo" onClick={() => setEmGrade(!emGrade)}>
            {emGrade ? 'Ver em mosaico' : 'Ver em grade'}
          </button>
          <a href="#contato" className="btn btn--contorno-caramelo">
            Consultar data
          </a>
        </div>
      </header>

      {emGrade ? (
        <ul className="portfolio__grade">
          {album.fotos.map(([nome, alt], i) => (
            <li key={nome}>
              <button type="button" onClick={() => setAberta(i)}>
                <Moldura {...imagem(nome, '(max-width: 640px) 50vw, 25vw')} alt={alt} loading="lazy" />
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <>
          <Mosaico fotos={album.fotos} aoAbrir={setAberta} />
          <p className="portfolio__dica">Arraste para ver mais e toque para ampliar</p>
        </>
      )}

      {aberta !== null && <Ampliada fotos={album.fotos} indice={aberta} mudar={setAberta} />}
    </dialog>
  )
}

function Ampliada({ fotos, indice, mudar }: { fotos: Album['fotos']; indice: number; mudar: (i: number | null) => void }) {
  const tela = useRef<HTMLDialogElement>(null)
  const [nome, alt] = fotos[indice]
  const andar = (passo: number) => mudar((indice + passo + fotos.length) % fotos.length)

  useEffect(() => {
    if (!tela.current!.open) tela.current!.showModal()
  }, [])

  return (
    <dialog
      ref={tela}
      className="ampliada"
      aria-label={`Foto ${indice + 1} de ${fotos.length}`}
      onClose={() => mudar(null)}
      onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') andar(-1)
        if (e.key === 'ArrowRight') andar(1)
      }}
    >
      <img {...imagem(nome, '100vw')} alt={alt} />
      <div className="ampliada__controles">
        <button type="button" onClick={() => andar(-1)} aria-label="Foto anterior">
          <Icone nome="anterior" />
        </button>
        <button type="button" className="ampliada__fechar" onClick={() => tela.current!.close()}>
          Fechar
        </button>
        <button type="button" onClick={() => andar(1)} aria-label="Próxima foto">
          <Icone nome="proximo" />
        </button>
      </div>
    </dialog>
  )
}
