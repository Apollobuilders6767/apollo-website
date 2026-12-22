
import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ImageIcon } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import OptimizedImage from "@/components/OptimizedImage";

/* -----------------------------------------
   Related services
----------------------------------------- */

const relatedServices = [
  {
    title: "Custom Home Builders Melbourne",
    path: "/custom-home-builders-melbourne/",
    image:
      "/images/related-services/custom-home-builders-melbourne.png",
    alt: "Contemporary custom-built residential home in Melbourne",
    label: "Explore Service",
  },
  {
    title: "Knock Down Rebuild Melbourne",
    path: "/knock-down-rebuild-melbourne/",
    image:
      "/images/related-services/knock-down-rebuild-melbourne.png",
    alt: "Modern knock down rebuild residential home in Melbourne",
    label: "Explore Service",
  },
  {
    title: "Design & Build Melbourne",
    path: "/design-build-melbourne/",
    image:
      "/images/related-services/design-build-melbourne.png",
    alt: "Contemporary design and build home in Melbourne",
    label: "Explore Service",
  },
];

/* -----------------------------------------
   Image component with fallback
----------------------------------------- */

function RelatedServiceImage({ src, alt }) {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EDE6DA]">
      {src && !imageError ? (
        <OptimizedImage
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          onError={() => setImageError(true)}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      ) : (
        <div className="flex h-full items-center justify-center bg-[#F0E7D9]">
          <ImageIcon
            className="h-10 w-10 text-[#B78A3E]/60"
            strokeWidth={1.4}
            aria-hidden="true"
          />
        </div>
      )}

      {/* Subtle bottom gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#172A3A]/15 via-transparent to-transparent"
      />
    </div>
  );
}

/* -----------------------------------------
   Main section
----------------------------------------- */

export default function RelatedBuildingServices() {
  return (
    <section className="relative overflow-hidden bg-[#F7F3EC] py-12 sm:py-14 lg:py-16">
      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-6 md:px-10 lg:px-12">

        {/* Section heading */}
        <Reveal>
          <div className="mb-9 text-center sm:mb-11">
            <div className="mb-4 flex items-center justify-center gap-3">
              <span
                aria-hidden="true"
                className="h-px w-7 bg-[#B78A3E]"
              />

              <span className="tracking-eyebrow text-[#A47B34]">
                Related Services
              </span>

              <span
                aria-hidden="true"
                className="h-px w-7 bg-[#B78A3E]"
              />
            </div>

            <h2 className="font-display text-[32px] leading-[1.1] tracking-[-0.025em] text-[color:var(--ink-black)] sm:text-[38px] md:text-[44px] lg:text-[48px]">
              Explore Related Building Services
            </h2>
          </div>
        </Reveal>

        {/* Premium image cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {relatedServices.map((item, index) => (
            <Reveal
              key={item.title}
              delay={index * 0.05}
              className="h-full"
            >
              <Link
                to={item.path}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E5D8C5] bg-white shadow-[0_4px_18px_rgba(23,42,58,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#B78A3E] hover:shadow-[0_14px_32px_rgba(23,42,58,0.12)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B78A3E]"
              >
                {/* Card image */}
                <RelatedServiceImage
                  src={item.image}
                  alt={item.alt}
                />

                {/* Card content */}
                <div className="flex min-h-[145px] flex-1 flex-col justify-between gap-5 px-5 py-5">
                  <h3 className="font-display text-[22px] leading-[1.15] tracking-[-0.015em] text-[color:var(--ink-black)] sm:text-[23px]">
                    {item.title}
                  </h3>

                  <div className="flex items-center justify-between gap-3 border-t border-[#E9DFD1] pt-4">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#A47B34]">
                      {item.label}
                    </span>

                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E5D8C5] text-[#A47B34] transition-all duration-300 group-hover:border-[#B78A3E] group-hover:bg-[#B78A3E] group-hover:text-[color:var(--ink-black)]">
                      <ArrowUpRight
                        className="h-[18px] w-[18px] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
