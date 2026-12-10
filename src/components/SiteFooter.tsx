import Image from "next/image";
import { siteConfig } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-white/10 bg-black/25">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <Image
            src="/brand/logo-round.webp"
            alt="Logo Oferta no Radar"
            width={48}
            height={48}
            className="size-12 rounded-full ring-1 ring-brand-yellow/40"
          />
          <div>
            <p className="font-display text-xl uppercase tracking-wide text-white">
              Oferta no Radar
            </p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-white/55">
              {siteConfig.tagline}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-3 md:items-end">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-brand-yellow/25 bg-brand-yellow/[0.07] px-4 py-2 text-sm font-bold text-brand-yellow">
            <span className="size-1.5 rounded-full bg-brand-yellow" />
            {siteConfig.handle}
          </span>
          <p className="text-xs text-white/55">
            © Oferta no Radar. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
