import { Facebook, Instagram } from "lucide-react";
import { brand } from "@/lib/data";

const socials = [
  {
    href: brand.facebookUrl,
    label: "Apollo Builders on Facebook",
    testId: "social-facebook",
    Icon: Facebook,
  },
  {
    href: brand.instagramUrl,
    label: "Apollo Builders on Instagram",
    testId: "social-instagram",
    Icon: Instagram,
  },
];

export default function SocialLinks({
  className = "",
  iconClassName = "h-4 w-4",
  linkClassName = "",
  showLabels = false,
}) {
  return (
    <ul className={`flex items-center gap-3 shrink-0 ${className}`.trim()} aria-label="Apollo Builders social profiles">
      {socials.map(({ href, label, testId, Icon }) => (
        <li key={href}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            data-testid={testId}
            className={`inline-flex items-center gap-2 ${linkClassName}`.trim()}
          >
            <Icon className={iconClassName} strokeWidth={1.5} aria-hidden="true" />
            {showLabels ? <span>{label.replace("Apollo Builders on ", "")}</span> : null}
          </a>
        </li>
      ))}
    </ul>
  );
}
