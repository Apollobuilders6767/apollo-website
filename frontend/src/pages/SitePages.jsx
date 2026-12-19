import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { MaskLines } from "@/components/Reveal";
import SEO, { breadcrumbSchema, faqSchema, serviceSchema } from "@/components/SEO";
import OptimizedImage from "@/components/OptimizedImage";
import { faqs, processSteps, brand } from "@/lib/data";
import { suburbData } from "@/lib/seoContent";
import { suburbAdditions } from "@/lib/suburbAdditions";

function Crumb({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="tracking-eyebrow text-[color:var(--gold-dark)]">
      {items.map((item, index) => (
        <span key={item.to}>
          {index > 0 && <span className="mx-2 opacity-40">/</span>}
          <Link to={item.to} className="link-under">{item.label}</Link>
        </span>
      ))}
    </nav>
  );
}

function PageHero({ eyebrow, title, lede }) {
  return (
    <section className="pt-16 md:pt-24 pb-12 mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
      <div className="tracking-eyebrow text-[color:var(--gold-dark)]">{eyebrow}</div>
      <h1 className="font-display text-[40px] md:text-[64px] leading-[0.98] tracking-[-0.03em] text-[color:var(--ink-black)] mt-5 max-w-[16ch]">
        <MaskLines lines={[title]} />
      </h1>
      <p className="mt-8 max-w-2xl text-[color:var(--ink)] text-[16px] md:text-[18px] leading-[1.7]">{lede}</p>
    </section>
  );
}

export function SecondStoreyPage() {
  const path = "/second-storey-extensions-melbourne/";
  const description = "Second-storey and double-storey extensions for Melbourne houses. What has to be checked in the structure and the planning scheme before a floor is added.";
  return (
    <div>
      <SEO
        title="Second-Storey Extensions Melbourne | Apollo Builders"
        description={description}
        path={path}
        image="/images/apollo/Berwick-New-Build-5-e1762576152191.jpg"
        jsonLd={{
          "@context": "https://schema.org",
          "@graph": [
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Services", path: "/services/" },
              { name: "Second-storey extensions", path },
            ]),
            serviceSchema({ title: "Second-storey extensions", body: description }),
          ],
        }}
      />
      <PageHero
        eyebrow="Services"
        title="Second-storey extensions."
        lede="Adding a floor is how some Melbourne families keep the backyard and gain bedrooms. It is only a real option when the existing house can carry it, and when the planning scheme allows the height."
      />
      <div className="mx-auto max-w-[1080px] px-6 md:px-10 pb-8">
        <Crumb items={[{ to: "/", label: "Home" }, { to: "/services/", label: "Services" }, { to: path, label: "Second-storey extensions" }]} />
      </div>
      <div className="mx-auto max-w-[1080px] px-6 md:px-10 pb-12">
        <div className="frame aspect-[16/9]">
          <OptimizedImage
            src="/images/apollo/Berwick-New-Build-5-e1762576152191.jpg"
            alt="Berwick two-storey new home build combining modern family living with premium finishes by Apollo Builders"
          />
        </div>
        <p className="mt-3 text-[14px] text-[color:var(--ink-soft)]">
          The Berwick project is a two-storey new home, not a second storey added to an older house.
        </p>
      </div>
      <div className="mx-auto max-w-[720px] px-6 pb-24 text-[color:var(--ink)] text-[17px] leading-[1.75]">
        <h2 className="font-display text-[28px] text-[color:var(--ink-black)] mt-4 mb-4">What a second storey is</h2>
        <p>A second-storey extension builds new rooms on top of a house that is already there. A double-storey extension can mean that, or a new two-level addition at the rear. Neither is the same job as a new two-storey house. The Berwick home in our projects was designed as two storeys from the start. An extension has to meet the house you already have, including its footings, its stairs and its roof.</p>
        <h2 className="font-display text-[28px] text-[color:var(--ink-black)] mt-10 mb-4">Structure first</h2>
        <p>The existing footings and walls have to carry the new floor, or they have to be strengthened so they can. The stairs need a place to land. Upstairs bathrooms need a path for the plumbing. These are looked at on site. A house is not a candidate because the suburb has a lot of two-storey homes, and it is not ruled out because it is weatherboard.</p>
        <h2 className="font-display text-[28px] text-[color:var(--ink-black)] mt-10 mb-4">Planning</h2>
        <p>Height, setbacks, overlooking and overshadowing are assessed under the zone and any overlay on the lot. Heritage and neighbourhood character controls, which apply to parts of Bayside and Glen Eira, can limit what is visible from the street. The planning-permit guide explains the difference between a planning permit and a building permit. A building permit is still required for the work.</p>
        <h2 className="font-display text-[28px] text-[color:var(--ink-black)] mt-10 mb-4">The rest of the house</h2>
        <p>The ground floor often needs work at the same time: the kitchen, the living area, and the way the stair meets them. Drawing that as one project avoids a first floor that does not connect to the way the house is actually used. If the structure or the scheme will not take another floor, a renovation or a knockdown rebuild is the other brief. We say which after we have seen the house.</p>
        <ul className="mt-8 space-y-2">
          <li><Link className="link-under text-[color:var(--ink-black)]" to="/house-extensions-melbourne/">House extensions</Link></li>
          <li><Link className="link-under text-[color:var(--ink-black)]" to="/blog/double-storey-extension-guide/">Double-storey extension guide</Link></li>
          <li><Link className="link-under text-[color:var(--ink-black)]" to="/our-projects/berwick-new-build/">Berwick two-storey new home</Link></li>
          <li><Link className="link-under text-[color:var(--ink-black)]" to="/blog/planning-permits-south-east-melbourne/">Planning permits</Link></li>
        </ul>
        <div className="mt-12">
          <Link to="/contact-us/" className="btn-navy">Talk to us about your house <ArrowUpRight className="h-4 w-4" /></Link>
        </div>
      </div>
    </div>
  );
}

export function OutdoorLivingPage() {
  const path = "/outdoor-living-melbourne/";
  const description = "Decks, alfresco areas and pergolas for Melbourne houses, planned with the indoor rooms they open from.";
  return (
    <div>
      <SEO
        title="Outdoor Living Melbourne | Decks, Alfresco and Pergolas | Apollo Builders"
        description={description}
        path={path}
        image="/images/apollo/endevour-hills-after-1-1024x686.jpg"
        jsonLd={{
          "@context": "https://schema.org",
          "@graph": [
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Services", path: "/services/" },
              { name: "Outdoor living", path },
            ]),
            serviceSchema({ title: "Outdoor living", body: description }),
          ],
        }}
      />
      <PageHero
        eyebrow="Services"
        title="Decks, alfresco and pergolas."
        lede="Outdoor rooms only earn their space when they connect to the kitchen or living area. A deck on its own, with no door that makes sense, is a structure the household walks around."
      />
      <div className="mx-auto max-w-[1080px] px-6 md:px-10 pb-12">
        <div className="frame aspect-[16/9]">
          <OptimizedImage
            src="/images/apollo/endevour-hills-after-1-1024x686.jpg"
            alt="Endeavour Hills full home renovation with new kitchen, bathroom and decked alfresco by Apollo Builders"
          />
        </div>
        <p className="mt-3 text-[14px] text-[color:var(--ink-soft)]">
          Endeavour Hills renovation, including the decked alfresco built with the new kitchen and bathroom.
        </p>
      </div>
      <div className="mx-auto max-w-[720px] px-6 pb-24 text-[color:var(--ink)] text-[17px] leading-[1.75]">
        <h2 className="font-display text-[28px] text-[color:var(--ink-black)] mb-4">What we already build</h2>
        <p>Decks and alfresco areas are part of the residential work described on this site. The Endeavour Hills renovation included a decked alfresco with the new kitchen and bathroom, so the outdoor room was part of the same project as the indoor one. That is the useful version of this work.</p>
        <h2 className="font-display text-[28px] text-[color:var(--ink-black)] mt-10 mb-4">Pergolas</h2>
        <p>A pergola is often asked for in the same breath as a deck. An attached pergola is a different building-permit question from a freestanding one, because it is connected to the house. If you want one, it belongs in the scope from the start, with the deck and the openings, rather than as an afterthought once the doors are in.</p>
        <h2 className="font-display text-[28px] text-[color:var(--ink-black)] mt-10 mb-4">What the drawing has to solve</h2>
        <p>Levels between the inside floor and the garden, where the water goes, how much of the year the space is actually usable, and whether the structure shades the room you just opened up. A covered alfresco on the south side of a Melbourne house behaves differently from one on the north. Those are site questions. They are not a standard package.</p>
        <ul className="mt-8 space-y-2">
          <li><Link className="link-under text-[color:var(--ink-black)]" to="/our-projects/endeavour-hills-renovation/">Endeavour Hills renovation</Link></li>
          <li><Link className="link-under text-[color:var(--ink-black)]" to="/home-renovations-melbourne/">Home renovations</Link></li>
          <li><Link className="link-under text-[color:var(--ink-black)]" to="/house-extensions-melbourne/">House extensions</Link></li>
        </ul>
        <div className="mt-12">
          <Link to="/contact-us/" className="btn-navy">Talk to us about the outdoor room <ArrowUpRight className="h-4 w-4" /></Link>
        </div>
      </div>
    </div>
  );
}

const stages = [
  { h: "Consultation", p: "We visit the site, hear the brief and say whether a renovation, an extension or a new house is the realistic path. The homepage process calls this the initial consultation, and it happens before a quote." },
  { h: "Design", p: "The plan is drawn around the house and the way you need to live in it. On a new home that includes orientation and the rooms. On a renovation it includes what is being kept. Design is not a separate product we sell without the build. It is how the scope becomes something that can be priced." },
  { h: "Permits", p: "Most of this work needs a building permit. A planning permit is extra, and only when the planning scheme requires it: overlays, a second storey, demolition of a protected house, and some larger extensions. The permit guide explains the difference. Permits are a stage of their own. They are not folded into the construction weeks." },
  { h: "Contract", p: "The homepage process describes a fixed-price contract, with the scope written down before we start. Victorian major domestic building work is done under a written contract. The contract guide sets out what that document is for, including variations. Read the contract you are given. This page is not that contract." },
  { h: "Construction", p: "Trades are scheduled and the work proceeds in stages. The homepage process includes a confirmed start and stage-by-stage updates. How long it takes depends on the scope. The time ranges already published on the FAQ are the only ones we use. They are a general guide, not a promise for a house we have not seen." },
  { h: "Handover", p: "The homepage process ends with a final inspection and a handover. You should be walked through what was built, what is outstanding if anything, and how to contact us about it. A handover of a house you have not inspected is not a handover." },
  { h: "Warranty", p: "The homepage process says the handover includes a warranty on finishes. Victorian domestic building law also sets defect obligations, and domestic building insurance applies above the regulator's threshold. The contract is where the detail of a particular job is written. We are not adding a new warranty term on this page." },
];

export function BuildingProcessPage() {
  const path = "/our-building-process/";
  const description = "The stages of a Victorian house build with Apollo Builders: consultation, design, permits, contract, construction, handover and warranty. General, and consistent with the process already published on the homepage.";
  return (
    <div>
      <SEO
        title="Our Building Process | Apollo Builders Melbourne"
        description={description}
        path={path}
        jsonLd={{
          "@context": "https://schema.org",
          "@graph": [
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Our building process", path },
            ]),
            serviceSchema({ title: "Residential building", body: description }),
          ],
        }}
      />
      <PageHero
        eyebrow="How we work"
        title="Our building process."
        lede="A domestic build in Victoria moves through consultation, design, permits, a contract, construction, handover and warranty. The five steps on the homepage are the same sequence, written the way we run a job."
      />
      <div className="mx-auto max-w-[720px] px-6 pb-24 text-[color:var(--ink)] text-[17px] leading-[1.75]">
        <ol className="space-y-10">
          {stages.map((stage, index) => (
            <li key={stage.h}>
              <h2 className="font-display text-[28px] text-[color:var(--ink-black)]">
                {index + 1}. {stage.h}
              </h2>
              <p className="mt-3">{stage.p}</p>
            </li>
          ))}
        </ol>
        <h2 className="font-display text-[28px] text-[color:var(--ink-black)] mt-14 mb-4">The five steps on the homepage</h2>
        <ol className="space-y-4">
          {processSteps.map((step) => (
            <li key={step.n}>
              <span className="text-[color:var(--gold-dark)]">{step.n}</span> {step.title}. {step.body}
            </li>
          ))}
        </ol>
        <p className="mt-8">
          Registered builder details are on the <Link className="link-under text-[color:var(--ink-black)]" to="/about-us/">about page</Link>. {brand.legalName} trading as Apollo Builders.
        </p>
        <div className="mt-10">
          <Link to="/contact-us/" className="btn-navy">Start with a consultation <ArrowUpRight className="h-4 w-4" /></Link>
        </div>
      </div>
    </div>
  );
}

const extraFaqs = [
  {
    q: "Where is Apollo Builders based?",
    a: `The studio is at ${brand.streetAddress}, ${brand.locality} ${brand.regionCode} ${brand.postalCode}. We take residential work across Melbourne's south and south-east.`,
  },
  {
    q: "Who regulates residential builders in Victoria?",
    a: "The Building and Plumbing Commission, which was the Victorian Building Authority until 1 July 2025. Company and practitioner registration numbers are on the about and contact pages.",
  },
  {
    q: "Is Apollo Builders insured?",
    a: `Yes. ${brand.legalName} trading as Apollo Builders holds ${brand.publicLiability}. ${brand.domesticBuildingInsurance}.`,
  },
  {
    q: "Do you publish a price list?",
    a: "No. A fixed-price quote is prepared after the scope is understood. The kitchen cost guide on the blog is a general Melbourne market range, not an Apollo price.",
  },
];

export function FaqPage() {
  const path = "/faq/";
  const all = [...faqs, ...extraFaqs];
  return (
    <div>
      <SEO
        title="FAQs | Apollo Builders Melbourne"
        description="Answers to common questions about starting a project with Apollo Builders, the areas we work in, and how long residential work takes."
        path={path}
        jsonLd={{
          "@context": "https://schema.org",
          "@graph": [
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "FAQs", path },
            ]),
            faqSchema(all),
          ],
        }}
      />
      <PageHero
        eyebrow="FAQs"
        title="Questions homeowners ask."
        lede="These are the questions already answered on the homepage, plus a few practical ones. Timeframes are the same ranges already published. They are a general guide."
      />
      <div className="mx-auto max-w-[800px] px-6 pb-24">
        {all.map((item) => (
          <section key={item.q} className="border-t border-[color:var(--hair)] py-8">
            <h2 className="font-display text-[24px] md:text-[28px] leading-[1.2] text-[color:var(--ink-black)]">{item.q}</h2>
            <p className="mt-4 text-[color:var(--ink)] text-[17px] leading-[1.7]">{item.a}</p>
          </section>
        ))}
        <p className="mt-10 text-[color:var(--ink)]">
          More detail sits in the <Link className="link-under text-[color:var(--ink-black)]" to="/blog/">guides</Link> and on the <Link className="link-under text-[color:var(--ink-black)]" to="/contact-us/">contact page</Link>.
        </p>
      </div>
    </div>
  );
}

export function SuburbsIndex() {
  const merged = { ...suburbData, ...suburbAdditions };
  const items = Object.entries(merged)
    .map(([slug, suburb]) => ({
      slug,
      name: suburb.name,
      council: suburb.council,
      postcode: suburb.postcode,
    }))
    .sort((a, b) => a.name.localeCompare(b.name));

  return (
    <div>
      <SEO
        title="Suburbs we build in | Apollo Builders Melbourne"
        description="Renovations, extensions and new homes in Melbourne's south and south-east. Suburb notes for Bayside, Glen Eira, Kingston, Monash, Greater Dandenong and Casey."
        path="/suburbs/"
        jsonLd={{
          "@context": "https://schema.org",
          "@graph": [
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Suburbs", path: "/suburbs/" },
            ]),
          ],
        }}
      />
      <PageHero
        eyebrow="Where we work"
        title="Suburbs."
        lede="Apollo Builders is based in Clayton and takes houses across Melbourne's south and south-east. Each page names the council, the kind of housing, and only the projects we have actually published."
      />
      <div className="mx-auto max-w-[900px] px-6 pb-24">
        <ul className="border-t border-[color:var(--hair)]">
          {items.map((item) => (
            <li key={item.slug} className="border-b border-[color:var(--hair)]">
              <Link to={`/suburbs/${item.slug}/`} className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-1 py-5">
                <span className="font-display text-[24px] text-[color:var(--ink-black)]">{item.name}</span>
                <span className="text-[14px] text-[color:var(--ink-soft)]">{item.council} · {item.postcode}</span>
              </Link>
            </li>
          ))}
          <li className="border-b border-[color:var(--hair)] py-5">
            <Link to="/builders-clayton/" className="font-display text-[24px] text-[color:var(--ink-black)] link-under">Clayton</Link>
            <p className="text-[14px] text-[color:var(--ink-soft)] mt-1">City of Monash · the studio</p>
          </li>
        </ul>
      </div>
    </div>
  );
}
