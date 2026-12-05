# site-vr-moreira — contexto para o Claude

Site da perfumaria **VR Moreira** (*Beleza em cada detalhe*), da tia do Pedro. Projeto
**pessoal** do Pedro (conta `pedrodiaspria-cloud`), **fora da LiteTI**: não usar board do
LGPD, WorkItem, liteti-rag nem cluster. Responder em português do Brasil.

- **No ar:** https://pedrodiaspria-cloud.github.io/site-vr-moreira/ (GitHub Pages, branch
  `main`, pasta raiz). Merge na `main` publica sozinho em 1 ou 2 minutos.
- **Objetivo:** levar o comprador para o **WhatsApp**. Não há pagamento nem backend.

## ▶ Onde paramos

- **04/12/2026:** protótipo publicado (PR #1). O Pedro confirmou o WhatsApp **(62) 98120-7040**.
  O post "Entrou na BLACK" mostra 7048, mas está **errado**.
- **Ainda é protótipo:** faixa no topo (`prototipo: true`) e `noindex` no `index.html`.
- **Pendências para virar site de verdade:**
  1. Preços reais. Hoje são inventados, menos os do Sabah Al Ward (R$ 355 → R$ 177,50),
     que vieram da arte da loja.
  2. Descrições das notas: foram escritas de cabeça pelo Claude. Conferir com a dona.
  3. Fotos reais. Só os dois Sabah Al Ward têm foto; os outros são frascos desenhados em SVG.
  4. Lista real de produtos (a atual é um exemplo com 12 itens).
  5. Desligar o protótipo: `prototipo: false` em `dados.js` e tirar o `<meta name="robots" content="noindex">`.
  6. Talvez: domínio próprio, imagem de prévia (`og:image`, em PNG) para quando o link for
     compartilhado no WhatsApp.

## Estrutura (HTML puro, sem build)

| Arquivo | O que tem |
|---|---|
| `index.html` | Página única: abertura, selos, destaque, catálogo, como comprar, contato, rodapé, sacola |
| `assets/js/dados.js` | **Tudo que muda com frequência:** contato, flag `prototipo`, categorias, produtos |
| `assets/js/site.js` | Monta os cards, os filtros, a busca e a sacola (`localStorage`); gera os links `wa.me` |
| `assets/css/estilo.css` | Visual. Cores e fontes no `:root` |
| `assets/img/` | Logo em SVG (dourada/marrom, completa/monograma) e `produtos/` |

- Produto sem `foto` usa `frasco: { forma, liquido, tampa }`, com as formas `quadrado`,
  `redondo`, `alto` e `gota`.
- `precoDe` maior que `preco` mostra o selo de desconto e põe o produto em "Promoções".
- Os textos entram no HTML escapados (`escapar()`). Manter assim.

## Identidade visual (não inventar outra)

- **Fontes:** Montserrat (a da logo), Cormorant Garamond (títulos), Great Vibes (cursiva).
- **Cores:** preto `#0e0b08` + dourado `#d6b16e` (artes da Black); creme `#f3e6cc` +
  caramelo `#c8996b` (logo oficial); marrom `#6b3f1f` (artes claras).
- **Origem:** a logo foi extraída em vetor do PDF `Logotipo VR MOREIRA.pdf` (Downloads do
  Pedro, no Windows) com PyMuPDF. Os glifos viraram contorno. As fotos dos frascos foram
  recortadas das artes do Instagram que o Pedro mandou.
- Instagram: `@vr.moreira`.

## Como conferir visualmente

- O Chromium do Playwright no WSL não roda: faltam bibliotecas e instalar pede `sudo`.
  Usar o **Edge do Windows em modo headless**, copiando o site para
  `C:\Users\pedro\AppData\Local\Temp\vrsite\`:
  ```bash
  "/mnt/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" --headless=new \
    --disable-gpu --hide-scrollbars --virtual-time-budget=6000 --window-size=1280,4200 \
    --screenshot='C:\Users\pedro\AppData\Local\Temp\vrshot\desk.png' \
    'file:///C:/Users/pedro/AppData/Local/Temp/vrsite/index.html'
  ```
- **Celular:** o Edge headless não aceita janela menor que ~500 px, e o print sai cortado
  sem ser defeito do site. Para simular 390 px, abrir uma página com
  `<iframe src="../vrsite/index.html" style="width:390px;height:6200px;border:0">`.
- Antes de PR, o Pedro olha no próprio celular (WhatsApp, sacola, filtros).

## Fluxo de git (treino do Pedro)

- Branch `tipo/descricao` → commit `tipo(escopo): descrição` em português → PR → merge.
  Nunca commitar direto na `main`.
- Commit **não cita IA** (sem `Co-Authored-By`). O PR pode ter a linha do Claude Code.
- Explicar cada comando git e mostrar o plano antes de mudar arquivos.
- Nunca commitar segredo. O repo é **público** (exigência do Pages grátis).
