import Image from "next/image";
import { siteConfig } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-brand-black/85 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a
          href="#top"
          className="group flex min-w-0 items-center gap-3 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-yellow focus-visible:ring-offset-4 focus-visible:ring-offset-brand-black"
        >
          <span className="relative grid size-11 shrink-0 place-items-center overflow-hidden rounded-full ring-1 ring-brand-yellow/55 transition group-hover:ring-brand-yellow">
            <Image
              src="/brand/logo-round.webp"
              alt=""
              width={44}
              height={44}
              loading="eager"
              className="size-full object-cover"
            />
          </span>

          <span className="flex min-w-0 flex-col leading-none">
            <span className="truncate font-display text-lg uppercase tracking-wide text-white sm:text-xl">
              Oferta no Radar
            </span>
            <span className="mt-1 hidden truncate text-[9px] font-bold uppercase tracking-[0.22em] text-white/55 sm:block">
              Achou. Comparou. Economizou.
            </span>
          </span>
          <span className="sr-only">Voltar ao início</span>
        </a>

        <span className="hidden items-center gap-2 rounded-full border border-brand-yellow/25 bg-brand-yellow/[0.07] px-4 py-2 text-xs font-bold text-brand-yellow sm:inline-flex">
          <span className="size-1.5 rounded-full bg-brand-yellow shadow-[0_0_10px_rgba(250,204,21,0.8)]" />
          {siteConfig.handle}
        </span>
      </div>
    </header>
  );
}
