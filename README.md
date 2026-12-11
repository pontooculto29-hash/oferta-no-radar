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

O build usa exportação estática do Next.js e gera os arquivos em `out/`. O `npm start` serve essa pasta localmente com um servidor estático; `next start` não é compatível com esse modo de build.

## Publicar na Cloudflare Pages

O projeto está configurado para exportação estática (`output: "export"`), sem servidor Next.js em produção.

No Cloudflare Pages, use:

| Opção | Valor |
| --- | --- |
| Framework preset | Next.js (Static HTML Export) |
| Build command | `npm run build` |
| Build output directory | `out` |
| Root directory | em branco (o repositório já começa na raiz do site) |
| Node.js | 22 (padrão do Pages) |

Antes do deploy, configure `NEXT_PUBLIC_SITE_URL` em **Settings → Variables and Secrets**, para Production e Preview, com a URL pública do site e sem barra no final:

```env
NEXT_PUBLIC_SITE_URL=https://oferta-no-radar.pages.dev
```

Como a variável é embutida no build, alterações exigem um novo deploy.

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

Localmente, use `.env.local`. Na Cloudflare Pages, configure a mesma variável no painel do projeto. Em ambos os casos, ela é aplicada em tempo de build: depois de alterar a URL, gere um novo build/deploy.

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
- O build de produção é uma exportação estática em `out/`.
- O projeto não publica nem faz deploy automaticamente.
