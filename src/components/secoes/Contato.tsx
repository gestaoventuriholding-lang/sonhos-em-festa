import { useEffect, useRef, useState, type SyntheticEvent } from 'react'
import { instagram, opcoesDoFormulario } from '../../content.ts'
import { LINK_WHATSAPP, TELEFONE_EXIBIDO, dataDeHoje, montarOrcamento } from '../../whatsapp.ts'
import { Icone } from '../Icone.tsx'
import { LinkExterno } from '../LinkExterno.tsx'

const mensagensDeErro = {
  nome: 'Preencha seu nome para continuar.',
  data: 'Escolha uma data de hoje em diante.',
}

export function Contato() {
  const [erro, setErro] = useState<keyof typeof mensagensDeErro | null>(null)
  const [linkBloqueado, setLinkBloqueado] = useState<string | null>(null)
  const campoData = useRef<HTMLInputElement>(null)

  // no navegador, e nao no build: a pagina pre-renderizada guardaria a data antiga
  useEffect(() => {
    if (campoData.current) campoData.current.min = dataDeHoje()
  }, [])

  const enviar = (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const dados = new FormData(form)
    const campo = (nome: string) => String(dados.get(nome) ?? '')
    const orcamento = montarOrcamento({
      nome: campo('nome'),
      tipo: campo('tipo'),
      data: campo('data'),
      whatsapp: campo('whatsapp'),
      mensagem: campo('mensagem'),
    })
    setLinkBloqueado(null)
    if ('erro' in orcamento) {
      setErro(orcamento.erro)
      form.querySelector<HTMLInputElement>(`[name="${orcamento.erro}"]`)?.focus()
      return
    }
    setErro(null)
    // com 'noopener' o retorno seria sempre null e o bloqueio passaria em silencio
    const janela = window.open(orcamento.link, '_blank')
    if (janela) janela.opener = null
    else setLinkBloqueado(orcamento.link)
  }

  return (
    <section className="contato-bloco container" id="contato">
      <div className="contato revelar">
        <div className="contato__info">
          <p className="rotulo">Orçamento</p>
          <h2>
            Vamos conversar sobre <em>a sua data?</em>
          </h2>
          <p>Envie a data e o tipo de celebração. A Sandra responde com a disponibilidade e uma proposta de atendimento.</p>
          <LinkExterno href={LINK_WHATSAPP} className="btn btn--claro">
            <Icone nome="whatsapp" /> WhatsApp {TELEFONE_EXIBIDO}
          </LinkExterno>
          <p className="contato__mini">
            Instagram <LinkExterno href={instagram.empresa.link}>{instagram.empresa.usuario}</LinkExterno> · Uberlândia e região
          </p>
        </div>

        <form className="formulario" id="form-orcamento" noValidate onSubmit={enviar}>
          <label className="largo">
            Nome
            <input type="text" name="nome" autoComplete="name" required />
          </label>
          <label>
            Tipo de evento
            <select name="tipo">
              {opcoesDoFormulario.map((opcao) => <option key={opcao}>{opcao}</option>)}
            </select>
          </label>
          <label>
            Data prevista
            <input type="date" name="data" ref={campoData} />
          </label>
          <label className="largo">
            Seu WhatsApp
            <input type="tel" name="whatsapp" autoComplete="tel" placeholder="(34) 9 9999-9999" />
          </label>
          <label className="largo">
            Mensagem
            <textarea name="mensagem" rows={3} placeholder="Número de convidados, local, o que você imagina para o dia" />
          </label>
          <p className="erro largo" id="form-erro" role="alert" hidden={!erro}>{erro && mensagensDeErro[erro]}</p>
          {linkBloqueado && (
            <p className="aviso largo" role="alert">
              Seu navegador bloqueou a nova aba. <LinkExterno href={linkBloqueado}>Abrir o WhatsApp com a sua mensagem</LinkExterno>
            </p>
          )}
          <button type="submit" className="btn btn--cheio largo">
            <Icone nome="whatsapp" /> Enviar pelo WhatsApp
          </button>
        </form>
      </div>
    </section>
  )
}
