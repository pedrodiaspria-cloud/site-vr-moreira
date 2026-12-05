# Site VR Moreira

Site da perfumaria **VR Moreira** (*Beleza em cada detalhe*). É uma página única com
catálogo de perfumes. Todo pedido vai para o **WhatsApp** da loja: não há pagamento no site.

> **Status: protótipo.** Os preços e as descrições são **ilustrativos**. Antes de divulgar:
> trocar pelos dados reais, deixar `prototipo: false` e tirar o `noindex` do `index.html`.

## Como mexer

| Quero mudar... | Onde |
|---|---|
| WhatsApp, Instagram, aviso de protótipo | `assets/js/dados.js`, bloco `loja` |
| Produtos, preços, promoções | `assets/js/dados.js`, lista `produtos` |
| Textos da página | `index.html` |
| Cores e fontes | `assets/css/estilo.css`, bloco `:root` |
| Foto de um produto | pôr o arquivo em `assets/img/produtos/` e o caminho em `foto` |

Produto sem `foto` aparece com um frasco desenhado (marcado como "imagem ilustrativa").
Produto com `precoDe` maior que `preco` ganha o selo de desconto e aparece em "Promoções".

## Ver no computador

É HTML puro, sem build. Basta abrir o `index.html` no navegador, ou servir a pasta:

```bash
python3 -m http.server 8080   # depois abrir http://localhost:8080
```

## Publicação

GitHub Pages, a partir da branch `main` (pasta raiz). Cada merge na `main` publica sozinho
em 1 ou 2 minutos.

## De onde veio a identidade visual

- **Logo:** extraída em vetor (SVG) do PDF oficial `Logotipo VR MOREIRA.pdf`. As cores
  dourado e marrom foram aplicadas por cima. A fonte do monograma (TAN-PEARL) já vem
  convertida em contorno, então não depende de fonte instalada.
- **Cores:** caramelo `#c8996b` e creme `#f3e6cc` da logo; preto e dourado das artes da
  Black Friday; marrom `#6b3f1f` das artes claras (Sabah Al Ward).
- **Fontes (Google Fonts):** Montserrat (a da logo), Cormorant Garamond (títulos com
  serifa) e Great Vibes (letra cursiva, como o "Sugar" e o "Não perca!").
- **Fotos:** os dois Sabah Al Ward foram recortados das artes da própria loja.
