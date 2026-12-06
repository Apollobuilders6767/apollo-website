import { Link, useParams } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { MaskLines } from "@/components/Reveal";
import SEO, { breadcrumbSchema } from "@/components/SEO";
import OptimizedImage from "@/components/OptimizedImage";
import NotFound from "@/pages/NotFound";
import { blogPosts } from "@/lib/blogPosts";
import { resourceArticles, suburbData } from "@/lib/seoContent";
import { suburbAdditions } from "@/lib/suburbAdditions";

const movedDate = "2026-12-06";

function articleRecord(slug) {
  if (blogPosts[slug]) return blogPosts[slug];
  const legacy = resourceArticles[slug];
  if (!legacy) return null;
  return {
    ...legacy,
    datePublished: movedDate,
    dateModified: movedDate,
    links: [
      { to: "/contact-us/", label: "Contact Apollo Builders" },
      { to: "/services/", label: "Services" },
      { to: "/our-projects/", label: "Projects" },
    ],
  };
}

export function allArticles() {
  const slugs = [...Object.keys(blogPosts), ...Object.keys(resourceArticles)];
  return slugs.map((slug) => articleRecord(slug));
}

function suburbLinks() {
  const merged = { ...suburbData, ...suburbAdditions };
  return Object.entries(merged).map(([slug, suburb]) => ({
    slug,
    name: suburb.name,
  }));
}

export function BlogIndex() {
  const articles = allArticles();
  return (
    <div data-testid="blog-page">
      <SEO
        title="Homeowner guides — Apollo Builders Melbourne"
        description="Guides for Melbourne homeowners on renovations, extensions, planning permits, building contracts and choosing a registered builder."
        path="/blog/"
        jsonLd={{
          "@context": "https://schema.org",
          "@graph": [
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Guides", path: "/blog/" },
            ]),
          ],
        }}
      />
      <section className="pt-16 md:pt-24 pb-16 md:pb-20 mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div className="tracking-eyebrow text-[color:var(--gold-dark)]">Guides</div>
        <h1 className="font-display text-[40px] md:text-[64px] lg:text-[80px] leading-[0.96] tracking-[-0.03em] text-[color:var(--ink-black)] mt-5 max-w-[16ch]">
          <MaskLines lines={["Notes for Melbourne homeowners."]} />
        </h1>
        <p className="mt-8 max-w-2xl text-[color:var(--ink)] text-[16px] md:text-[18px] leading-[1.7]">
          Practical guides on renovating, extending, permits and contracts. Older articles that used to live under Resources are here as well. Nothing on this page is a quote for your house.
        </p>
      </section>
      <section className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14 pb-24 md:pb-32">
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
          {articles.map((article) => (
            <li key={article.slug} className="border-t border-[color:var(--hair)] pt-8">
              <Link to={`/blog/${article.slug}/`} className="group block">
                <div className="frame aspect-[16/10]">
                  <OptimizedImage src={article.image} alt={article.alt} loading="lazy" />
                </div>
                <h2 className="font-display text-[24px] md:text-[30px] leading-[1.15] tracking-[-0.01em] text-[color:var(--ink-black)] mt-6">
                  {article.title}
                </h2>
                <p className="text-[color:var(--ink-soft)] mt-3">{article.excerpt}</p>
                <div className="mt-6 text-[11px] tracking-[0.22em] uppercase text-[color:var(--gold-dark)] font-semibold inline-flex items-center gap-2">
                  Read <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export default function BlogPost() {
  const { slug } = useParams();
  const article = articleRecord(slug);
  if (!article) return <NotFound />;

  const path = `/blog/${article.slug}/`;
  const related = allArticles().filter((item) => item.slug !== article.slug).slice(0, 3);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: article.title,
        description: article.excerpt,
        image: `https://www.apollobuilders.com.au${article.image}`,
        datePublished: article.datePublished,
        dateModified: article.dateModified,
        author: { "@type": "Organization", name: "Apollo Builders", url: "https://www.apollobuilders.com.au/" },
        publisher: { "@type": "Organization", name: "Apollo Builders", url: "https://www.apollobuilders.com.au/" },
        mainEntityOfPage: `https://www.apollobuilders.com.au${path}`,
      },
      breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Guides", path: "/blog/" },
        { name: article.title, path },
      ]),
    ],
  };

  return (
    <div data-testid={`blog-${article.slug}`}>
      <SEO
        title={`${article.title} | Apollo Builders`}
        description={article.excerpt}
        path={path}
        image={article.image}
        jsonLd={jsonLd}
      />
      <article className="pt-16 md:pt-24 pb-24 md:pb-32">
        <header className="mx-auto max-w-[1080px] px-6 md:px-10">
          <nav aria-label="Breadcrumb" className="tracking-eyebrow text-[color:var(--gold-dark)]">
            <Link to="/" className="link-under">Home</Link>
            <span className="mx-2 opacity-40">/</span>
            <Link to="/blog/" className="link-under">Guides</Link>
          </nav>
          <h1 className="font-display text-[34px] md:text-[52px] lg:text-[64px] leading-[1] tracking-[-0.025em] text-[color:var(--ink-black)] mt-5 max-w-[22ch]">
            {article.title}
          </h1>
          <p className="mt-6 text-[14px] text-[color:var(--ink-soft)]">
            Apollo Builders · {article.datePublished}
          </p>
          <p className="mt-6 max-w-2xl text-[color:var(--ink)] text-[17px] md:text-[19px] leading-[1.65]">{article.excerpt}</p>
        </header>
        <div className="mx-auto max-w-[1080px] px-6 md:px-10 py-12">
          <div className="frame aspect-[16/9]">
            <OptimizedImage src={article.image} alt={article.alt} />
          </div>
        </div>
        <div className="mx-auto max-w-[720px] px-6 md:px-0 text-[color:var(--ink)] text-[17px] leading-[1.75]">
          {article.body.map((section) => (
            <section key={section.h} className="mb-10">
              <h2 className="font-display text-[24px] md:text-[28px] leading-[1.2] tracking-[-0.015em] text-[color:var(--ink-black)] mt-8 mb-4">
                {section.h}
              </h2>
              <p>{section.p}</p>
            </section>
          ))}
          {article.links?.length > 0 && (
            <div className="mt-10">
              <h2 className="font-display text-[24px] text-[color:var(--ink-black)]">Related pages</h2>
              <ul className="mt-4 space-y-2">
                {article.links.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className="link-under text-[color:var(--ink-black)]">{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="mt-14 pt-10 border-t border-[color:var(--hair)]">
            <p className="text-[15px] text-[color:var(--ink-soft)] mb-6">
              If you want this looked at against your own house, start with a conversation. A guide is not a quote.
            </p>
            <Link to="/contact-us/" className="btn-navy">
              Contact Apollo Builders <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
            </Link>
          </div>
          <div className="mt-14">
            <h2 className="font-display text-[24px] text-[color:var(--ink-black)]">More guides</h2>
            <ul className="mt-4 space-y-2">
              {related.map((item) => (
                <li key={item.slug}>
                  <Link to={`/blog/${item.slug}/`} className="link-under text-[color:var(--ink-black)]">{item.title}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-14">
            <h2 className="font-display text-[24px] text-[color:var(--ink-black)]">Suburbs</h2>
            <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-[14px]">
              {suburbLinks().map((suburb) => (
                <li key={suburb.slug}>
                  <Link to={`/suburbs/${suburb.slug}/`} className="link-under text-[color:var(--ink-black)]">{suburb.name}</Link>
                </li>
              ))}
              <li>
                <Link to="/builders-clayton/" className="link-under text-[color:var(--ink-black)]">Clayton</Link>
              </li>
            </ul>
          </div>
        </div>
      </article>
    </div>
  );
}
