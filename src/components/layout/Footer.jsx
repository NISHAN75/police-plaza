
import { Building2, Facebook, Linkedin, Youtube } from "lucide-react";
import { Link } from "react-router-dom";
import {
    copyrightYear,
    emailAddresses,
    navLinks,
    phoneNumbers,
    socialLinks,
    tagline,
} from "../../data/siteData.js";
import Container from "../ui/Container.jsx";

const socialIcons = {
  Facebook,
  LinkedIn: Linkedin,
  YouTube: Youtube,
};

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <Container className="grid gap-10 py-12 md:grid-cols-2 md:py-14 lg:grid-cols-[1.1fr_1.2fr_1fr] lg:gap-12">
        <div>
          <Link
            to="/"
            className="inline-flex items-center gap-2.5"
            aria-label="Police Plaza Sreenagar, Munshigonj home"
          >
            <Building2
              aria-hidden="true"
              className="h-8 w-8 text-gold"
              strokeWidth={1.7}
            />
            <span className="font-heading text-lg font-bold tracking-[0.08em]">
              Police Plaza Sreenagar, Munshigonj
            </span>
          </Link>

          <p className="mt-4 max-w-xs text-sm leading-6 text-white/65">
            A destination for business, shopping, and a more connected community.
          </p>
        </div>

        <div>
          <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.15em] text-gold-light">
            Explore
          </h2>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-x-5 gap-y-3"
          >
            {navLinks.map(({ label, to }) => (
              <Link
                key={label}
                to={to}
                className="text-sm text-white/75 transition-colors hover:text-gold-light"
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>

        <div>
          <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.15em] text-gold-light">
            Contact
          </h2>

          <div className="flex flex-col items-start gap-2 text-sm text-white/75">
            {phoneNumbers.map((number) => (
              <a
                key={number}
                href={`tel:${number.replace(/[^+\d]/g, "")}`}
                className="hover:text-gold-light"
              >
                {number}
              </a>
            ))}

            {emailAddresses.map((address) => (
              <a
                key={address}
                href={`mailto:${address}`}
                className="hover:text-gold-light"
              >
                {address}
              </a>
            ))}
          </div>

          <div className="mt-5 flex gap-2.5">
            {socialLinks.map(({ label, href }) => {
              const Icon = socialIcons[label];

              if (!Icon) return null;

              return (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/30 text-white/80 transition-colors hover:border-gold hover:text-gold-light"
                >
                  <Icon aria-hidden="true" size={16} />
                </a>
              );
            })}
          </div>
        </div>
      </Container>

      <div className="border-t border-gold/50">
        <Container className="flex flex-col gap-2 py-4 text-xs text-white/65 sm:flex-row sm:items-center sm:justify-between">
          <p>© {copyrightYear} Police Plaza Sreenagar, Munshigonj. All rights reserved.</p>
          <p className="font-heading text-sm italic text-gold-light">
            {tagline}
          </p>
        </Container>
      </div>
    </footer>
  );
}
