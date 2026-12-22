import { Link, useLocation } from "react-router-dom";
import { Phone } from "lucide-react";
import { brand } from "@/lib/data";
import { isAdsLandingPath, scrollToQuoteForm } from "@/lib/landingPages";

// The header phone link is hidden below the lg breakpoint. This bar keeps
// click-to-call and the quote request one tap away on phones.
export default function StickyCallBar() {
  const { pathname } = useLocation();
  const landing = isAdsLandingPath(pathname);

  return (
    <div className="lg:hidden fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 border-t border-[color:var(--paper)]/15">
      <a
        href={`tel:${brand.phoneRaw}`}
        className="flex items-center justify-center gap-2 min-h-[52px] bg-[color:var(--ink-black)] px-3 text-[11px] tracking-[0.14em] uppercase font-semibold text-[color:var(--paper)]"
      >
        <Phone className="h-4 w-4 shrink-0" strokeWidth={1.5} />
        {brand.phone}
      </a>
      {landing ? (
        <a
          href="#quote-form"
          onClick={scrollToQuoteForm}
          className="flex items-center justify-center min-h-[52px] bg-[color:var(--gold)] px-3 text-[11px] tracking-[0.16em] uppercase font-semibold text-[color:var(--ink-black)]"
        >
          Free quote
        </a>
      ) : (
        <Link
          to="/contact-us/"
          className="flex items-center justify-center min-h-[52px] bg-[color:var(--gold)] px-3 text-[11px] tracking-[0.16em] uppercase font-semibold text-[color:var(--ink-black)]"
        >
          Free quote
        </Link>
      )}
    </div>
  );
}
