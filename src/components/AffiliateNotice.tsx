import { InfoIcon } from "@/components/icons";
import { siteConfig } from "@/lib/site";

export function AffiliateNotice() {
  return (
    <aside
      aria-label="Aviso de afiliado"
      className="mx-auto mt-10 flex max-w-3xl items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.035] p-5 sm:mt-12 sm:p-6"
    >
      <span className="grid size-9 shrink-0 place-items-center rounded-full border border-brand-yellow/25 bg-brand-yellow/10 text-brand-yellow">
        <InfoIcon className="size-4" />
      </span>

      <div>
        <p className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-brand-yellow">
          Transparência
        </p>
        <p className="mt-2 text-sm leading-relaxed text-white/60 sm:text-[15px]">
          {siteConfig.affiliateDisclosure}
        </p>
      </div>
    </aside>
  );
}
