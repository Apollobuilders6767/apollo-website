
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import QuoteAnchor from "@/components/QuoteAnchor";

export default function HomeRenovationsCTA() {
  return (
    <section className="relative isolate overflow-hidden bg-[color:var(--cream)] py-16 text-[color:var(--ink)] sm:py-20 lg:py-24">

      {/* Decorative background elements */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* Subtle architectural grid */}
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #C8BFA9 1px, transparent 1px), linear-gradient(to bottom, #C8BFA9 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />

        {/* Gold glow */}
        <div className="absolute -right-32 -top-32 h-[420px] w-[420px] rounded-full bg-[#C8A75E]/10 blur-[100px]" />

        <div className="absolute -bottom-40 -left-32 h-[360px] w-[360px] rounded-full bg-[#C8A75E]/5 blur-[100px]" />

        {/* Decorative border */}
        <div className="absolute inset-5 border border-[color:var(--hair)] sm:inset-8" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1100px] px-6 text-center sm:px-8 lg:px-12">
        <Reveal>

          {/* Eyebrow */}
          <div className="mb-5 flex items-center justify-center gap-3">
            <span
              aria-hidden="true"
              className="h-px w-8 bg-[#C8A75E]"
            />

            <span className="tracking-eyebrow text-[color:var(--gold-dark)]">
              Start Your Renovation
            </span>

            <span
              aria-hidden="true"
              className="h-px w-8 bg-[#C8A75E]"
            />
          </div>

          {/* Original heading */}
          <h2 className="mx-auto max-w-[900px] font-display text-[36px] leading-[1.08] tracking-[-0.025em] text-[color:var(--ink-black)] sm:text-[44px] md:text-[54px] lg:text-[60px]">
            Start Your Melbourne Home Renovation
          </h2>

          {/* Gold accent */}
          <div
            aria-hidden="true"
            className="mx-auto mt-6 h-[2px] w-14 bg-[#C8A75E]"
          />

          {/* Original paragraph 1 */}
          <p className="mx-auto mt-7 max-w-[760px] text-[15px] leading-[1.85] text-[color:var(--ink-soft)] sm:text-[16px] md:text-[17px]">
            If you&apos;re considering renovating your Melbourne
            home, the first step is to discuss what you want
            to achieve.
          </p>

          {/* Original paragraph 2 */}
          <p className="mx-auto mt-4 max-w-[760px] text-[15px] leading-[1.85] text-[color:var(--ink-soft)] sm:text-[16px] md:text-[17px]">
            Whether you&apos;re planning a complete transformation
            or a more targeted renovation, Apollo Builders can
            help you understand the possibilities for your
            property.
          </p>

          {/* Contact CTA */}
          <div className="mt-9 flex justify-center">
            <QuoteAnchor
              className="group inline-flex w-full max-w-[480px] items-center justify-center gap-3 rounded-lg border border-[#C8A75E] bg-[#C8A75E] px-6 py-4 text-center text-[12px] font-semibold leading-[1.5] text-[color:var(--ink-black)] shadow-[0_8px_24px_rgba(0,0,0,0.12)] transition-all duration-300 hover:-translate-y-1 hover:border-[#E0BF7D] hover:bg-[#E0BF7D] hover:shadow-[0_14px_30px_rgba(0,0,0,0.2)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E0BF7D] sm:w-auto sm:text-[14px]"
            >
              <span>
                Get a fixed-price renovation quote
              </span>

              <ArrowUpRight
                className="h-5 w-5 shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                strokeWidth={1.7}
                aria-hidden="true"
              />
            </QuoteAnchor>
          </div>

        </Reveal>
      </div>
    </section>
  );
}
