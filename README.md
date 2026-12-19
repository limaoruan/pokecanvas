# PokéCanvas

Ferramentas para preparar as artes dos bottons de **37 mm (3,7 cm)** da PokéBottons: montar a folha A4 de impressão e gerar o PDF, ajustar uma imagem para entrar no botton e criar o post de Instagram com a arte sobre uma foto real.

Tudo roda **no navegador do próprio aparelho**: as imagens não são enviadas para nenhum servidor. É um único `index.html` (HTML, CSS e JavaScript puros), instalável como app (PWA) e com funcionamento offline.

**Versão do site:** 1.1 · **Licença:** [CC BY-SA 4.0](LICENSE.md) · **Autor:** [Ruan Oliveira Lima](https://www.instagram.com/limaoruan)

## Sumário

- [Abas do site](#abas-do-site)
- [Medidas](#medidas)
- [Instalação](#instalação)
- [Instalar como app e usar offline](#instalar-como-app-e-usar-offline)
- [Salvamento automático](#salvamento-automático)
- [Arquivos do projeto](#arquivos-do-projeto)
- [Atualizando o site (versão do cache)](#atualizando-o-site-versão-do-cache)
- [SEO e compartilhamento](#seo-e-compartilhamento)
- [Para desenvolvedores](#para-desenvolvedores)
- [Licença](#licença)

## Abas do site

### 1. Gerar PDF

Monta a folha A4 de impressão das artes e gera o PDF.

- Mostra **um botton por vez**, com o contador "Botton N de M".
- Grade de **4 colunas × 5 linhas**, até **20 bottons por folha**. O botão **+** cria uma nova folha e o **−** remove a folha ativa (a última não pode ser removida). O PDF sai com todas as folhas, uma por página A4.
- Abaixo da prévia, o card tem 4 subabas (a escolhida é lembrada ao trocar de botton): **Arte** (setas ‹ › para passar os bottons e os 4 botões em grade 2×2), **Zoom** (slider, campo e setas de 0,01), **Mover** (as setas de posição) e **Etc** (texto do anel, guia vermelha e cor do anel).
- Botões da subaba Arte: **Escolher arte** (ou arraste a imagem sobre a prévia), **Copiar**, **Novo botton** e **Remover**. No computador, as teclas ← e → também navegam.
- **Zoom** de 0,25 a 4,00 (slider em escala logarítmica, roda do mouse e campo digitável, 2 casas decimais, com vírgula; as setas ◀ ▶ ao lado do campo tiram ou põem 0,01 e, segurando, repetem). Em 1,00 a arte cobre exatamente o círculo de 38 mm; abaixo disso, as áreas descobertas ficam brancas.
- **Posição** por 4 setas: 0,1 mm por toque, segurando repete.
- **Guia vermelha (37 mm)**: caixa para ligar/desligar a guia na prévia (vem ligada; vale para todos os bottons e não afeta o PDF).
- **Cor do anel**: seletor de cor e campo hexadecimal (`#RGB` ou `#RRGGBB`); vem preto (`#000000`). É por botton (o **Copiar** leva a cor junto) e vale também no PDF.
- **Texto do anel**: caixa para ligar/desligar e editar o texto (até 51 caracteres; o padrão é `POKEBOTTONS`). O texto sai sempre invertido (de cabeça para baixo), como no PDF original.
- A numeração segue a ordem de criação: o botton novo ou copiado entra como o primeiro da lista no site. No **PDF a ordem é crescente**: o botton 1 fica no canto superior esquerdo.
- Arquivo gerado: `PokéCanvas_AAAAMMDD_HHMMSS.pdf`.

### 2. Ajustar IMG

Ajusta **uma** imagem e baixa em PNG, pronta para entrar na aba Gerar PDF.

Subabas abaixo da prévia: **Arte** (Adicionar imagem e Limpar), **Zoom**, **Mover** (setas de posição) e **Etc** (guia vermelha, cor do anel e cor do fundo).

- Mesmo visual da primeira aba (anel, texto invertido e guia vermelha de 37 mm, só na prévia). A guia pode ser ligada ou desligada na caixa **Guia vermelha (37 mm)** (vem ligada). A **Cor do anel** (seletor e hexadecimal, padrão preto) só muda a prévia, porque o PNG baixado não leva o anel.
- Zoom de 0,25 a 4,00 (com as setas ◀ ▶ de 0,01 ao lado do campo) e 4 setas de posição (0,1 mm por toque; no computador, as setas do teclado também movem).
- **Cor do fundo**: seletor de cor e campo hexadecimal (`#RGB` ou `#RRGGBB`). Aparece onde a arte não cobre o círculo. O botão **conta-gotas**, ao lado do seletor, liga o modo de pegar cor: um toque na imagem (dentro do círculo) copia a cor daquele pixel para o fundo e desliga o modo. A **Cor do anel** tem o mesmo conta-gotas (também na aba Gerar PDF, por botton).
- **Limpar** (ao lado de *Adicionar imagem*): tira só a imagem e volta zoom e posição ao padrão; a cor do fundo é mantida.
- **Limpar** (ao lado da cor do fundo): volta o fundo para branco (`#FFFFFF`), sem mexer na imagem.
- **Baixar imagem**: PNG quadrado de 38 × 38 mm, em **1920 × 1920 px**, só com a área da arte e a cor do fundo (sem anel, sem texto e sem guia). Nome: `PokéCanvas_IMG_AAAAMMDD_HHMMSS.png`.

### 3. Postar BTN

Cria o post de Instagram com a arte sobre uma **foto real** do botton na mão (antigo PokéPost).

Subabas abaixo da prévia: **Arte** (Adicionar imagem e Limpar), **Zoom**, **Mover** (setas de posição) e **Etc** (Trocar logo e Limpar logo).

- Saída em PNG **1920 × 2400 px** (proporção 4:5), nome `pokebottons-post.png`.
- A arte entra exatamente na face do botton, sem girar, com a luz, as sombras e os reflexos da foto.
- Zoom de 0,25 a 4,00 (com as setas ◀ ▶ de 0,01 ao lado do campo) e 4 setas de posição (0,1 mm por toque).
- Logo no topo da foto: a padrão (versão para fundo escuro, "Poké" em branco) ou outra enviada em **Trocar logo**; **Limpar** volta para a logo padrão.

## Medidas

Todas confirmadas pelo autor.

| Item | Medida |
|---|---|
| Círculo externo (linha de corte) | Ø 49 mm, linha vetorial de ~0,25 mm |
| Anel preto, lado de fora | Ø 43 mm |
| Anel preto, lado de dentro (área da imagem) | Ø 38 mm (anel com 2,5 mm) |
| Margem branca entre a linha de corte e o anel | 3 mm de cada lado |
| Guia de corte (só no site, nunca no PDF) | Ø 37 mm |
| Folha | A4, 210 × 297 mm |
| Grade | 4 × 5 = 20 bottons, 1 mm entre os círculos (passo de 50 mm) |
| Posição da grade | encostada no canto superior esquerdo, a 5 mm da lateral e a 5 mm do topo |
| Texto `POKEBOTTONS` | Baloo 2 negrito, branco, ~1,8 mm de altura, curvo no topo (70° no total) e invertido |

O PDF antigo usado como referência tinha a área da imagem com 38,2 mm e o círculo externo com 48,96 mm; as medidas acima (49/43/38) são as corretas.

## Instalação

O PokéCanvas não precisa de servidor, banco de dados nem chave de API. Basta **hospedar a pasta inteira** (ou abri-la por um servidor local).

> **Importante:** o site precisa ser servido por **HTTP/HTTPS** (GitHub Pages, servidor local etc.). Aberto direto do arquivo (`file://`) ou como "artefato" dentro do Claude, o navegador bloqueia o canvas e **os downloads de PDF e PNG não funcionam**. Também é preciso manter todos os arquivos na **mesma pasta** do `index.html`.

### Publicar no GitHub Pages

1. Crie uma conta no [GitHub](https://github.com), se ainda não tiver.
2. Crie um repositório **público** (por exemplo, `pokecanvas`).
3. Envie para o repositório **todos os arquivos** da pasta do projeto (veja a lista em [Arquivos do projeto](#arquivos-do-projeto)): `index.html`, `sw.js`, `site.webmanifest`, os ícones e todas as imagens `.png`/`.jpg`. No site do GitHub: **Add file → Upload files**.
4. Vá em **Settings → Pages**. Em **Build and deployment**, escolha **Deploy from a branch**, selecione a branch `main` e a pasta `/ (root)` e salve.
5. Aguarde alguns minutos. O endereço será `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.
6. Se o endereço do seu repositório for diferente de `https://limaoruan.github.io/pokecanvas/`, ajuste no `site.webmanifest` os campos `id`, `start_url` e `scope`, e no `index.html` as tags `canonical` e de compartilhamento (`og:url`, `og:image`).
7. Abra o endereço **com internet** pelo menos uma vez, para o site guardar os arquivos no aparelho (isso habilita o modo offline).

### Testar no computador

Com o Python instalado, abra um terminal **dentro da pasta do projeto** e rode:

```bash
python3 -m http.server 8000
```

Depois acesse `http://127.0.0.1:8000/` no navegador. (Outra opção é a extensão *Live Server* do VS Code.)

### Conferir se está funcionando

1. A logo do topo, as 3 abas e o rodapé aparecem normalmente.
2. Na aba **Postar BTN**, a foto da mão aparece e a prévia carrega.
3. Gere um PDF de teste e confira as medidas (49/43/38 mm), a posição da grade, a ordem crescente e o texto invertido.
4. Se o PDF ou o PNG não baixar, veja se o site está em HTTP/HTTPS e se todos os arquivos estão na mesma pasta.

## Instalar como app e usar offline

O site é um **PWA**: pode ser instalado e funciona sem internet depois da primeira visita (o `sw.js` guarda os arquivos do site, a biblioteca jsPDF e a fonte Baloo 2).

- **Android (Chrome):** menu ⋮ → **Instalar app** (ou **Adicionar à tela inicial**).
- **iPhone (Safari):** botão de compartilhar → **Adicionar à Tela de Início**.
- **Computador (Chrome/Edge):** ícone de instalar na barra de endereço.

Para ver uma atualização no app instalado, feche-o e abra de novo. A página sempre tenta a internet primeiro; sem conexão, usa o que está guardado.

## Salvamento automático

As artes e os ajustes ficam salvos **neste aparelho**, no navegador (IndexedDB). Ao fechar e abrir o site ou o app instalado, tudo volta como estava. Nada é enviado para a internet.

- **O que é salvo:**
  - Gerar PDF: todas as folhas e bottons (arte, zoom, posição, texto e cor do anel) e a folha e o botton que estavam abertos.
  - Ajustar IMG: a imagem, zoom, posição, cor do fundo e cor do anel.
  - Postar BTN: a arte, zoom, posição e a logo personalizada.
- **Quando salva:** sozinho, cerca de 1 segundo depois de qualquer mudança, e também ao sair da página ou trocar de app. Não há botão de salvar.
- **Apagar:** o link **Apagar dados salvos**, no rodapé, apaga tudo deste aparelho (pede confirmação).
- **Limites:** cada navegador/aparelho guarda o seu; o espaço é o do navegador (artes muito pesadas e muitas folhas ocupam espaço). Se não der para salvar (sem espaço ou navegação privada), o rodapé avisa. Limpar os dados do site nas configurações do navegador também apaga as artes salvas.
- O site pede ao navegador para não apagar esses dados sozinho (`navigator.storage.persist()`).

## Arquivos do projeto

Todos ficam na mesma pasta.

| Arquivo | Função |
|---|---|
| `index.html` | O site inteiro (HTML, CSS e JS) |
| `sw.js` | Service worker: cache e modo offline |
| `site.webmanifest` | Manifesto do PWA (nome, ícones, cores) |
| `pokecanvas-logo.png` | Logo do topo do site |
| `pokecanvas-og-image.png` | Imagem de compartilhamento (1200 × 630 px) usada na prévia em WhatsApp, redes sociais e buscas |
| `sitemap.xml` | Mapa do site para os buscadores |
| `pokecanvas-favicon.png` | Favicon (usa a logo grande, que ocupa a imagem toda) |
| `pokecanvas-icon-192.png`, `pokecanvas-icon-512.png` | Ícone do app instalado (PWA) e `apple-touch-icon`. Usam a logo **menor**, com margem em volta e fundo branco opaco, para não ser cortada pela máscara arredondada do Android nem ficar com fundo preto no iPhone |
| `pokebottons-logo.png` | Logo original da PokéBottons |
| `pokebottons-logo-escuro.png` | Logo para fundo escuro (1920 × 384 px), padrão da aba Postar BTN |
| `pokebottons-foto.jpg` | Foto-base do botton na mão, recortada em 4:5 (1086 × 1357 px) |
| `pokebottons-foto-mascara.png` | Máscara (canal alfa) da silhueta do botton |
| `pokebottons-foto-sombra.jpg` | Mapa de luz, multiplicado sobre a arte |
| `pokebottons-foto-brilho.jpg` | Mapa de reflexos, aplicado em *screen* (85%) |
| `README.md`, `LICENSE.md` | Documentação e licença |

**Dependências externas** (carregadas da internet na primeira visita e depois guardadas no cache): [jsPDF 2.5.1](https://github.com/parallax/jsPDF) (cdnjs) e a fonte **Baloo 2** (Google Fonts).

## Atualizando o site (versão do cache)

A cada mudança em qualquer arquivo do site (`index.html`, imagens, manifest etc.) é preciso **aumentar a `VERSION`** no começo do `sw.js` **e atualizar a data e a hora** em `sitemap.xml` (veja abaixo). Sem isso, o celular pode continuar com os arquivos antigos. Mudanças só na documentação (`README.md`, `LICENSE.md`) não precisam.

O padrão é `[versão do site].[mudança]`:

| Versão | Significado |
|---|---|
| `1.0.0` | site na versão 1.0, sem nenhuma mudança |
| `1.0.1`, `1.0.2`, `1.0.3` … | a cada mudança dentro da versão 1.0 |
| `1.1.0` | mudou de versão: o último número volta a zero |
| `1.1.1`, `1.1.2`, `1.1.3` … | a cada mudança dentro da versão 1.1 |

Ao trabalhar neste projeto com o Claude, esse aumento é **automático**: a cada arquivo do site alterado, o Claude já aumenta a `VERSION` na mesma entrega, sem ser pedido, e informa qual é a nova versão.

### Data e hora da modificação (`sitemap.xml`)

A data de modificação do site fica no `<lastmod>` do `sitemap.xml`. Ela funciona **igual à versão do cache**: depois de **toda mudança** em arquivo do site, atualize o `<lastmod>` com a **data e a hora** em que a mudança foi feita, no formato:

```
AAAA-MM-DDTHH:MM:SS-03:00
```

Exemplo: `2026-12-18T23:35:00-03:00` (18/12/2026, 23h35, horário de Brasília, UTC−3; use o horário real de quando você publicar).

- **Quando atualizar:** sempre que a `VERSION` do `sw.js` subir, ou seja, a cada mudança em `index.html`, imagens, manifest, `sw.js` etc. Mudanças só na documentação (`README.md`, `LICENSE.md`) não precisam.
- **Por quê:** o Google usa essa data para saber que o site mudou e rever a página; uma data velha atrasa isso.
- **Não vai para o cache:** o `sitemap.xml` não está na lista do `sw.js`, então mexer só nele não exige subir a `VERSION`.
- Com o Claude, isso também é **automático**: a cada entrega com arquivo do site alterado, o Claude atualiza o `<lastmod>` com a data e a hora atuais e informa o valor novo, junto com a nova `VERSION`.

## SEO e compartilhamento

O `index.html` já traz o necessário para buscadores e prévias de links:

- título e descrição, `lang="pt-BR"`, `robots` e link canônico;
- **Open Graph** e **Twitter Card** (`summary_large_image`) com a imagem `pokecanvas-og-image.png` (1200 × 630 px) e texto alternativo;
- dados estruturados **JSON-LD** (`WebApplication`) com nome, autor, categoria, idioma e licença;
- `<noscript>` com a descrição das três ferramentas, para quem não executa JavaScript;
- `sitemap.xml` e `site.webmanifest` com `id` e `categories`.

Para acelerar a indexação, cadastre o site no [Google Search Console](https://search.google.com/search-console) e envie o endereço `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/sitemap.xml`. O `robots.txt` não funciona em sites de projeto do GitHub Pages (ele precisa estar na raiz de `SEU-USUARIO.github.io`), por isso não faz parte do projeto. Se o endereço do site mudar, atualize `canonical`, `og:url`, `og:image`, `twitter:image` e o JSON-LD no `index.html`, o `sitemap.xml` e o `site.webmanifest`.

<details>
<summary><strong>Para desenvolvedores</strong></summary>

### Para continuar em outro chat

Anexe o zip do projeto (ou o `index.html` e o `sw.js`) e este `README.md`.

### Estrutura do código (`index.html`)

- `S`: medidas (`outer` 49, `ringOut` 43, `ringIn` 38, `guide` 37, `pitch` 50, grade 4 × 5, `max` 20, texto padrão do anel).
- `draw(canvas, card, ppm, preview)`: desenha o anel, a arte (recorte circular), o texto curvo e, **só em preview**, a guia de 37 mm. O PDF chama `draw(..., false)`. Aceita `c.bg` (cor de fundo opcional).
- `clamp(card)`: mantém a arte válida; `build()`: renderiza o card atual (`cur`), botões, zoom e eventos; `okPrefix()` e `okZoomPrefix()`: bloqueiam valores fora do intervalo na digitação do zoom.
- Exportação do PDF: `[...cards].reverse()` → posição x/y na grade → `addImage` + círculo de 49 mm em vetor (linha de 0,25 mm). Os bottons são processados em sequência, com progresso e cedendo o controle ao navegador entre os itens.
- Estado: `cards[]` (`img`, `blob`, `bid`, `zoom`, `ox`, `oy`, texto do anel, `ring`), `cur`, folhas.
- **Salvamento:** banco `pokecanvas` (IndexedDB) com `meta/state` (JSON leve: números e ids) e `blobs/<id>` (arquivo original de cada arte, gravado uma vez). Cada imagem carregada guarda `blob` e `bid` (`newBid()`). `persistTick()` roda a cada 1 s (e em `visibilitychange`/`pagehide`), compara o JSON com o último salvo e grava só o que mudou; apaga blobs que ninguém usa mais. `restoreState()` lê tudo ao abrir; `pReady` só liga depois da leitura, para nunca sobrescrever o que está salvo.
- **Aba Ajustar IMG:** objeto `adj`, `clampAdj`, `moveAdj`, `setZ`, `loadA`; `setTab()` troca as abas.
- **Aba Postar BTN:** `composePost()` e `POST_PHOTO` (elipse da silhueta na foto: centro (549,53; 757,78), eixos 662,49 × 672,33 px, inclinação 143,82°). Ordem de composição: foto → camada (fundo branco, arte, *multiply* com a sombra, *screen* com o brilho, `destination-in` com a máscara) → logo no topo (centro em 12,5% da altura, 960 × 192 px em 1920 de largura). A arte é deformada só pela perspectiva (~2,7%) e não gira.
- **Exportação e download:** PNG com `canvas.toBlob()`; overlay única de progresso; a fonte Baloo 2 é carregada uma vez e reutilizada. `downloadBlob()` mantém a mensagem "Salvando arquivo…" por um tempo proporcional ao tamanho do arquivo (a aba Postar BTN usa no mínimo `POST_SAVE_HOLD`, hoje 7 s).
- **Layout:** pensado para celular (card até 420 px); abas, barra e cards com altura e margem iguais nas três abas.

### Se a foto-base for trocada

Refazer o recorte 4:5, a máscara, o mapa de sombra, o mapa de brilho e os valores de `POST_PHOTO`.

### Decisões já tomadas e coisas descartadas

- O texto `POKÉBOTTONS` (com acento) foi testado e **descartado**; o texto padrão é `POKEBOTTONS`, sem acento.
- Grade centralizada **descartada**: vale a posição do PDF original (canto superior esquerdo, 5 mm da esquerda e 5 mm do topo).
- Texto do anel sempre invertido (a opção de alternar foi removida).
- Arrastar a arte com o dedo/mouse foi removido (descentralizava); a posição é ajustada pelas 4 setas. O zoom por pinça foi substituído pelo slider.
- Setas nas laterais do canvas foram removidas; ficaram dentro da grade de botões do card. "Novo botton" saiu da barra do topo e foi para dentro do card.
- O efeito artificial de dobra do PokéPost foi substituído pela foto real do botton.
- A arte cobre o botton **inteiro**, incluindo a borda branca (a lateral visível, que no botton real é coberta pelo papel dobrado).
- O PNG da aba Ajustar IMG sai só com a área da arte (sem anel e texto), para entrar na aba Gerar PDF sem duplicar o anel. Se preferir com anel e texto, é uma mudança simples em `#a-dl`.
- As exportações usam PNG sem perdas (1920 px). Trocar o post para JPEG deixaria o arquivo bem menor (~0,8 MB contra ~6 MB) e a geração mais rápida; ainda não foi decidido.

### O que já foi testado

Em Chromium headless (sem internet): troca de abas, carregar imagem, campo de zoom (valores fora do intervalo bloqueados), seletor e hex de cor, setas, baixar PNG, **Limpar** (imagem e fundo), exportação do post 1920 × 2400 com a arte em pé, alturas do cabeçalho/abas/cards, e abertura offline pelo service worker.

**Ainda não verificado:** gerar um PDF de teste e conferir medidas (49/43/38 mm), grade na posição do PDF original, ordem crescente, texto invertido e ausência da guia de 37 mm (o jsPDF não carrega sem internet no ambiente de teste); e o layout em mais aparelhos reais.

</details>

## Licença

Este projeto é licenciado sob a **Creative Commons Atribuição-CompartilhaIgual 4.0 Internacional (CC BY-SA 4.0)**. Veja o arquivo [LICENSE.md](LICENSE.md).

© 2026 [Ruan Oliveira Lima](https://www.instagram.com/limaoruan) · [Repositório](https://github.com/limaoruan/pokecanvas)
