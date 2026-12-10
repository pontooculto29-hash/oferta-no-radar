import Image from "next/image";
import { formatPriceParts } from "@/data/products";
import type { Product } from "@/types/product";
import { ArrowUpRightIcon } from "@/components/icons";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const { currency, amount } = formatPriceParts(product.priceInCents);

  return (
    <article className="group flex w-full max-w-[380px] flex-col overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#1d1d1d] shadow-[0_28px_70px_-34px_rgba(0,0,0,0.95)] motion-safe:transition motion-safe:duration-300 motion-safe:hover:-translate-y-1 motion-safe:hover:border-brand-yellow/35 sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]">
      <div className="relative m-3 mb-0 overflow-hidden rounded-[1.35rem] bg-white">
        <span className="absolute left-3 top-3 z-10 rounded-full bg-brand-black/90 px-3 py-1.5 text-[9px] font-extrabold uppercase tracking-[0.18em] text-brand-yellow backdrop-blur-sm">
          {product.badge ?? "Oferta selecionada"}
        </span>

        <div className="aspect-square">
          <Image
            src={product.image.src}
            alt={product.image.alt}
            width={product.image.width}
            height={product.image.height}
            sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 380px"
            className="size-full object-contain p-2 motion-safe:transition motion-safe:duration-500 motion-safe:group-hover:scale-[1.03]"
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6 pt-5">
        <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-white/55">
          {product.store}
        </p>
        <h3 className="mt-2 text-xl font-bold leading-snug text-white">
          {product.name}
        </h3>

        <div className="mt-5 flex items-end gap-1.5">
          <span className="mb-1.5 text-sm font-extrabold text-brand-yellow">
            {currency}
          </span>
          <span className="font-display text-5xl leading-none tracking-wide text-brand-yellow">
            {amount}
          </span>
        </div>

        <a
          href={product.affiliateUrl}
          target="_blank"
          rel="sponsored noopener noreferrer"
          aria-label={`Ver oferta de ${product.name} no ${product.store} (abre em nova aba)`}
          className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-brand-yellow px-5 py-3 text-sm font-extrabold uppercase tracking-wide text-brand-black transition hover:bg-[#ffd937] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-yellow focus-visible:ring-offset-2 focus-visible:ring-offset-[#1d1d1d]"
        >
          Ver oferta
          <ArrowUpRightIcon className="size-4" />
        </a>

        <p className="mt-3 text-center text-[10px] font-medium text-white/55">
          Link de afiliado · abre em nova aba
        </p>
      </div>
    </article>
  );
}
