import { useState, type SyntheticEvent } from 'react'
import { instagram, opcoesDoFormulario } from '../../content.ts'
import { LINK_WHATSAPP, TELEFONE_EXIBIDO, montarLinkDeOrcamento } from '../../whatsapp.ts'
import { LinkExterno } from '../LinkExterno.tsx'

export function Contato() {
  const [semNome, setSemNome] = useState(false)

  const enviar = (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const dados = new FormData(form)
    const campo = (nome: string) => String(dados.get(nome) ?? '')
    const link = montarLinkDeOrcamento({
      nome: campo('nome'),
      tipo: campo('tipo'),
      data: campo('data'),
      whatsapp: campo('whatsapp'),
      mensagem: campo('mensagem'),
    })
    setSemNome(!link)
    if (!link) {
      form.querySelector<HTMLInputElement>('[name="nome"]')?.focus()
      return
    }
    window.open(link, '_blank', 'noopener')
  }

  return (
    <section className="contato-bloco container" id="contato">
      <div className="contato revelar">
        <div className="contato__info">
          <h2>
            Vamos conversar sobre <em>a sua data?</em>
          </h2>
          <p>Envie a data e o tipo de celebração. A Sandra responde com a disponibilidade e uma proposta de atendimento.</p>
          <LinkExterno href={LINK_WHATSAPP} className="btn btn--branco">WhatsApp {TELEFONE_EXIBIDO}</LinkExterno>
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
            <input type="date" name="data" />
          </label>
          <label className="largo">
            Seu WhatsApp
            <input type="tel" name="whatsapp" autoComplete="tel" placeholder="(34) 9 9999-9999" />
          </label>
          <label className="largo">
            Mensagem
            <textarea name="mensagem" rows={3} placeholder="Número de convidados, local, o que você imagina para o dia" />
          </label>
          <p className="erro largo" id="form-erro" role="alert" hidden={!semNome}>Preencha seu nome para continuar.</p>
          <button type="submit" className="btn btn--escuro largo">Enviar pelo WhatsApp</button>
        </form>
      </div>
    </section>
  )
}
