import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  brand,
  projects,
  faqs,
  testimonials,
  trustPoints,
  processSteps,
} from "@/lib/data";
import SEO, { localBusiness, faqSchema } from "@/components/SEO";
import QuoteForm from "@/components/QuoteForm";
import OptimizedImage from "@/components/OptimizedImage";

const homeServices = [
  {
    title: "New Home Builds",
    to: "/new-home-builds/",
    image: "/images/apollo/Home.jpeg",
    imageAlt: "Two-storey home at dusk with dark brick, light render and a timber garage door",
    body: "Custom family homes, knockdown-rebuilds and duplexes, managed from planning through handover.",
  },
  {
    title: "Full Home Renovations",
    to: "/home-renovations-melbourne/",
    image: "/images/apollo/new-builds-homepage.jpeg",
    imageAlt: "Two-storey brick and render home with a double garage and newly laid front paths",
    body: "Open-plan reconfigurations, extensions and whole-home updates delivered on a fixed-price contract.",
  },
  {
    title: "Kitchen Renovations",
    to: "/kitchen-renovations/",
    image: "/images/apollo/endevour-hills-after-4.jpg",
    imageAlt: "Kitchen renovation in Melbourne South-East by Apollo Builders",
    body: "Custom cabinetry, stone benchtops and layouts designed around daily family life.",
  },
  {
    title: "Bathroom Renovations",
    to: "/bathroom-renovations/",
    image: "/images/apollo/drouin-new-build-7.jpg",
    imageAlt: "Bathroom renovation in Melbourne South-East by Apollo Builders",
    body: "Waterproofing, tiling, plumbing and finishes rebuilt to a durable, long-term standard.",
  },
];

const featuredProjects = projects.slice(0, 4);

const homeWhy = [
  {
    title: "Licensed & insured",
    body: "Registered with the Building and Plumbing Commission, with Domestic Building Insurance on eligible work.",
  },
  {
    title: "Fixed-price quotes",
    body: "A detailed quotation before work starts, so the price you agree is the price you build to.",
  },
  {
    title: "One accountable team",
    body: "A single site supervisor, the same core trades, and clear updates from first visit to handover.",
  },
  {
    title: "South-East specialists",
            body: "Renovations and custom homes across Melbourne’s South and South-East, planned around how you live.",
  },
];

/* ═════════════════════════════════════════════════════════════════
   HERO
   The photo and heading are in the HTML with no entrance animation.
   A hidden first frame would wait for JavaScript before it could paint.
   ═════════════════════════════════════════════════════════════════ */
function Hero() {
  return (
    <section
      data-testid="hero-section"
      className="relative w-full overflow-hidden text-[color:var(--ink)]"
      aria-labelledby="hero-heading"
    >
      {/* Photo region: the static hero image sits behind this transparent spacer. */}
      <div className="h-[38vh] min-h-[220px] max-h-[320px] md:hidden" aria-hidden="true" />

      <div className="relative z-10 md:grid md:grid-cols-2 md:min-h-[560px] lg:min-h-[600px]">
        <div className="bg-[color:var(--cream)] px-6 md:px-10 lg:px-14 py-6 md:py-16 flex flex-col justify-center">
          <div
            className="tracking-eyebrow text-[color:var(--gold-dark)]"
            data-testid="hero-eyebrow"
          >
            Melbourne South-East builders
          </div>

          <h1
            id="hero-heading"
            data-testid="hero-heading"
            className="font-display text-[color:var(--ink-black)] mt-3 md:mt-4 font-normal text-[34px] sm:text-[46px] md:text-[52px] lg:text-[60px] leading-[1.02] tracking-[-0.03em] max-w-[18ch]"
          >
            <span className="block">Custom Home Builders</span>
            <span className="block">in Melbourne South&#8209;East.</span>
          </h1>

          <div className="mt-4 md:mt-6 flex flex-col gap-4 md:gap-8">
            <p
              className="max-w-md text-[color:var(--ink-soft)] text-[14px] md:text-[16px] leading-[1.6]"
              data-testid="hero-sub"
            >
              Quality renovations and custom homes across Melbourne&rsquo;s
              South-East, delivered with fixed-price quotes and clear
              communication.
            </p>

            <div className="hero-cta-row flex flex-nowrap items-stretch gap-2 md:gap-4">
              <Link
                to="/contact-us/"
                data-testid="hero-cta"
                className="btn-gold"
              >
                Get a Free Quote
                <ArrowUpRight
                  className="h-4 w-4"
                  strokeWidth={1.5}
                />
              </Link>

              <a
                href={`tel:${brand.phoneRaw}`}
                className="hero-call-btn inline-flex items-center justify-center gap-2 min-h-[48px] px-4 text-[12px] tracking-[0.16em] uppercase font-semibold text-[color:var(--ink-black)] bg-[color:var(--paper)] border border-[color:var(--ink-black)] hover:border-[color:var(--gold)] hover:text-[color:var(--gold-dark)] transition-colors"
              >
                {`Call ${brand.phone}`}
              </a>
            </div>
          </div>
        </div>

        <div className="hidden md:block min-h-[560px] lg:min-h-[600px]" aria-hidden="true" />
      </div>
    </section>
  );
}

/* ═════════════════════════════════════════════════════════════════
   TRUST BAND
   ═════════════════════════════════════════════════════════════════ */
function TrustBand() {
  return (
    <section
      data-testid="trust-band"
      aria-label="Apollo Builders — service standards"
      className="bg-[color:var(--paper)] border-b border-[color:var(--hair)]"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <ul className="trust-pills grid grid-cols-2 gap-1.5 py-3 md:hidden">
          {trustPoints.map((t, i) => (
            <li
              key={t}
              className="flex items-center gap-1.5 min-w-0 border border-[color:var(--hair)] bg-[color:var(--ivory)] px-2 py-2"
            >
              <span className="tracking-eyebrow text-[color:var(--gold-dark)] shrink-0">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-[color:var(--ink)] text-[11px] font-medium leading-none whitespace-nowrap">
                {t}
              </span>
            </li>
          ))}
        </ul>
        <ul className="trust-grid trust-grid-desktop">
          {trustPoints.map((t, i) => (
            <li
              key={t}
              className="py-6 px-6 flex items-baseline gap-3"
            >
              <span className="tracking-eyebrow text-[color:var(--gold-dark)] shrink-0">
                {String(i + 1).padStart(2, "0")}
              </span>

              <span className="text-[color:var(--ink)] text-[15px] font-medium leading-snug">
                {t}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ═════════════════════════════════════════════════════════════════
   SERVICES
   ═════════════════════════════════════════════════════════════════ */
function Services() {
  return (
    <section
      data-testid="services-tiles"
      className="bg-[color:var(--ivory)] text-[color:var(--ink)] py-8 md:py-20 border-y border-[color:var(--hair)]"
      aria-labelledby="services-heading"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div className="flex flex-row items-start md:items-end justify-between gap-3 mb-4 md:mb-10">
          <div>
            <div className="tracking-eyebrow text-[color:var(--gold-dark)]">
              Services
            </div>
            <h2
              id="services-heading"
              className="font-display text-[28px] md:text-[40px] leading-[1.08] tracking-[-0.025em] mt-2 md:mt-3 max-w-[16ch] text-[color:var(--ink-black)]"
            >
              Four ways we build with you.
            </h2>
          </div>
          <Link
            to="/services/"
            className="inline-flex items-center gap-1.5 md:gap-2 shrink-0 mt-0.5 md:mt-0 text-[11px] md:text-[12px] tracking-[0.16em] md:tracking-[0.18em] uppercase font-semibold text-[color:var(--gold-dark)] link-under"
          >
            All services
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
          {homeServices.map((service, i) => (
            <Reveal key={service.to} delay={i * 0.04}>
              <Link
                to={service.to}
                data-testid={`service-tile-${service.to.replace(/\//g, "")}`}
                className="group block bg-[color:var(--paper)] overflow-hidden border border-[color:var(--hair)]"
              >
                <div className="frame aspect-[16/10]">
                  <OptimizedImage
                    src={service.image}
                    alt={service.imageAlt}
                    loading="lazy"
                  />
                </div>
                <div className="p-5 md:p-6">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-display text-[22px] md:text-[26px] leading-[1.15] tracking-[-0.02em] text-[color:var(--ink-black)]">
                      {service.title}
                    </h3>
                    <ArrowUpRight
                      className="h-4 w-4 mt-1 text-[color:var(--gold-dark)] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={1.5}
                    />
                  </div>
                  <p className="mt-3 text-[14px] md:text-[15px] leading-[1.6] text-[color:var(--ink-soft)]">
                    {service.body}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═════════════════════════════════════════════════════════════════
   PROJECTS
   ═════════════════════════════════════════════════════════════════ */
function Projects() {
  return (
    <section
      id="projects"
      data-testid="featured-projects"
      className="bg-[color:var(--cream)] border-y border-[color:var(--hair)] py-14 md:py-20"
      aria-labelledby="projects-heading"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8 md:mb-10">
          <div>
            <div className="tracking-eyebrow text-[color:var(--gold-dark)]">
              Projects
            </div>
            <h2
              id="projects-heading"
              className="font-display text-[28px] md:text-[40px] leading-[1.08] tracking-[-0.025em] text-[color:var(--ink-black)] mt-3"
            >
              Recent work across the South-East.
            </h2>
          </div>
          <Link
            to="/our-projects/"
            className="inline-flex items-center gap-2 text-[12px] tracking-[0.18em] uppercase font-semibold text-[color:var(--gold-dark)] link-under"
          >
            View all projects
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
          {featuredProjects.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.04}>
              <article data-testid={`project-${p.slug}`}>
                <Link
                  to={`/our-projects/${p.slug}/`}
                  className="frame aspect-[16/10] block"
                  aria-label={`View the ${p.name} project`}
                >
                  <OptimizedImage
                    src={p.image}
                    alt={p.imageAlt}
                    loading="lazy"
                  />
                </Link>
                <div className="pt-4 flex items-start justify-between gap-4">
                  <div>
                    <div className="tracking-eyebrow text-[color:var(--gold-dark)]">
                      {p.suburb} · {p.type}
                    </div>
                    <h3 className="font-display text-[22px] md:text-[26px] leading-[1.15] tracking-[-0.02em] text-[color:var(--ink-black)] mt-2">
                      <Link
                        to={`/our-projects/${p.slug}/`}
                        className="link-under"
                      >
                        {p.name}
                      </Link>
                    </h3>
                  </div>
                  <Link
                    to={`/our-projects/${p.slug}/`}
                    className="mt-1 text-[color:var(--gold-dark)]"
                    aria-label={`Open ${p.name}`}
                  >
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═════════════════════════════════════════════════════════════════
   WHY + PROCESS
   ═════════════════════════════════════════════════════════════════ */
function WhyProcess() {
  return (
    <section
      data-testid="why-us"
      className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14 py-14 md:py-20"
      aria-labelledby="why-heading"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
        <div className="lg:col-span-5">
          <div className="tracking-eyebrow text-[color:var(--gold-dark)]">
            Why Apollo
          </div>
          <h2
            id="why-heading"
            className="font-display text-[28px] md:text-[40px] leading-[1.08] tracking-[-0.025em] text-[color:var(--ink-black)] mt-3 max-w-[14ch]"
          >
            A builder homeowners can rely on.
          </h2>
          <p className="mt-4 text-[15px] leading-[1.6] text-[color:var(--ink-soft)] max-w-md">
            As experienced{" "}
            <Link to="/melbourne-home-builders/" className="link-under">
              Melbourne home builders
            </Link>
            , we stay with you from the first consultation through to handover.
          </p>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5">
            {homeWhy.map((item) => (
              <div
                key={item.title}
                className="border-t border-[color:var(--hair)] pt-4"
              >
                <h3 className="font-display text-[20px] text-[color:var(--ink-black)] tracking-[-0.015em]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-[color:var(--ink-soft)]">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div
          data-testid="process-section"
          className="lg:col-span-7 bg-[color:var(--paper)]"
        >
          <div className="tracking-eyebrow text-[color:var(--gold-dark)]">
            Process
          </div>
          <h2
            id="process-heading"
            className="font-display text-[28px] md:text-[36px] leading-[1.08] tracking-[-0.025em] text-[color:var(--ink-black)] mt-3"
          >
            From first visit to handover.
          </h2>
          <ol className="mt-8 divide-y divide-[color:var(--hair)] border-y border-[color:var(--hair)]">
            {processSteps.map((s, i) => (
              <li
                key={s.n}
                data-testid={`process-step-${i}`}
                className="grid grid-cols-[auto_1fr] gap-4 py-4"
              >
                <span className="font-display text-[color:var(--gold)] text-xl w-8">
                  {s.n}
                </span>
                <div>
                  <h3 className="font-display text-[18px] md:text-[20px] text-[color:var(--ink-black)] tracking-[-0.01em]">
                    {s.title}
                  </h3>
                  <p className="mt-1 text-[14px] leading-[1.55] text-[color:var(--ink-soft)]">
                    {s.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ═════════════════════════════════════════════════════════════════
   TESTIMONIALS
   ═════════════════════════════════════════════════════════════════ */
function Testimonials() {
  return (
    <section
      data-testid="testimonials-section"
      className="bg-[color:var(--paper)] border-t border-[color:var(--hair)] py-14 md:py-20"
      aria-labelledby="testimonials-heading"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
          <div>
            <div className="tracking-eyebrow text-[color:var(--gold-dark)]">
              Homeowners
            </div>
            <h2
              id="testimonials-heading"
              className="font-display text-[28px] md:text-[40px] leading-[1.08] tracking-[-0.025em] text-[color:var(--ink-black)] mt-3"
            >
              From the people we build for.
            </h2>
          </div>
          <a
            href={brand.googleReviewsUrl}
            className="link-under text-[12px] tracking-[0.18em] uppercase font-semibold text-[color:var(--gold-dark)]"
            rel="noopener noreferrer"
            target="_blank"
          >
            Read our Google reviews
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
          {testimonials.map((t, i) => (
            <Reveal
              key={t.name}
              delay={i * 0.04}
              className="bg-[color:var(--cream)] p-5 md:p-6"
              testId={`testimonial-${i}`}
            >
              <p className="font-display text-[color:var(--ink-black)] text-[18px] md:text-[20px] leading-[1.4] tracking-[-0.015em]">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="mt-4 tracking-eyebrow text-[color:var(--gold-dark)]">
                {t.name}
                {t.source ? (
                  <span className="ml-2 text-[11px] font-semibold normal-case tracking-[0.12em]">
                    {t.source}
                  </span>
                ) : null}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═════════════════════════════════════════════════════════════════
   FAQ
   ═════════════════════════════════════════════════════════════════ */
function FAQ() {
  return (
    <section
      data-testid="faq-section"
      className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14 py-14 md:py-20"
      aria-labelledby="faq-heading"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-4">
          <div className="tracking-eyebrow text-[color:var(--gold-dark)]">
            Questions
          </div>
          <h2
            id="faq-heading"
            className="font-display text-[28px] md:text-[36px] leading-[1.08] tracking-[-0.025em] text-[color:var(--ink-black)] mt-3"
          >
            Answers before you ask.
          </h2>
        </div>

        <div className="md:col-span-8">
          <Accordion
            type="single"
            collapsible
            className="w-full"
          >
            {faqs.map((f, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                data-testid={`faq-item-${i}`}
                className="border-b border-[color:var(--hair)] first:border-t"
              >
                <AccordionTrigger className="font-display text-left text-[18px] md:text-[20px] py-4 text-[color:var(--ink-black)] hover:no-underline">
                  {f.q}
                </AccordionTrigger>

                <AccordionContent className="text-[color:var(--ink-soft)] text-[15px] leading-[1.65] pb-5 max-w-2xl">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}

/* ═════════════════════════════════════════════════════════════════
   FINAL CTA
   ═════════════════════════════════════════════════════════════════ */
function CTA() {
  return (
    <section
      data-testid="final-cta"
      className="relative bg-[color:var(--sand)] text-[color:var(--ink)] overflow-hidden py-16 md:py-20 border-t border-[color:var(--hair)]"
      aria-labelledby="cta-heading"
    >
      <div className="absolute inset-0 opacity-[0.18]" aria-hidden="true">
        <OptimizedImage
          src="/images/apollo/Drouin-New-Build-10.jpg"
          alt=""
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>

      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(228,220,202,0.96)_0%,rgba(228,220,202,0.9)_55%,rgba(235,228,214,0.82)_100%)]" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
        <div>
          <div className="tracking-eyebrow text-[color:var(--gold-dark)]">
            Enquire
          </div>
          <h2
            id="cta-heading"
            className="font-display text-[32px] md:text-[48px] leading-[1.02] tracking-[-0.03em] font-normal mt-3 max-w-[16ch] text-[color:var(--ink-black)]"
          >
            Ready to start your renovation or new build?
          </h2>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
          <Link
            to="/contact-us/"
            data-testid="final-cta-btn"
            className="btn-gold"
          >
            Get a Free Quote
            <ArrowUpRight
              className="h-4 w-4"
              strokeWidth={1.5}
            />
          </Link>
          <a
            href={`tel:${brand.phoneRaw}`}
            className="inline-flex items-center gap-2 min-h-[48px] px-4 text-[12px] tracking-[0.16em] uppercase font-semibold text-[color:var(--ink-black)] border border-[color:var(--ink-black)]/35 hover:border-[color:var(--gold)] hover:text-[color:var(--gold-dark)] transition-colors"
          >
            {`Call ${brand.phone}`}
          </a>
        </div>
      </div>
    </section>
  );
}

/* ═════════════════════════════════════════════════════════════════
   HOME PAGE
   ═════════════════════════════════════════════════════════════════ */
export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      localBusiness(),
      faqSchema(faqs),
    ],
  };

  return (
    <div data-testid="home-page">
      <SEO
        title="Apollo Builders | Renovations & Custom Homes, Melbourne VIC"
        description="Apollo Builders delivers home renovations, extensions, kitchens, bathrooms and custom new homes across Melbourne's south-east, Victoria. Fixed-price quotes. Call 0422 339 622."
        path="/"
        jsonLd={jsonLd}
      />

      <Hero />
      <TrustBand />
      <Services />
      <Projects />
      <WhyProcess />
      <Testimonials />
      <QuoteForm formName="home" compact />
      <FAQ />
      <CTA />
    </div>
  );
}
