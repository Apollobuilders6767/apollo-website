
import HomeRenovationsHero from "./HomeRenovationsHero";
import HomeRenovationsIntro from "./HomeRenovationsIntro";
import RenovationSolutions from "./RenovationSolutions";
import HomeRenovationProcess from "./HomeRenovationProcess";
import MelbourneServiceAreas from "./MelbourneServiceAreas";
import WhyChooseApollo from "./WhyChooseApollo";
import RelatedBuildingServices from "./RelatedBuildingServices";
import HomeRenovationsFAQ from "./HomeRenovationsFAQ";
import HomeRenovationsCTA from "./HomeRenovationsCTA";
import QuoteForm from "@/components/QuoteForm";

import SEO, {
  breadcrumbSchema,
  localBusiness,
  faqSchema,
  serviceSchema,
} from "@/components/SEO";

export default function HomeRenovationsMelbourne() {
  const canonical = "/home-renovations-melbourne/";

  // Frequently Asked Questions
  // Used in both the FAQ section and SEO structured data.
  const faqs = [
    {
      q: "How much does a home renovation cost in Melbourne?",
      a: "The cost depends on the size of the property, structural changes, materials, finishes and scope of construction. A detailed project assessment is required before an accurate price can be established.",
    },
    {
      q: "How long does a home renovation take?",
      a: "Project duration varies depending on the scope and complexity of the renovation. Larger renovations naturally require more planning and construction time.",
    },
    {
      q: "Can I renovate my entire house?",
      a: "Yes. A whole-home renovation can combine multiple areas and construction requirements into one coordinated project.",
    },
    {
      q: "Can I renovate and extend my home at the same time?",
      a: "Yes. Combining renovation and extension works can be an effective way to improve both the existing areas and overall footprint of a property.",
    },
    {
      q: "Do you work in Melbourne's south-east?",
      a: "Apollo Builders' existing portfolio includes projects across Melbourne's south and south-east, including Bentleigh East, Endeavour Hills and other surrounding areas.",
    },
  ];

  // SEO Structured Data
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      breadcrumbSchema([
        {
          name: "Home",
          path: "/",
        },
        {
          name: "Home Renovations Melbourne",
          path: canonical,
        },
      ]),
      localBusiness(),
      serviceSchema({
        title: "Home renovations",
        body: "Complete home renovations for Melbourne houses, including kitchens, bathrooms, living areas and whole-home work.",
      }),
      faqSchema(faqs),
    ],
  };

  // Home Renovation Services
  const renovationServices = [
    "Kitchen renovations",
    "Bathroom renovations",
    "Living area renovations",
    "Open-plan transformations",
    "Internal alterations",
    "Flooring and finishes",
    "Outdoor living areas",
    "Alfresco spaces",
    "Structural changes",
    "Whole-home renovations",
  ];

  // Renovation Benefits
  const renovationBenefits = [
    "Create a larger kitchen",
    "Connect the kitchen and living areas",
    "Improve natural light",
    "Create better storage",
    "Modernise bathrooms",
    "Improve the relationship between indoor and outdoor spaces",
    "Reconfigure unsuitable rooms",
    "Update outdated finishes",
    "Create more functional living areas",
  ];

  // Home Renovation Process
  const process = [
    {
      title: "1. Initial consultation",
      text: "We begin by understanding your property, your goals and what you want to achieve.",
    },
    {
      title: "2. Understanding the project",
      text: "The existing property and proposed renovation are considered so the project can be approached realistically.",
    },
    {
      title: "3. Planning and design",
      text: "The proposed works are developed around your requirements and the property.",
    },
    {
      title: "4. Construction",
      text: "Once the project is ready to proceed, construction begins with the focus on quality workmanship and careful coordination.",
    },
    {
      title: "5. Completion",
      text: "The final stage is about completing the project and delivering a home that is ready for you to enjoy.",
    },
  ];

  // Melbourne Service Areas
  const areas = [
    "Bentleigh East",
    "Endeavour Hills",
    "Berwick",
    "Clyde",
    "Bentleigh",
    "Cheltenham",
  ];

  // Why Choose Apollo Builders
  const reasons = [
    "Quality craftsmanship",
    "Thoughtful design",
    "Practical spaces",
    "Clear communication",
    "Detailed project planning",
    "Individual project requirements",
    "Complete renovation solutions",
  ];

  return (
    <div data-testid="home-renovations-melbourne-page">
      {/* SEO Metadata and Structured Data */}
      <SEO
        title="Home Renovations Melbourne | Apollo Builders"
        description="Home renovations in Melbourne with Apollo Builders. Fixed-price quotes for whole-home renovations, kitchens, bathrooms and layout changes across the south-east."
        path={canonical}
        jsonLd={jsonLd}
      />

      {/* Section 01: Hero */}
      <HomeRenovationsHero />

      <QuoteForm
        formName="home-renovations-melbourne"
        defaultProject="Renovation"
        inline
      />

      {/* Section 02: Complete Home Renovations */}
      <HomeRenovationsIntro
        renovationServices={renovationServices}
      />

      {/* Section 03: Renovation Solutions */}
      <RenovationSolutions
        renovationBenefits={renovationBenefits}
      />

      {/* Section 04: Home Renovation Process */}
      <HomeRenovationProcess process={process} />

      {/* Section 05: Melbourne Service Areas */}
      <MelbourneServiceAreas areas={areas} />

      {/* Section 06: Why Choose Apollo Builders */}
      <WhyChooseApollo reasons={reasons} />

      {/* Section 07: Related Building Services */}
      <RelatedBuildingServices />

      <section className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14 py-20 md:py-28">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-4">
            <div className="tracking-eyebrow text-[color:var(--gold-dark)]">Staying put</div>
            <h2 className="font-display text-[30px] md:text-[42px] leading-[1.05] tracking-[-0.02em] text-[color:var(--ink-black)] mt-4">
              Renovating instead of moving.
            </h2>
          </div>
          <div className="md:col-span-8 text-[color:var(--ink)] text-[16px] md:text-[18px] leading-[1.7]">
            <p>
              For many Melbourne households, a renovation is the practical way to get a home that fits, without leaving the suburb, the school or the street. A full renovation can open a tired plan, replace a kitchen and bathroom, and add the outdoor room the house never had.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Stay in the suburb you already chose",
                "Replan living areas instead of adapting to a new house",
                "Replace dated kitchens, bathrooms and the connection to the garden",
                "One builder coordinating design, permits, trades and handover",
              ].map((item) => (
                <li key={item} className="flex gap-3"><span className="text-[color:var(--gold)]">—</span>{item}</li>
              ))}
            </ul>
            <p className="mt-6">
              Where the existing house cannot take the brief — very low ceilings, a plan that would need most of the structure rebuilt, or a block that suits a new home — a knockdown rebuild is the other path. Apollo Builders does both, and the first conversation is about which one the property actually supports.
            </p>
          </div>
        </div>
      </section>

      {/* Section 08: Frequently Asked Questions */}
      <HomeRenovationsFAQ faqs={faqs} />

      {/* Section 09: Final Renovation CTA */}
      <HomeRenovationsCTA />
    </div>
  );
}
