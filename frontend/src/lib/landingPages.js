export const ADS_LANDING_PATHS = [
  "/home-renovations-melbourne",
  "/kitchen-renovations",
  "/bathroom-renovations",
  "/new-home-builds",
  "/knock-down-rebuild-melbourne",
  "/house-extensions-melbourne",
];

export function isAdsLandingPath(pathname = "") {
  const path = pathname.replace(/\/+$/, "") || "/";
  return ADS_LANDING_PATHS.includes(path);
}

export function scrollToQuoteForm(event) {
  const form = document.getElementById("quote-form");
  if (!form) return false;
  if (event) event.preventDefault();
  form.scrollIntoView({ behavior: "smooth", block: "start" });
  const firstField = form.querySelector("input[name='name']");
  if (firstField) firstField.focus({ preventScroll: true });
  return true;
}
