export function Hero() {
  return (
    <section className="relative overflow-hidden px-5 pb-10 pt-12 sm:px-8 sm:pb-16 sm:pt-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-48 -top-44 size-[34rem] sm:-right-24 sm:-top-56 sm:size-[46rem]"
      >
        <div className="absolute inset-[8%] rounded-full border border-brand-yellow/10" />
        <div className="absolute inset-[20%] rounded-full border border-brand-yellow/10" />
        <div className="absolute inset-[32%] rounded-full border border-brand-yellow/10" />
        <div className="absolute inset-[44%] rounded-full border border-brand-yellow/15" />
        <div className="radar-sweep absolute inset-0 rounded-full bg-[conic-gradient(from_250deg,transparent_0deg,transparent_315deg,rgba(250,204,21,0.14)_350deg,transparent_360deg)]" />
        <div className="absolute inset-[8%] rounded-full bg-[radial-gradient(circle_at_center,rgba(250,204,21,0.05),transparent_62%)]" />
      </div>

      <div className="relative mx-auto max-w-6xl">
        <div className="animate-rise inline-flex items-center gap-2 rounded-full border border-brand-yellow/25 bg-brand-yellow/[0.07] px-4 py-2 text-[10px] font-extrabold uppercase tracking-[0.24em] text-brand-yellow sm:text-[11px]">
          <span className="size-1.5 rounded-full bg-brand-yellow shadow-[0_0_10px_rgba(250,204,21,0.9)]" />
          Central de ofertas
        </div>

        <h1 className="animate-rise mt-6 max-w-5xl font-display text-[clamp(2.65rem,7vw,5.5rem)] uppercase leading-[1.18] tracking-[-0.02em] text-white [animation-delay:80ms]">
          Ofertas encontradas{" "}
          <span className="block text-brand-yellow">para você!</span>
        </h1>

        <div className="animate-rise mt-7 flex max-w-2xl flex-col gap-5 [animation-delay:160ms] sm:mt-8 sm:gap-6">
          <p className="text-base leading-relaxed text-white/65 sm:text-lg">
            Achadinhos e descontos selecionados.
          </p>
          <div className="flex items-center gap-3">
            <span className="h-px w-12 bg-brand-yellow" />
            <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-white/55">
              Ofertas com curadoria
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
