import { lazy, Suspense, useEffect } from "react";
import "@/App.css";

import {
  BrowserRouter,
  StaticRouter,
  Routes,
  Route,
  useLocation,
  Navigate,
  useParams,
} from "react-router-dom";

import Lenis from "lenis";
import { HelmetProvider } from "react-helmet-async";

import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

import Home from "@/pages/Home";
import NotFound from "@/pages/NotFound";

// Home stays in the first bundle. Every other route loads when it is opened.
// Suspense sits inside the lazy page, not around the whole app, so the
// prerendered homepage can hydrate without React's server suspense markers.
function lazyPage(importer) {
  const Page = lazy(importer);
  return function SuspendedPage(props) {
    return (
      <Suspense fallback={<div className="min-h-screen bg-[color:var(--paper)]" />}>
        <Page {...props} />
      </Suspense>
    );
  };
}

const About = lazyPage(() => import("@/pages/About"));
const Services = lazyPage(() => import("@/pages/Services"));
const ServicePage = lazyPage(() => import("@/pages/ServicePage"));
const Contact = lazyPage(() => import("@/pages/Contact"));
const Suburb = lazyPage(() => import("@/pages/Suburb"));
const BlogPost = lazyPage(() => import("@/pages/Blog"));
const BlogIndex = lazyPage(() =>
  import("@/pages/Blog").then((m) => ({ default: m.BlogIndex }))
);
const SecondStoreyPage = lazyPage(() =>
  import("@/pages/SitePages").then((m) => ({ default: m.SecondStoreyPage }))
);
const OutdoorLivingPage = lazyPage(() =>
  import("@/pages/SitePages").then((m) => ({ default: m.OutdoorLivingPage }))
);
const BuildingProcessPage = lazyPage(() =>
  import("@/pages/SitePages").then((m) => ({ default: m.BuildingProcessPage }))
);
const FaqPage = lazyPage(() =>
  import("@/pages/SitePages").then((m) => ({ default: m.FaqPage }))
);
const SuburbsIndex = lazyPage(() =>
  import("@/pages/SitePages").then((m) => ({ default: m.SuburbsIndex }))
);
const Projects = lazyPage(() => import("@/pages/Projects"));
const ProjectDetail = lazyPage(() => import("@/pages/ProjectDetail"));
const KitchenLanding = lazyPage(() => import("@/pages/KitchenLanding"));
const RenovationQuote = lazyPage(() => import("@/pages/RenovationQuote"));
const Consult = lazyPage(() => import("@/pages/Consult"));
const BurntByBuilders = lazyPage(() => import("@/pages/BurntByBuilders"));
const ThankYou = lazyPage(() => import("@/pages/ThankYou"));
const Legal = lazyPage(() => import("@/pages/Legal"));
const BuildersClayton = lazyPage(() => import("@/pages/BuildersClayton"));
const MelbourneHomeBuilders = lazyPage(() => import("@/pages/MelbourneHomeBuilders"));
const HomeRenovationsMelbourne = lazyPage(() => import("@/pages/Home Renovations page"));
const HouseExtensionsMelbourne = lazyPage(() => import("./pages/HouseExtensionsPage"));
const CustomHomeBuildersMelbourne = lazyPage(() => import("@/pages/CustomHomeBuildersMelbourne"));
const NewHomeBuildersMelbourne = lazyPage(() => import("@/pages/NewHomeBuildersPage"));
const BathroomRenovationsPage = lazyPage(() => import("@/pages/BathroomRenovationsPage"));
const KitchenRenovationsPage = lazyPage(() => import("@/pages/KitchenRenovationsPage"));
const KnockDownRebuildMelbourne = lazyPage(() => import("@/pages/KnockDownRebuildMelbourne"));
const DesignBuildMelbourne = lazyPage(() => import("@/pages/DesignBuildMelbourne"));

import TrailingSlashRedirect from "@/components/TrailingSlashRedirect";
import { servicePath } from "@/lib/data";
import Analytics from "@/components/Analytics";
import StickyCallBar from "@/components/StickyCallBar";
import { Toaster } from "sonner";

function ScrollTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "instant",
    });
    const hero = document.getElementById("static-hero");
    if (hero && pathname !== "/") hero.remove();
  }, [pathname]);

  return null;
}

function SmoothScroll({ children }) {
  useEffect(() => {
    const prefersReduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduce) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => 1 - Math.pow(1 - t, 3),
      smoothWheel: true,
      wheelMultiplier: 0.9,
    });

    let rafId;

    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return children;
}

// Legacy nested services URL â†’ flat top-level URL
function ServiceSlugRedirect() {
  const { slug } = useParams();

  return <Navigate to={servicePath(slug)} replace />;
}

function ResourceToBlog() {
  const { slug } = useParams();
  return <Navigate to={`/blog/${slug}/`} replace />;
}

function App({ helmetContext, location } = {}) {
  if (location) {
    HelmetProvider.canUseDOM = false;
  }
  const routed = (
    <>
          <TrailingSlashRedirect />
          <Analytics />

          <SmoothScroll>
            <ScrollTop />

            <a href="#main" className="skip-nav">
              Skip to main content
            </a>

            <Nav />

            <main id="main">
              <Routes>
                {/* Main canonical pages */}
                <Route path="/" element={<Home />} />
                <Route path="/about-us" element={<About />} />
                <Route path="/services" element={<Services />} />

                {/* Existing service pages */}
                <Route
                  path="/new-home-builds"
                  element={<ServicePage />}
                />

                <Route
                  path="/home-renovations"
                  element={<Navigate to="/home-renovations-melbourne/" replace />}
                />

              <Route
                path="/bathroom-renovations"
                element={<BathroomRenovationsPage />}
              />

              <Route
                path="/kitchen-renovations"
                element={<KitchenRenovationsPage />}
              />

                <Route
                  path="/contact-us"
                  element={<Contact />}
                />

                {/* Project pages */}
                <Route
                  path="/our-projects"
                  element={<Projects />}
                />

                <Route
                  path="/our-projects/endevour-hills-renovation"
                  element={<Navigate to="/our-projects/endeavour-hills-renovation/" replace />}
                />

                <Route
                  path="/our-projects/:slug"
                  element={<ProjectDetail />}
                />

                {/* Conversion landing pages */}
                <Route
                  path="/kitchen-renovation-landing"
                  element={<KitchenLanding />}
                />

                <Route
                  path="/renovation-quote"
                  element={<RenovationQuote />}
                />

                <Route
                  path="/consult"
                  element={<Consult />}
                />

                <Route
                  path="/burnt-by-builders"
                  element={<BurntByBuilders />}
                />

                <Route
                  path="/thank-you"
                  element={<ThankYou variant="quote" />}
                />

                <Route
                  path="/thanks"
                  element={<ThankYou variant="consult" />}
                />

                {/* Melbourne Home Builders SEO page */}
                <Route
                  path="/melbourne-home-builders"
                  element={<MelbourneHomeBuilders />}
                />

                {/* New Melbourne SEO landing pages */}
                <Route
                  path="/home-renovations-melbourne"
                  element={<HomeRenovationsMelbourne />}
                />

                <Route
                  path="/house-extensions-melbourne"
                  element={<HouseExtensionsMelbourne />}
                />

                <Route
                  path="/custom-home-builders-melbourne"
                  element={<CustomHomeBuildersMelbourne />}
                />

                <Route
                  path="/new-home-builders-melbourne"
                  element={<NewHomeBuildersMelbourne />}
                />

                <Route
                  path="/knock-down-rebuild-melbourne"
                  element={<KnockDownRebuildMelbourne />}
                />

                {/* Design & Build Melbourne - NEW canonical URL */}
                <Route
                  path="/design-build-melbourne"
                  element={<DesignBuildMelbourne />}
                />

                {/* OLD Design & Build URL â†’ NEW URL */}
                <Route
                  path="/design-build-builders-melbourne"
                  element={
                    <Navigate
                      to="/design-build-melbourne/"
                      replace
                    />
                  }
                />

                {/* SEO / resource pages */}
                <Route
                  path="/suburbs"
                  element={<SuburbsIndex />}
                />

                <Route
                  path="/suburbs/:slug"
                  element={<Suburb />}
                />

                <Route
                  path="/blog"
                  element={<BlogIndex />}
                />

                <Route
                  path="/blog/:slug"
                  element={<BlogPost />}
                />

                <Route
                  path="/faq"
                  element={<FaqPage />}
                />

                <Route
                  path="/second-storey-extensions-melbourne"
                  element={<SecondStoreyPage />}
                />

                <Route
                  path="/outdoor-living-melbourne"
                  element={<OutdoorLivingPage />}
                />

                <Route
                  path="/our-building-process"
                  element={<BuildingProcessPage />}
                />

                <Route
                  path="/resources"
                  element={<Navigate to="/blog/" replace />}
                />

                <Route
                  path="/resources/:slug"
                  element={<ResourceToBlog />}
                />

                {/* Location SEO landing page */}
                <Route
                  path="/builders-clayton"
                  element={<BuildersClayton />}
                />

                {/* Legal pages */}
                <Route
                  path="/privacy-policy"
                  element={<Legal />}
                />

                <Route
                  path="/cookie-policy"
                  element={<Legal />}
                />

                <Route
                  path="/terms-of-use"
                  element={<Legal />}
                />

                {/* Legacy redirects */}
                <Route
                  path="/about"
                  element={
                    <Navigate
                      to="/about-us/"
                      replace
                    />
                  }
                />

                <Route
                  path="/contact"
                  element={
                    <Navigate
                      to="/contact-us/"
                      replace
                    />
                  }
                />

                <Route
                  path="/services/:slug"
                  element={<ServiceSlugRedirect />}
                />

                {/* 404 */}
                <Route
                  path="*"
                  element={<NotFound />}
                />
              </Routes>
            </main>
            <Footer />
            <StickyCallBar />

            <Toaster
              position="bottom-right"
              theme="light"
            />
          </SmoothScroll>
    </>
  );
  const basename = process.env.PUBLIC_URL || "/";
  return (
    <div className="App grain pb-14 lg:pb-0">
      <HelmetProvider context={helmetContext}>
        {location ? (
          <StaticRouter location={location} basename={basename}>
            {routed}
          </StaticRouter>
        ) : (
          <BrowserRouter basename={basename}>{routed}</BrowserRouter>
        )}
      </HelmetProvider>
    </div>
  );
}

export default App;