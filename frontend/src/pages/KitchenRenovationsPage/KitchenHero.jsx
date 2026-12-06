
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import OptimizedImage from "@/components/OptimizedImage";

export default function KitchenHero({ data }) {
  const hero = data.hero;
  return (
    <section className="relative isolate w-full overflow-hidden bg-[#F3EBDD]">
      {/* Desktop background image — right side */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[60%] lg:block"
      >
        <OptimizedImage
          src={hero}
          alt=""
          className="h-full w-full object-cover object-center"
          sizes="60vw"
          loading="lazy"
          decoding="async"
        />
      </div>

      {/* Cream gradient overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden lg:block"
        style={{
          background:
            "linear-gradient(90deg, #F3EBDD 0%, #F3EBDD 27%, rgba(243,235,221,0.98) 38%, rgba(243,235,221,0.88) 47%, rgba(243,235,221,0.55) 58%, rgba(243,235,221,0.12) 72%, rgba(243,235,221,0) 84%)",
        }}
      />

      {/* Main content */}
      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-6 py-14 md:px-10 md:py-16 lg:px-14 lg:py-20">
        <div className="max-w-[750px]">
          {/* Gold diamond eyebrow */}
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-[8px] w-[8px] rotate-45 bg-[#B38A42]"
              />

              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9B7436] md:text-[12px]">
                Melbourne Kitchen Renovations
              </span>
            </div>

          {/* Main SEO heading. Painted immediately so it is not held behind an entrance animation. */}
          <h1 className="mt-5 max-w-[720px] font-display text-[42px] leading-[1.04] tracking-[-0.035em] text-[#172A3A] sm:text-[52px] md:text-[64px] lg:text-[70px] xl:text-[76px]">
            {data.h1}
          </h1>

            {/* Featured introduction */}
            <div className="mt-7 max-w-[650px] rounded-r-xl border-l-[3px] border-[#C5A05B] bg-[#EAE0CF]/65 px-5 py-4">
              <p className="text-[16px] font-medium leading-[1.75] text-[#263747] md:text-[17px]">
                {data.tagline}
              </p>
            </div>

      {/* Photo sits high on phones so it can paint before the longer copy. */}
      <div className="relative mt-8 h-[240px] w-full overflow-hidden sm:h-[320px] lg:hidden">
        <OptimizedImage
          src={hero}
          alt="Kitchen renovation by Apollo Builders in Melbourne's south-east"
          className="h-full w-full object-cover object-center"
          sizes="100vw"
          fetchPriority="high"
          decoding="async"
        />
      </div>

            {/* Kitchen renovation content */}
            <div className="mt-6 max-w-[650px] space-y-4">
              <p className="text-[14px] leading-[1.8] text-[#475569] md:text-[15px]">
                Apollo Builders provides kitchen renovation
                services across Melbourne&apos;s south and
                south-eastern suburbs, helping homeowners
                transform existing kitchens into practical,
                comfortable and beautifully finished spaces.
              </p>

              <p className="text-[14px] leading-[1.8] text-[#475569] md:text-[15px]">
                Whether you&apos;re upgrading an outdated kitchen,
                improving its layout or planning a complete
                renovation, our team focuses on creating a
                kitchen that suits your home and everyday needs.
              </p>

              <p className="text-[14px] leading-[1.8] text-[#475569] md:text-[15px]">
                From cabinetry and benchtops to storage, lighting
                and finishing details, we take a considered
                approach to creating kitchens that balance
                functionality, comfort and design.
              </p>
            </div>

            {/* CTA */}
            <div className="mt-8">
              <Link
                to="/contact-us/"
                data-testid={`service-hero-cta-${data.slug}`}
                className="btn-navy inline-flex items-center gap-3"
              >
                Get A Free Quote

                <ArrowUpRight
                  className="h-4 w-4"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </Link>
            </div>
        </div>
      </div>

    </section>
  );
}
