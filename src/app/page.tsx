import { AffiliateNotice } from "@/components/AffiliateNotice";
import { Hero } from "@/components/Hero";
import { ProductGrid } from "@/components/ProductGrid";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { products } from "@/data/products";

export default function Home() {
  const offerLabel =
    products.length === 1 ? "1 oferta no radar" : `${products.length} ofertas no radar`;

  return (
    <div id="top" className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="flex-1">
        <Hero />

        <section aria-labelledby="ofertas" className="px-5 pb-2 sm:px-8">
          <div className="mx-auto max-w-6xl">
            <div className="mb-7 flex flex-wrap items-end justify-between gap-4 sm:mb-8">
              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-[0.24em] text-brand-yellow">
                  Seleção do radar
                </p>
                <h2
                  id="ofertas"
                  className="mt-2 font-display text-3xl uppercase tracking-wide text-white sm:text-4xl"
                >
                  No radar agora
                </h2>
              </div>
              <p className="rounded-full border border-white/10 px-3 py-1.5 text-xs font-semibold text-white/55">
                {offerLabel}
              </p>
            </div>

            <ProductGrid products={products} />
            <AffiliateNotice />
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
