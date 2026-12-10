# CLAUDE.md — Site da Sonhos em Festa

Landing page de uma página da Sonhos em Festa (equipe liderada por Sandra Cássia, cerimonialista e celebrante, em Uberlândia/MG). Objetivo: levar o visitante ao WhatsApp.
Idioma do projeto: português do Brasil. Comentários de código em português, sem acentos.

Este repositório é **público**: não escrever aqui caminho de máquina, dado interno ou segredo. A ligação com o Ecossistema fica no `CLAUDE.local.md` (fora do Git).

## Stack

| Item | Valor |
|---|---|
| Base | React 19 + TypeScript 6 + Vite 8, estática, sem backend nem banco |
| Estilo | CSS puro com variáveis: `src/index.css` (tokens e base), `src/App.css` (componentes). Sem Tailwind, sem CSS-in-JS |
| Dependências de execução | `react`, `react-dom` e as fontes `@fontsource-variable/*`. Outra dependência: perguntar antes |
| Qualidade | `oxlint`, `vitest`, CI em PR para `main` |
| Hospedagem | Cloudflare Pages (build `npm run build`, saída `dist`), `https://sonhosemfestas.com.br`; `www` redireciona para o domínio sem www. O `vercel.json` fica até a Vercel ser desligada |
| Node | versão em `.nvmrc` |

## Comandos

| Ação | Comando |
|---|---|
| Instalar | `npm install` |
| Desenvolvimento | `npm run dev` |
| Build (tipos, bundle e pré-renderização) | `npm run build` |
| Ver o build | `npm run preview` |
| Lint | `npm run lint -- --deny-warnings` |
| Testes | `npm test` |

## Estrutura

| Caminho | Papel |
|---|---|
| `src/content.ts` | Listas e dados repetidos (menu, serviços, passos, depoimentos, fotos, perguntas) |
| `src/whatsapp.ts` | Número e montagem do link de orçamento. Todo link `wa.me` passa por aqui. Testado |
| `src/components/secoes/` | Uma seção por arquivo; a ordem é montada em `src/App.tsx` |
| `src/components/` | Topo, rodapé, carrossel, barra de progresso, WhatsApp flutuante |
| `src/imagens.ts` | Fotos em WebP e seus tamanhos. Testado |
| `src/portfolio.ts` | Fotos da galeria de cada serviço, aberta em `#portfolio-nome` |
| `src/mosaico.ts`, `src/components/Mosaico.tsx`, `Portfolio.tsx` | Galeria em tela cheia: mosaico sem fim, grade e foto ampliada. Contas testadas |
| `src/components/Icone.tsx` | Todos os ícones do site |
| `src/useRevelar.ts` | Animação de entrada (`.revelar` → `.visivel`) |
| `src/entry-server.tsx`, `scripts/prerender.mjs` | Pré-renderização: o texto da página sai no HTML do build |
| `public/assets/` | Fotos e logos, com URL fixa (usadas no `og:image` e nos dados estruturados) |
| `index.html` | `<head>`: meta tags, Open Graph, fontes e JSON-LD |

## Cuidados

- Os textos curtos de cada seção ficam no próprio componente; listas ficam em `content.ts`.
- Perguntas frequentes existem em `content.ts` e no JSON-LD do `index.html`. Um teste falha se divergirem.
- O JB Buffet Sonhos em Festas (de João Batista) tem telefone próprio, em `src/whatsapp.ts`.
- A empresa fala em "equipe" (pedido da cliente). A Sandra aparece pelo nome só onde é pessoal: liderança, celebrante, história e Instagram dela. Depoimentos não se alteram.
- Só entra na galeria foto de evento realizado pela cliente.
- Serviço sem foto não tem álbum em `src/portfolio.ts`: o cartão leva ao orçamento.
- Telefone aparece em `src/whatsapp.ts` e no JSON-LD. Domínio aparece em `index.html`, `public/robots.txt` e `public/sitemap.xml`.
- A página é pré-renderizada: nada de `window` ou `document` fora de `useEffect` e de manipuladores de evento.
- Não inventar depoimento, número, foto ou promessa. O que não veio da cliente não entra.

## Identidade visual

Tokens em `src/index.css`. Reutilizar; não criar cor, raio ou sombra solta.

| Token | Valor | Uso |
|---|---|---|
| `--creme` / `--areia` / `--nude` | `#F8F2EA` / `#EFE3D3` / `#E2CDB2` | Fundos claros |
| `--fundo-claro` / `--fundo-marrom` / `--fundo-cinza` | `#FBF8F3` / `#E6D5C0` / `#DEDAD5` | Fundo das seções, alternados (escolha do cliente); definidos por seção no fim de `src/App.css` |
| `--branco` | `#FFFDF9` | Cartões e texto sobre fundo escuro |
| `--caramelo` | `#8A6239` | Cor principal: links, destaques |
| `--ouro` / `--ouro-claro` | `#C9A46A` / `#E3C590` | Detalhes; `ouro-claro` para texto sobre escuro |
| `--cacau` | `#2E241C` | Texto e fundos escuros |
| `--serif` / `--sans` | Lora / Nunito Sans | Títulos / corpo |
| `--serif` / `--sans` dentro de `.sobre` | Cormorant Garamond / Source Sans 3 | Só a seção Sobre, sem itálico e título em 600 (escolha do cliente) |

Todo título de seção tem antes um `<p className="rotulo">` (traço e caixa alta, modelo do usuário); não usar pílula.

Título de seção usa `.titulo-secao`: texto embaixo do título, alinhado à esquerda; não voltar às duas colunas.

Títulos sem ponto final (interrogação permanece). Botões com cantos de `--raio-botao`, sem pílula nem disco na seta: `.btn--claro` sobre escuro, `.btn--cheio` e contornos sobre claro. Usam as variantes `.btn` de `src/App.css` e ícones de `Icone.tsx`; não usar caractere de texto como ícone.

A galeria dos serviços é clara, com as fotos de mesmo tamanho em molduras de álbum (`Moldura.tsx`): fio dourado, leve inclinação, coração embaixo e losango entre elas (escolha do usuário).

Carrosséis: o item do meio fica centralizado, com degradê dos dois lados sem cobri-lo. No computador o primeiro e o último encostam na borda, sem vazio (pedido do usuário); no celular todos ficam no meio.

O topo mostra a foto da equipe em moldura retangular com fio dourado e estrelas sutis nos cantos, sem legenda nem emblema em marca-d'água; o formato redondo foi testado e descartado (corta as pontas). A seção "No dia da festa" repete a moldura com a segunda foto da equipe e o emblema atrás.

Bordões da empresa (dados pela cliente): "Transformando sonhos em eventos inesquecíveis!" no rótulo do topo, "Você sonha, nós realizamos" no contato, "Do planejamento ao último brinde" nos passos, a frase de serviços em "O que fazemos" e "Sonhos em Festa entregando mais um sonho" sob os depoimentos. Não trocar por texto inventado. A seção Sandra Cássia usa a foto em pé `sandra`.

Os números não têm caixa: linha fina com traço sobre cada um (escolha do usuário).

Cartões com foto usam `.cartao`: sem cor até o hover ou foco só em aparelho com mouse (sempre colorida no celular e tablet), zoom, seta que gira quando há link e `TituloRolante`. Modelo escolhido pelo usuário; não colocar botão dentro deles.

Foto nova: guardar o original em `public/assets/`, gerar as versões WebP em `public/assets/web/` (`nome-largura.webp`, sem ampliar) e registrar em `src/imagens.ts`.

Fontes hospedadas no próprio site (importadas em `src/main.tsx`); não voltar ao Google Fonts. Depoimentos em `--sans`, sem itálico.

Antes de criar ou alterar algo visual, carregar a skill `design-10-detalhes`, se disponível. Este arquivo e os tokens vencem a skill.

## Definição de pronto

1. `npm run lint -- --deny-warnings`, `npm test` e `npm run build` sem erro.
2. Conferir o build (`npm run preview`) em 390, 768 e 1440 px, sem rolagem lateral.
3. Navegação por teclado e `prefers-reduced-motion` em toda animação nova.
4. Relatar o que não foi verificado como não verificado.

## Git

- `main` é produção. Trabalhar em branch e abrir PR.
- Conventional Commits em português, atômicos. Commitar e publicar só quando pedido.
- Sem `Co-Authored-By`, "Generated with" ou outro marcador de ferramenta em commit e PR.
- Nunca versionar `.env`, `*.bak` ou `CLAUDE.local.md`.

## Pendências conhecidas

- `sandra-recorte` e `sandra-retrato` não são mais usados; ficam para reverter.
- Cartão de Bodas só com foto de decoração. Os cartões de serviço são só os que têm álbum (Formaturas saiu; `servico-formatura` fica sem uso até haver fotos).
- `public/assets/logo.png` não é usado pela página.
