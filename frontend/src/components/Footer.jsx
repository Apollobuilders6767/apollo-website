import { Link } from "react-router-dom";
import { brand } from "@/lib/data";

import {
  Mail,
  Phone,
} from "lucide-react";
import OptimizedImage from "@/components/OptimizedImage";
import SocialLinks from "@/components/SocialLinks";

const footerPageLinks = [
  { label: "New Home Builds", to: "/new-home-builds/" },
  { label: "Home Renovations", to: "/home-renovations-melbourne/" },
  { label: "Kitchen Renovations", to: "/kitchen-renovations/" },
  { label: "Bathroom Renovations", to: "/bathroom-renovations/" },
  { label: "About", to: "/about-us/" },
  { label: "Services", to: "/services/" },
  { label: "Our Projects", to: "/our-projects/" },
  { label: "Guides", to: "/blog/" },
  { label: "FAQs", to: "/faq/" },
  { label: "Contact", to: "/contact-us/" },
];

export default function Footer() {
  return (
    <footer
      data-testid="site-footer"
      className="bg-[color:var(--ink-black)] text-[color:var(--paper)] relative"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14 py-24 md:py-32">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-14">
          {/* Brand */}
          <div className="md:col-span-5">
            <OptimizedImage
              src={brand.logo}
              alt="Apollo Builders"
              className="h-80 w-auto"
            />

            <h3 className="font-display text-[36px] md:text-[46px] mt-8 leading-[1.05] tracking-[-0.02em]">
              Renovations &amp;
              <br />
              custom homes,
              <br />
              <span className="text-[color:var(--gold)]">
                Melbourne South-East.
              </span>
            </h3>

            <p className="mt-8 max-w-md text-[color:var(--paper)]/85">
              Get in touch for a personalised, no-obligation quote on your
              next project.
            </p>

            <SocialLinks
              className="mt-8"
              linkClassName="text-[color:var(--paper)] hover:text-[color:var(--gold)] transition-colors focus-visible:outline-2 focus-visible:outline-[color:var(--gold)] focus-visible:outline-offset-4"
              iconClassName="h-5 w-5"
            />
          </div>

          {/* Main pages */}
          <div className="md:col-span-3">
            <div className="tracking-eyebrow text-[color:var(--gold)]">
              Pages
            </div>

            <ul className="mt-6 space-y-3 text-[15px]" data-testid="footer-page-links">
              {footerPageLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="link-under inline-flex items-center gap-2"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4">
            <div className="tracking-eyebrow text-[color:var(--gold)]">
              Contact
            </div>

            <ul className="mt-6 space-y-4 text-[15px]">
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4" strokeWidth={1.25} />

                <a
                  href={`tel:${brand.phoneRaw}`}
                  className="link-under"
                >
                  {brand.phone}
                </a>
              </li>

              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4" strokeWidth={1.25} />

                <a
                  href={`mailto:${brand.email}`}
                  className="link-under"
                >
                  {brand.email}
                </a>
              </li>

              <li className="text-[color:var(--paper)]/85 pt-2">
                {brand.streetAddress}
                <br />
                {brand.locality} {brand.regionCode} {brand.postalCode}
              </li>

              <li className="text-[color:var(--paper)]/85">
                Serving Melbourne&rsquo;s South &amp; South-Eastern suburbs
              </li>

              <li className="text-[color:var(--paper)]/85">
                Apollo Builders
              </li>

              <li className="text-[color:var(--paper)]/85">
                ABN {brand.abn}
              </li>

              <li className="text-[color:var(--paper)]/85">
                BPC Domestic Builder — {brand.domesticRegistration}
              </li>

              <li className="text-[color:var(--paper)]/85">
                BPC Commercial Builder — {brand.commercialRegistration}
              </li>

              <li className="text-[color:var(--paper)]/85">
                {brand.publicLiability}
              </li>

              <li className="text-[color:var(--paper)]/85">
                {brand.domesticBuildingInsurance}
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-24 pt-8 border-t border-[color:var(--paper)]/12 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-[11px] tracking-[0.22em] uppercase text-[color:var(--paper)]/60">
          <div>
            © {new Date().getFullYear()} Apollo Builders
          </div>

          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <li>
              <Link
                to="/privacy-policy/"
                data-testid="footer-privacy"
                className="link-under"
              >
                Privacy Policy
              </Link>
            </li>

            <li>
              <Link
                to="/cookie-policy/"
                data-testid="footer-cookies"
                className="link-under"
              >
                Cookie Policy
              </Link>
            </li>

            <li>
              <Link
                to="/terms-of-use/"
                data-testid="footer-terms"
                className="link-under"
              >
                Terms of Use
              </Link>
            </li>
          </ul>

          <div>
            ABN {brand.abn} · {brand.domesticRegistration} · {brand.commercialRegistration} · Melbourne, VIC
          </div>
        </div>
      </div>
    </footer>
  );
}
