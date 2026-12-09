import type { NomeDeImagem } from './imagens.ts'

// Todo texto e dado repetido do site mora aqui. As perguntas tambem estao nos
// dados estruturados do index.html; content.test.ts falha se divergirem.
export const instagram = {
  empresa: { usuario: '@sonhos.em.festas', link: 'https://instagram.com/sonhos.em.festas' },
  sandra: { usuario: '@sandracassia30', link: 'https://instagram.com/sandracassia30' },
}

export const menu = [
  { href: '#servicos', texto: 'Serviços' },
  { href: '#sobre', texto: 'A Sandra' },
  { href: '#galeria', texto: 'Galeria' },
  { href: '#duvidas', texto: 'Dúvidas' },
  { href: '#contato', texto: 'Contato' },
]

export const tiposDeEvento = ['Casamentos', 'Bodas', '15 anos', 'Formaturas', 'Eventos corporativos']

export const opcoesDoFormulario = ['Casamento', 'Bodas', '15 anos', 'Formatura', 'Outro']

export const numeros: { valor: number; contar?: boolean; mais?: boolean; legenda: string }[] = [
  { valor: 15, contar: true, mais: true, legenda: 'anos de cerimonial' },
  { valor: 5000, contar: true, mais: true, legenda: 'sonhos realizados' },
  { valor: 5, legenda: 'tipos de celebração' },
  { valor: 3, legenda: 'frentes: assessoria, cerimonial e decoração' },
]

export const servicos: { titulo: string; texto: string; foto: NomeDeImagem; alt: string; variante: string }[] = [
  { titulo: 'Casamentos', texto: 'Assessoria completa e cerimonial do início ao fim.', foto: 'noiva', alt: 'Noiva com véu ao vento diante de arco de rosas brancas e azuis', variante: 'noiva' },
  { titulo: 'Bodas', texto: 'Renovação de votos para casais e suas famílias.', foto: 'servico-bodas', alt: 'Arranjo de lírios brancos sobre a mesa', variante: 'bodas' },
  { titulo: '15 anos', texto: 'A festa da debutante com a família tranquila.', foto: 'debutante', alt: 'Sandra Cássia com a debutante de coroa e vestido rosa, foto de Henry Cruz', variante: 'debutante' },
  { titulo: 'Formaturas', texto: 'Cerimônia e festa com cronograma bem amarrado.', foto: 'servico-formatura', alt: 'Mesa decorada com copos-de-leite e bolo', variante: 'formatura' },
]

export const passos = [
  { icone: 'conversa', titulo: 'Fale com a equipe', texto: 'Conte a data, o tipo de evento, o número de convidados e o local.' },
  { icone: 'proposta', titulo: 'Receba a proposta', texto: 'A resposta vem com a disponibilidade da data e a proposta de atendimento.' },
  { icone: 'agenda', titulo: 'Planejem juntos', texto: 'Roteiro do dia, cronograma, equipe e fornecedores alinhados antes da festa.' },
  { icone: 'coracao', titulo: 'Aproveitem o dia', texto: 'A equipe cuida dos bastidores e conduz tudo para vocês viverem o momento.' },
] as const

export const depoimentos: { texto: string; autor: string; escuro?: boolean; completo?: string[] }[] = [
  {
    // o trecho e copiado do texto completo, sem reescrever (ha teste)
    texto: 'Estava tudo lindo, tudo perfeito! A comida, a organização, o atendimento e toda a equipe foram maravilhosos. Os funcionários foram extremamente atenciosos e cuidadosos com todos os convidados. Recebemos muitos elogios e não tivemos nenhuma reclamação.',
    autor: 'Noiva · Casamento',
    completo: [
      'Irmã Sandra e irmão João, queremos agradecer de todo o nosso coração por tudo!',
      'Nosso casamento foi um dia muito especial e abençoado. Não temos palavras para expressar o quanto ficamos felizes e satisfeitos com tudo! Temos a certeza de que vocês foram anjos que Deus colocou em nosso caminho para fazer parte desse momento tão importante das nossas vidas. Tudo foi preparação de Deus, cada detalhe, cada pessoa e cada cuidado.',
      'Estava tudo lindo, tudo perfeito! A comida, a organização, o atendimento e toda a equipe foram maravilhosos. Os funcionários foram extremamente atenciosos e cuidadosos com todos os convidados. Recebemos muitos elogios e não tivemos nenhuma reclamação.',
      'De verdade, não temos palavras para agradecer por tanto carinho, dedicação e cuidado. Só Deus para retribuir tudo o que vocês fizeram por nós!',
      'Que Deus abençoe grandemente a vida de vocês, sua família e todo o trabalho de vocês. Que Ele continue abrindo portas, prosperando seus caminhos e concedendo muito sucesso. Que nunca faltem bênçãos sobre esse trabalho tão especial.',
      'Gostamos muito, muito, muito mesmo! Vocês fizeram parte de um dos dias mais felizes da nossa história e sempre teremos muita gratidão por isso.',
      'Nosso muito obrigada! Que Deus recompense vocês por tudo!',
    ],
  },
  { texto: 'Vocês fizeram tudo lindo, exatamente do jeitinho que eu sonhei. Sou muito grata por cada detalhe, pela dedicação e por terem cuidado de tudo com tanto amor. Foi tudo perfeito!', autor: 'Noiva · Casamento' },
  { texto: 'A cerimônia foi linda e emocionante. As palavras da Sandra tocaram meu coração e a organização foi impecável. Mas o que mais me marcou foi o carinho da equipe: o tempo todo perguntando se estávamos bem e se precisávamos de alguma coisa. Obrigada por tornar nosso sonho realidade.', autor: 'Noiva · Cerimônia e celebração', escuro: true },
  { texto: 'Obrigado por todo o cuidado num momento tão especial das nossas vidas. Ficou tudo lindo, e o carinho da equipe fez toda a diferença. Que Deus continue abençoando suas mãos. Indicamos de olhos fechados.', autor: 'Casal atendido', escuro: true },
  { texto: 'Obrigada pelo trabalho impecável! Ficou tudo lindo, muito além do que eu imaginava. Mesmo com as adversidades, vocês entregaram o melhor no nosso casamento. A equipe foi maravilhosa e fez desse sonho o mais importante da minha vida.', autor: 'Noivos · Casamento' },
]

export const fotos: { src: NomeDeImagem; alt: string; titulo: string; legenda: string }[] = [
  { src: 'sandra-mesa-azul', alt: 'Sandra Cássia ao lado de uma mesa de doces em azul e branco, com bolo e painel de madeira com folhagem', titulo: 'Azul e branco', legenda: 'A Sandra com a mesa pronta' },
  { src: 'mesa-lilas', alt: 'Mesa de 15 anos em tons de lilás, com arranjos em vasos de cristal, bolo e doces', titulo: 'Tons de lilás', legenda: 'Mesa de 15 anos' },
  { src: 'mesa-flores-suspensas', alt: 'Mesa com bolo de cinco andares, arranjos em vasos de cristal e flores suspensas', titulo: 'Flores no alto', legenda: 'Bolo, arranjos e doces' },
  { src: 'mesa-madeira', alt: 'Mesa de doces em madeira com arranjos de flores brancas, cortina de folhagem e luminárias em formato de flor', titulo: 'Mesa de doces', legenda: 'Madeira, folhagem e flores brancas' },
  { src: 'debutante-2', alt: 'Sandra Cássia abraçada à debutante de vestido preto', titulo: '15 anos', legenda: 'A Sandra com a debutante' },
  { src: 'servico-casamento', alt: 'Bolo de casamento branco com folhagem', titulo: 'Bolo', legenda: 'Branco com folhagem' },
  { src: 'servico-15anos', alt: 'Bandeja de doces finos com uvas e cerejas', titulo: 'Doces finos', legenda: 'Apresentados com uvas e cerejas' },
  { src: 'hero', alt: 'Mesa de doces com bolo branco de cinco andares e copos-de-leite', titulo: 'Decoração', legenda: 'Copos-de-leite e cristais' },
  { src: 'cerimonia-palmeiras', alt: 'Cerimônia ao ar livre entre palmeiras, com passarela ladeada por flores rosas e lanternas', titulo: 'Entre palmeiras', legenda: 'Flores rosas e lanternas' },
  { src: 'cerimonia-lago', alt: 'Cerimônia à beira de um lago, com arco redondo de flores brancas entre duas palmeiras', titulo: 'No lago', legenda: 'Arco redondo de flores brancas' },
  { src: 'cerimonia-jardim', alt: 'Cerimônia em um jardim, com passarela de madeira, cadeiras e arco de flores brancas', titulo: 'No jardim', legenda: 'Passarela de madeira e flores' },
  { src: 'salao-vermelho', alt: 'Salão com mesas de toalha vermelha, cadeiras douradas e arranjos altos de rosas', titulo: 'Salão', legenda: 'Rosas, vermelho e dourado' },
]

// cada problema com a sua solucao
export const comparativo = [
  { sem: 'Você coordena fornecedores no próprio dia', com: 'Fornecedores alinhados no horário certo' },
  { sem: 'Atrasos sem ninguém para resolver', com: 'Equipe cuidando de tudo nos bastidores' },
  { sem: 'A família trabalhando em vez de aproveitar', com: 'Vocês e a família só aproveitam' },
  { sem: 'Cerimônia sem roteiro definido', com: 'Roteiro e cronograma prontos antes da festa' },
]

export const perguntas = [
  { pergunta: 'Com quanto tempo de antecedência devo contratar?', resposta: 'Quanto antes, melhor. A agenda é organizada por data, e os fins de semana mais procurados costumam ser reservados primeiro. Mande a data do seu evento pelo WhatsApp para saber se ela está disponível.' },
  { pergunta: 'Vocês atendem fora de Uberlândia?', resposta: 'Sim. Atendemos Uberlândia e região. Para eventos em outras cidades, consulte a disponibilidade e as condições de deslocamento.' },
  { pergunta: 'O que está incluso na assessoria e no cerimonial?', resposta: 'O acompanhamento desde a primeira conversa, a montagem do roteiro do dia, a coordenação da equipe e dos fornecedores e a condução de tudo no dia do evento. A decoração pode ser incluída no pacote.' },
  { pergunta: 'A Sandra pode ser a celebrante do casamento?', resposta: 'Sim. Além do cerimonial, a Sandra atua como celebrante. Ela escreve a cerimônia a partir das conversas com o casal e conduz tudo no tom que faz sentido para a família.' },
  { pergunta: 'Que tipos de evento vocês fazem?', resposta: 'Casamentos, bodas, festas de 15 anos e formaturas. Se a sua celebração for de outro tipo, fale com a gente.' },
  { pergunta: 'Como peço um orçamento?', resposta: 'Preencha o formulário logo abaixo ou chame no WhatsApp. Conte a data, o tipo de evento, o número de convidados e o local, que a equipe responde com a disponibilidade e uma proposta.' },
]
