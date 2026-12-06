import Link from "next/link";
import { STUDIO_CONFIG, buildStudioWhatsAppUrl } from "@/lib/studioConfig";

const WHATSAPP_URL = buildStudioWhatsAppUrl(
  "Hello AUTOHAUS STUDIO, I would like to enquire about your services."
);

const NAVIGATION_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Our Work", href: "#our-work" },
  { label: "About", href: "#about" },
  { label: "Book Experience", href: "#book" },
] as const;

const SERVICE_LINKS = [
  { label: "Paint Protection Film (PPF)", href: "#services" },
  { label: "Ceramic Coating", href: "#services" },
  { label: "Premium Detailing", href: "#services" },
  { label: "Bespoke Modifications", href: "#services" },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-black/[0.08] bg-[#F5F5F7] px-6 pt-16 pb-12 text-[#1D1D1F] sm:px-10 sm:pt-20">
      <h2 className="sr-only">Footer</h2>
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link
              href="#home"
              className="text-xs font-semibold tracking-[0.22em] text-[#1D1D1F] transition-opacity duration-200 hover:opacity-70 sm:text-sm"
            >
              AUTOHAUS STUDIO
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#6E6E73]">
              A minimalist automotive detailing, protection, and bespoke
              modification studio dedicated to enduring craftsmanship.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={STUDIO_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center justify-center rounded-full border border-black/[0.12] bg-white px-4 text-xs font-medium text-[#1D1D1F] transition-colors duration-200 hover:border-[#1D1D1F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D1D1F]"
              >
                Instagram
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center justify-center rounded-full bg-[#1D1D1F] px-4 text-xs font-medium text-[#F5F5F7] transition-colors duration-200 hover:bg-[#333336] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D1D1F]"
              >
                WhatsApp
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-[#6E6E73]">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NAVIGATION_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-sm text-[#1D1D1F]/80 transition-colors duration-200 hover:text-[#1D1D1F]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-[#6E6E73]">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5">
              {SERVICE_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-sm text-[#1D1D1F]/80 transition-colors duration-200 hover:text-[#1D1D1F]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Placeholders Column */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-[#6E6E73]">
              Studio Contact
            </h3>
            <address className="mt-4 space-y-2.5 not-italic text-sm text-[#6E6E73]">
              <p className="text-[#1D1D1F]">{STUDIO_CONFIG.addressLine}</p>
              <p>
                <a
                  href={STUDIO_CONFIG.phoneHref}
                  className="text-[#1D1D1F]/80 transition-colors duration-200 hover:text-[#1D1D1F]"
                >
                  {STUDIO_CONFIG.phoneDisplay}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${STUDIO_CONFIG.email}`}
                  className="text-[#1D1D1F]/80 transition-colors duration-200 hover:text-[#1D1D1F]"
                >
                  {STUDIO_CONFIG.email}
                </a>
              </p>
              <p>{STUDIO_CONFIG.hours}</p>
            </address>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-black/[0.08] pt-8 text-xs text-[#6E6E73] sm:flex-row sm:items-center">
          <p>&copy; 2026 AUTOHAUS STUDIO. All rights reserved.</p>
          <Link
            href="#home"
            className="inline-flex items-center gap-1.5 font-medium text-[#1D1D1F]/80 transition-colors duration-200 hover:text-[#1D1D1F]"
          >
            <span>Back to top</span>
            <svg
              aria-hidden="true"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              className="h-3.5 w-3.5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M8 12.5v-9m0 0L4.5 7M8 3.5 11.5 7"
              />
            </svg>
          </Link>
        </div>
      </div>
    </footer>
  );
}
