import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { captureAttribution } from "@/lib/attribution";

/**
 * Analytics
 *
 * GTM-TR8L5JXX is installed once in public/index.html (head snippet plus
 * the noscript iframe). This component must not inject that container again.
 *
 * Because the app is a single-page router, GTM's first load only sees the
 * landing URL. On every route change we push:
 *   { event: 'page_view', page_path, page_title }
 * The push is deferred so react-helmet has written the new document title.
 *
 * GA4 is already loaded by GTM-TR8L5JXX. A production trace of that container
 * requested gtag.js for G-2K7DLZLZQD (GA4) and AW-17785462385 (Google Ads).
 * A second gtag.js from REACT_APP_GA4_ID would count the same visit twice,
 * so this file only pushes dataLayer events for GTM to forward.
 * Phone and email clicks are delegated from the document so every tel: and
 * mailto: link is covered, including ones rendered later.
 */
export default function Analytics() {
  const { pathname, search } = useLocation();

  useEffect(() => {
    captureAttribution(search);
    // Drop the raw-HTML fallback tags once Helmet has written the route tags,
    // so crawlers that run JavaScript don't see two titles.
    const timer = window.setTimeout(() => {
      document.querySelectorAll("[data-apollo-fallback]").forEach((node) => node.remove());
    }, 0);
    return () => window.clearTimeout(timer);
  }, [search, pathname]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const page_path = `${pathname}${search}` || "/";
      const page_title = document.title || "Apollo Builders";
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: "page_view",
        page_path,
        page_title,
        page_location: window.location.href,
      });
    }, 0);
    return () => window.clearTimeout(timer);
  }, [pathname, search]);

  useEffect(() => {
    function onClick(event) {
      const anchor = event.target?.closest?.("a[href]");
      if (!anchor) return;
      const href = anchor.getAttribute("href") || "";
      const lower = href.toLowerCase();
      window.dataLayer = window.dataLayer || [];
      if (lower.startsWith("tel:")) {
        window.dataLayer.push({ event: "phone_click", link_url: href });
      } else if (lower.startsWith("mailto:")) {
        window.dataLayer.push({ event: "email_click", link_url: href });
      } else if (
        lower.includes("/contact-us") ||
        lower.includes("/renovation-quote") ||
        lower.includes("/consult")
      ) {
        window.dataLayer.push({ event: "quote_click", link_url: href });
      }
    }
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}
