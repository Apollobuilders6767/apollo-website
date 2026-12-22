import { ArrowUpRight } from "lucide-react";
import OptimizedImage from "@/components/OptimizedImage";
import QuoteAnchor from "@/components/QuoteAnchor";

const HERO_IMAGE = "/images/apollo/bentleigh-east-new-2-1.jpg";

export default function HouseExtensionsHero() {
  return (
    <section className="relative isolate w-full overflow-hidden bg-[#F3EBDD]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[60%] lg:block"
      >
        <OptimizedImage
          src={HERO_IMAGE}
          alt="Bentleigh East home renovation and extension living space by Apollo Builders"
          className="h-full w-full object-cover object-center"
          sizes="60vw"
          fetchPriority="high"
          decoding="async"
        />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden lg:block"
        style={{
          background:
            "linear-gradient(90deg, #F3EBDD 0%, #F3EBDD 27%, rgba(243,235,221,0.98) 38%, rgba(243,235,221,0.88) 47%, rgba(243,235,221,0.55) 58%, rgba(243,235,221,0.12) 72%, rgba(243,235,221,0) 84%)",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-6 py-10 md:px-10 md:py-14 lg:px-14 lg:py-16">
        <div className="max-w-[750px]">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="h-[8px] w-[8px] rotate-45 bg-[#B38A42]"
            />
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9B7436] md:text-[12px]">
              Fixed-Price Quotes · Melbourne House Extensions
            </span>
          </div>

          <h1 className="mt-5 max-w-[720px] font-display text-[42px] leading-[1.04] tracking-[-0.035em] text-[color:var(--ink-black)] sm:text-[52px] md:text-[64px] lg:text-[70px] xl:text-[76px]">
            House Extensions Melbourne
          </h1>

          <div className="mt-6 max-w-[650px] rounded-r-xl border-l-[3px] border-[#C5A05B] bg-[#EAE0CF]/65 px-5 py-4">
            <p className="text-[16px] font-medium leading-[1.75] text-[#263747] md:text-[17px]">
              Fixed-price quotes for rear extensions, second storeys and
              renovation-plus-extension projects across Melbourne&apos;s south-east.
            </p>
          </div>

          <div className="mt-5">
            <QuoteAnchor className="btn-navy inline-flex items-center gap-3">
              Get a fixed-price quote
              <ArrowUpRight
                className="h-4 w-4"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </QuoteAnchor>
          </div>

          <div className="relative mt-5 h-[180px] w-full overflow-hidden sm:h-[260px] lg:hidden">
            <OptimizedImage
              src={HERO_IMAGE}
              alt="Bentleigh East renovated living area by Apollo Builders"
              className="h-full w-full object-cover object-center"
              sizes="100vw"
              fetchPriority="high"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
