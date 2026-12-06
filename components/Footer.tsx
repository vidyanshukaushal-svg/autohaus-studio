import Link from "next/link";
import { STUDIO_CONFIG, buildStudioWhatsAppUrl } from "@/lib/studioConfig";

const WHATSAPP_URL = buildStudioWhatsAppUrl(
  `Hello ${STUDIO_CONFIG.brandName}, I would like to enquire about your services.`
);

export function Footer() {
  const { contact } = STUDIO_CONFIG;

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
              {STUDIO_CONFIG.brandName}
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#6E6E73]">
              {STUDIO_CONFIG.footer.description}
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={contact.instagramUrl}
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
              {STUDIO_CONFIG.navLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-sm text-[#1D1D1F]/80 transition-colors duration-200 hover:text-[#1D1D1F]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="#book"
                  className="text-sm text-[#1D1D1F]/80 transition-colors duration-200 hover:text-[#1D1D1F]"
                >
                  Book Experience
                </Link>
              </li>
            </ul>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-[#6E6E73]">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5">
              {STUDIO_CONFIG.services.map((service) => (
                <li key={service.id}>
                  <Link
                    href="#services"
                    className="text-sm text-[#1D1D1F]/80 transition-colors duration-200 hover:text-[#1D1D1F]"
                  >
                    {service.title}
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
              <p className="text-[#1D1D1F]">{contact.addressLine}</p>
              <p>{contact.cityRegion}</p>
              <p>
                <a
                  href={contact.phoneHref}
                  className="text-[#1D1D1F]/80 transition-colors duration-200 hover:text-[#1D1D1F]"
                >
                  {contact.phoneDisplay}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${contact.email}`}
                  className="text-[#1D1D1F]/80 transition-colors duration-200 hover:text-[#1D1D1F]"
                >
                  {contact.email}
                </a>
              </p>
              <p>{contact.hoursSummary}</p>
            </address>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-black/[0.08] pt-8 text-xs text-[#6E6E73] sm:flex-row sm:items-center">
          <p>
            &copy; {STUDIO_CONFIG.copyrightYear} {STUDIO_CONFIG.brandName}. All
            rights reserved.
          </p>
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
