# Oferta no Radar — Central de Ofertas

Página de ofertas do **Oferta no Radar**, feita para receber visitantes do Instagram e do TikTok.

- Next.js (App Router), TypeScript e Tailwind CSS
- Layout responsivo, priorizando celulares
- Identidade visual preta (`#151515`) e amarela (`#FACC15`)
- Conteúdo estático, sem cookies ou rastreadores
- Links de afiliado com `rel="sponsored noopener noreferrer"`

## Rodar localmente

Requisito: Node.js 20.9 ou superior.

```bash
cd site
npm install
npm run dev
```

Abra `http://localhost:3000`.

## Gerar a versão de produção

```bash
npm run build
npm start
```

## Adicionar uma nova oferta

Edite `src/data/products.ts` e inclua um novo objeto na lista `products`:

```ts
{
  id: "identificador-unico",
  name: "Nome do produto",
  priceInCents: 5690,
  image: {
    src: "/products/imagem-do-produto.webp",
    alt: "Descrição objetiva da imagem",
    width: 640,
    height: 640,
  },
  affiliateUrl: "https://seu-link-de-afiliado",
  store: "Nome da loja",
  badge: "Oferta selecionada",
}
```

Coloque a imagem em `public/products/`. O grid se ajusta automaticamente à quantidade de produtos.

**Importante:** não invente avaliações, características ou descontos. Use apenas informações fornecidas pelo anúncio ou pelo lojista.

## Configuração de URL pública

Copie `.env.example` para `.env.local` e informe a URL real antes de publicar:

```env
NEXT_PUBLIC_SITE_URL=https://seudominio.com
```

Sem essa variável, a URL usada em metadados, sitemap e robots será `http://localhost:3000`.

## Estrutura

```text
src/
├─ app/                 # layout, página, SEO, robots e sitemap
├─ components/          # header, hero, card, grid, aviso e footer
├─ data/products.ts     # catálogo de ofertas
├─ lib/site.ts          # configuração da marca
└─ types/product.ts     # tipagem do produto
public/
├─ brand/               # logo otimizada
├─ products/            # imagens dos produtos
└─ og-image.png         # imagem de compartilhamento
```

## Observações

- A logo e as fontes usadas aqui são cópias otimizadas dos arquivos do projeto principal; os originais não foram alterados.
- A imagem da caixa térmica foi obtida do anúncio oficial no Mercado Livre e é servida localmente.
- O projeto não publica nem faz deploy automaticamente.
