import type { Product } from "@/types/product";

const brlFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

/**
 * Catálogo da página.
 *
 * Para adicionar uma nova oferta, inclua outro objeto nesta lista.
 * Mantenha apenas informações fornecidas pelo lojista/anúncio:
 * nome, preço, imagem, loja e link de afiliado.
 */
export const products: Product[] = [
  {
    id: "caixa-termica-18-litros",
    name: "Caixa térmica de 18 litros",
    priceInCents: 5690,
    image: {
      src: "/products/caixa-termica-18l.webp",
      alt: "Caixa térmica de 18 litros azul",
      width: 640,
      height: 640,
    },
    affiliateUrl: "https://meli.la/2rT5tjX",
    store: "Mercado Livre",
    badge: "Oferta selecionada",
  },
];

export function formatPriceParts(priceInCents: number) {
  const parts = brlFormatter.formatToParts(priceInCents / 100);
  const currency = parts.find((part) => part.type === "currency")?.value ?? "R$";
  const amount = parts
    .filter((part) => part.type !== "currency")
    .map((part) => part.value)
    .join("")
    .trim();

  return { currency, amount };
}
