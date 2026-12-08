---
name: Danielle Camargos — Personal Trainer
description: Site de consultoria e treino personalizado; escuro, forte e premium, com um único roxo de marca.
colors:
  roxo-marca: "#AA25F2"
  lilas: "#C4A5FF"
  roxo-profundo: "#2A0B45"
  preto: "#141414"
  cinza-claro: "#EAEAEA"
  branco: "#FFFFFF"
typography:
  display:
    fontFamily: "Poppins, system-ui, sans-serif"
    fontSize: "64px"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.01em"
  display-destaque:
    fontFamily: "Poppins, system-ui, sans-serif"
    fontSize: "64px"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Poppins, system-ui, sans-serif"
    fontSize: "40px"
    fontWeight: 600
    lineHeight: 1.1
  eyebrow:
    fontFamily: "Poppins, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.5em"
  body-lg:
    fontFamily: "Poppins, system-ui, sans-serif"
    fontSize: "20px"
    fontWeight: 400
    lineHeight: 1.45
  body:
    fontFamily: "Poppins, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.4
  button:
    fontFamily: "Poppins, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 500
    lineHeight: 1
  nav:
    fontFamily: "Poppins, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1
  tagline:
    fontFamily: "Poppins, system-ui, sans-serif"
    fontSize: "24px"
    fontWeight: 500
    lineHeight: 1.2
rounded:
  pill: "999px"
  circle: "50%"
spacing:
  xs: "8px"
  sm: "16px"
  md: "24px"
  lg: "40px"
  xl: "64px"
  page-x: "80px"
  page-x-mobile: "24px"
components:
  button-primary:
    backgroundColor: "{colors.roxo-marca}"
    textColor: "{colors.branco}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "12px 12px 12px 40px"
    height: "72px"
  button-primary-icon:
    backgroundColor: "{colors.roxo-profundo}"
    textColor: "{colors.branco}"
    rounded: "{rounded.circle}"
    size: "48px"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.branco}"
    typography: "{typography.nav}"
    rounded: "{rounded.pill}"
    padding: "0 28px"
    height: "44px"
  nav-link:
    textColor: "{colors.branco}"
    typography: "{typography.nav}"
  eyebrow-label:
    textColor: "{colors.roxo-marca}"
    typography: "{typography.eyebrow}"
---

# Design System: Danielle Camargos — Personal Trainer

> Guia de referência visual escrito a partir da montagem aprovada da primeira tela
> (`D:\Danielle Camargos\Fotos Para o Site` — mock "Sua evolução com estratégia, saúde e performance").
> Tamanhos e cores marcados como **(proposta)** ainda aguardam confirmação.

## Overview

**Creative North Star: "Força em Preto e Roxo"**

O site é uma academia à noite: fundo quase preto, foto em preto e branco, e um único roxo vibrante que acende onde importa — a roupa da Danielle, o monograma "DC", a palavra-chave do título e o botão de ação. A sensação é de força, disciplina e acabamento premium, sem cara de academia de bairro nem de app genérico de fitness.

A composição é editorial e assimétrica: texto à esquerda, a Danielle grande à direita, com o símbolo "DC" gigante atravessando o fundo atrás dela. O roxo é escasso de propósito; tudo o que não é ação ou marca fica em branco, cinza ou preto. Detalhes finos (curvas roxas, barras inclinadas, ícones de traço) dão movimento sem poluir.

**Key Characteristics:**
- Fundo escuro em toda a página; contraste alto.
- Fotos em preto e branco com o roxo preservado (cor seletiva). **Exceção aprovada (2026-12-08):** a foto do hero da home é `Retrato fitness com neon roxo.png`, colorida, com luz neon roxa — usada como está.
- Monograma "DC" como elemento gráfico gigante, não só como logo.
- Títulos em Poppins itálico, com uma palavra-chave em degradê roxo.
- Botões em pílula; o principal tem círculo escuro com seta e brilho roxo.

## Colors

Uma paleta de dois roxos sobre neutros escuros: o roxo da marca faz o papel de "luz", o resto é sombra.

### Primary
- **Roxo da Marca** (`roxo-marca`): o mesmo roxo do logo. Fundo do botão principal, contorno do botão "Contato", monograma "DC" gigante, curvas decorativas, barras inclinadas, sinais de "+", ícones de benefícios, chamada "TREINAMENTO PERSONALIZADO" e "PERSONAL TRAINER" do logo. Sobre o preto, só em texto grande (≥ 24px) ou em formas — contraste 3,7:1.

### Secondary
- **Lilás** (`lilas`): versão clara do roxo para textos pequenos e ícones finos sobre fundo escuro, quando o roxo da marca não tem contraste suficiente (8,9:1 sobre o preto). Também é a ponta clara do degradê da palavra de destaque.
- **Roxo Profundo** (`roxo-profundo`) **(proposta, extraído do mock)**: o círculo escuro com a seta dentro do botão principal. Uso restrito a esse papel.

### Neutral
- **Preto** (`preto`): fundo de toda a página e das seções. Nunca preto puro (#000).
- **Branco** (`branco`): títulos, texto principal, links do menu e texto dos botões.
- **Cinza Claro** (`cinza-claro`): texto descritivo longo, legendas e linhas divisórias (com transparência, ~20%). Fundo de eventuais seções claras.

### Named Rules
**A Regra da Luz Única.** O roxo é a única cor da página além dos neutros. Nenhuma outra cor de destaque entra — nem verde de "sucesso", nem vermelho decorativo.

**A Regra do Texto Pequeno.** Texto abaixo de 24px nunca usa o roxo da marca sobre o preto; usa o lilás. A exceção é a chamada em maiúsculas espaçadas, de 14px e peso 600, que segue o mock em roxo da marca e deve ser conferida na tela real.

## Typography

**Display Font:** Poppins (com system-ui, sans-serif)
**Body Font:** Poppins (com system-ui, sans-serif)

**Character:** Uma família só, geométrica e esportiva. A hierarquia vem do peso e do itálico, não de troca de fonte. Hospedar os arquivos da fonte no próprio site (pesos 400, 500, 600, 600 itálico, 800 itálico).

### Hierarchy

| Papel | Peso / estilo | Computador | Celular **(proposta)** | Uso |
|---|---|---|---|---|
| **Display** | 600 itálico | 64px, entrelinha 1,0 | 40px | Título principal da primeira tela ("Sua evolução com estratégia, saúde e"). |
| **Display destaque** | 800 itálico, degradê roxo → lilás | 64px | 40px | A palavra-chave do título ("performance."), sempre a última, com ponto final. |
| **Headline (proposta)** | 600 itálico | 40px, entrelinha 1,1 | 28px | Títulos das seções (Sobre, Planos, Resultados). |
| **Eyebrow** | 600, maiúsculas, espaçamento 0,5em | 14px | 12px | Chamada acima do título ("TREINAMENTO PERSONALIZADO"), em roxo. |
| **Body large** | 400 | 20px, entrelinha 1,45 | 17px | Texto descritivo da primeira tela e aberturas de seção. Máximo ~40 caracteres por linha na primeira tela, ~65 no restante. |
| **Body** | 400 | 16px, entrelinha 1,4 | 16px | Legendas dos benefícios e textos gerais. |
| **Button** | 500 | 18px | 16px | Texto do botão principal. |
| **Nav** | 400 | 15px | 15px | Links do menu e botão "Contato". |
| **Tagline (proposta)** | 500 | 24px | 18px | Faixa "+ Força / + Disposição / + Resultados". |

### Named Rules
**A Regra da Palavra que Acende.** Todo título grande pode ter no máximo uma palavra (ou expressão curta) em destaque com degradê roxo, sempre no fim da frase. Nunca duas no mesmo título.

**A Regra do Itálico.** Títulos (display e headline) são sempre itálicos; texto corrido, menu e botões nunca são.

## Layout

- **Margem lateral:** 80px no computador, 24px no celular **(proposta)**. Logo e textos alinham na mesma margem esquerda.
- **Primeira tela (hero):** duas colunas assimétricas. Texto ocupa ~45% à esquerda; a foto ocupa a direita e desce até a base da tela, podendo ultrapassar a área do texto. No celular, a foto vai para cima ou para trás do texto, escurecida, e o texto vem em coluna única **(proposta)**.
- **Ordem do bloco de texto do hero:** chamada (eyebrow) → título → curva roxa → texto descritivo → botão principal → linha de três benefícios. Espaços de ~24–40px entre os itens; ~64px antes da linha de benefícios.
- **Menu:** logo à esquerda; links e botão "Contato" à direita, na mesma linha, a ~40px do topo. No celular, o menu vira um botão de abrir **(proposta)**.
- **Benefícios:** três itens lado a lado, cada um com ícone em cima e legenda centralizada em até duas linhas, separados por linhas verticais finas.
- **Faixa final do hero:** "+ Força / + Disposição / + Resultados" alinhada à margem esquerda, perto da base da tela, com barras inclinadas como separador.
- **Escala de espaços:** 8 · 16 · 24 · 40 · 64 · 80px.

## Elevation & Depth

O site é plano; a profundidade vem da **foto e da luz**, não de sombras em caixas. Três camadas fixas na primeira tela: fundo escuro (academia desfocada, escurecida para a esquerda) → monograma "DC" roxo gigante → Danielle recortada na frente. A única sombra do sistema é o brilho roxo do botão principal.

### Shadow Vocabulary
- **Brilho roxo** (`box-shadow: 0 0 32px rgba(170, 37, 242, 0.45)`): só no botão principal, em repouso; aumenta levemente no hover.

### Named Rules
**A Regra do Brilho Único.** Só o botão de ação principal brilha. Cartões, imagens e textos não ganham sombra nem glow.

## Shapes

- **Pílulas:** todos os botões são totalmente arredondados (`rounded.pill`).
- **Círculos:** o ícone de seta do botão principal é um círculo perfeito.
- **Curvas finas:** linhas roxas curvas, finas (~2–3px), com as pontas sumindo em degradê. Uma abaixo do título; uma em arco no canto inferior esquerdo da primeira tela.
- **Diagonais:** barras inclinadas (~60°) em roxo como separadores na faixa "+ Força".
- **Monograma "DC":** forma gráfica principal da marca, usada grande, cortada pela borda da tela e atrás da foto. Sempre o desenho original do logo, nunca redesenhado.
- **Sem cantos retos aparentes em botões e sem bordas grossas.**

## Components

### Buttons
- **Primário ("Agende sua Avaliação"):** pílula roxa com texto branco à esquerda e, à direita, um círculo roxo profundo com seta branca. Brilho roxo ao redor. Altura ~72px.
- **Hover / Focus (proposta):** brilho aumenta e a seta desliza ~4px para a direita; foco do teclado com contorno lilás de 2px afastado do botão.
- **Contorno ("Contato"):** pílula transparente com contorno roxo da marca de ~1,5px, texto branco e seta roxa. Altura ~44px. No hover, o fundo se enche de roxo **(proposta)**.

### Navigation
- Links brancos, Poppins 400 15px, sem sublinhado. Estado ativo/hover com sublinhado fino roxo ou texto em lilás **(proposta)**.

### Logo
- **Menu:** versão horizontal com o símbolo "DC" e o nome em branco e "PERSONAL TRAINER" em roxo, como no mock. Essa combinação ainda não existe nos arquivos e precisa ser derivada de `horizontal 5.svg` / `horizontal 4.svg`.
- **Ícone da aba:** `favicon 1.svg` (DC roxo).
- **Arquivos-fonte:** `D:\Danielle Camargos\Logo` (SVG, texto já em curvas). As cópias para o site usam o roxo `roxo-marca` e não têm retângulo de fundo.

### Benefícios com ícone
- Ícone de traço fino em roxo (~40px), sem preenchimento: halter, linha de batimento, flor de lótus. Legenda branca em Body, centralizada. Separadores verticais em cinza claro a ~20%.

### Foto principal (assinatura)
- Hero da home: `Retrato fitness com neon roxo.png`, **colorida** (decisão do dono), com a academia escura, luz neon roxa e o monograma "DC" roxo já na foto. Demais fotos: preto e branco com alto contraste, **apenas a roupa permanece roxa**.

## Do's and Don'ts

### Do:
- **Do** usar o fundo preto (`preto`) em toda a página e o roxo como única cor de destaque.
- **Do** tratar as fotos em preto e branco, mantendo só os elementos roxos coloridos (exceção: a foto colorida do hero da home).
- **Do** usar o monograma "DC" como elemento gráfico grande atrás de fotos importantes.
- **Do** escrever títulos em Poppins itálico, com no máximo uma palavra em degradê roxo → lilás.
- **Do** usar lilás para textos pequenos em roxo sobre o fundo escuro.

### Don't:
- **Don't** usar outras cores de destaque além do roxo da marca e do lilás.
- **Don't** usar o roxo antigo da paleta (#7026D9); o roxo do site é o do logo.
- **Don't** usar outras fotos coloridas sem o tratamento preto e branco + roxo (a única colorida aprovada é a do hero da home).
- **Don't** usar outra fonte além da Poppins.
- **Don't** aplicar sombra ou brilho em nada além do botão principal.
- **Don't** usar o logo com o retângulo preto embutido dos arquivos `horizontal 5` / `vertical 1`.
