import { scrollToQuoteForm } from "@/lib/landingPages";

export default function QuoteAnchor({ className, children, testId }) {
  return (
    <a
      href="#quote-form"
      data-testid={testId}
      className={className}
      onClick={scrollToQuoteForm}
    >
      {children}
    </a>
  );
}
