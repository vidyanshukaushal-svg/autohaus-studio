import { STUDIO_CONFIG, buildStudioWhatsAppUrl } from "@/lib/studioConfig";

const WHATSAPP_LOCATION_URL = buildStudioWhatsAppUrl(
  "Hello AUTOHAUS STUDIO, I would like to schedule a studio visit."
);

export function LocationSection() {
  const { location, contact } = STUDIO_CONFIG;

  return (
    <section
      id="location"
      aria-labelledby="location-heading"
      className="border-t border-black/[0.08] bg-[#F5F5F7] px-6 py-24 sm:px-10 sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.24em] text-[#6E6E73]">
            {location.eyebrow}
          </p>
          <h2
            id="location-heading"
            className="mt-4 text-3xl font-semibold tracking-tight leading-[1.08] text-[#1D1D1F] sm:text-5xl"
          >
            {location.heading}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#6E6E73] sm:text-lg">
            {location.subheadline}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:mt-14 lg:grid-cols-12 lg:items-stretch">
          {/* Studio Details & Opening Hours */}
          <div className="flex flex-col justify-between rounded-2xl border border-black/[0.06] bg-white p-7 sm:rounded-3xl sm:p-10 lg:col-span-5">
            <div className="space-y-8">
              <div>
                <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-[#6E6E73]">
                  Studio Address
                </h3>
                <address className="mt-3 not-italic text-base leading-relaxed text-[#1D1D1F]">
                  <p className="font-medium">{location.studioTitle}</p>
                  <p className="mt-1 text-[#6E6E73]">{contact.addressLine}</p>
                  <p className="text-[#6E6E73]">{contact.cityRegion}</p>
                </address>
                <p className="mt-2 text-xs text-[#6E6E73]">
                  {location.fictionalNotice}
                </p>
              </div>

              <div className="border-t border-black/[0.06] pt-6">
                <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-[#6E6E73]">
                  Opening Hours
                </h3>
                <dl className="mt-3 space-y-2.5 text-sm">
                  {contact.openingHours.map((entry) => (
                    <div
                      key={entry.day}
                      className="flex items-center justify-between gap-4"
                    >
                      <dt className="text-[#6E6E73]">{entry.day}</dt>
                      <dd className="font-mono text-[#1D1D1F]">
                        {entry.hours}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="border-t border-black/[0.06] pt-6">
                <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-[#6E6E73]">
                  Direct Concierge
                </h3>
                <div className="mt-3 space-y-2 text-sm">
                  <p>
                    <a
                      href={contact.phoneHref}
                      className="font-medium text-[#1D1D1F] transition-opacity duration-200 hover:opacity-70"
                    >
                      {contact.phoneDisplay}
                    </a>
                  </p>
                  <p>
                    <a
                      href={`mailto:${contact.email}`}
                      className="text-[#6E6E73] transition-colors duration-200 hover:text-[#1D1D1F]"
                    >
                      {contact.email}
                    </a>
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-2">
              <a
                href={WHATSAPP_LOCATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 w-full items-center justify-center rounded-full bg-[#1D1D1F] px-6 text-sm font-medium text-[#F5F5F7] transition-colors duration-200 hover:bg-[#333336] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D1D1F]"
              >
                Message Studio on WhatsApp
              </a>
            </div>
          </div>

          {/* Pure CSS / SVG Minimalist Architectural Map Illustration */}
          <div className="relative flex min-h-[360px] flex-col justify-between overflow-hidden rounded-2xl border border-black/[0.06] bg-[#EAEAEF] p-7 sm:rounded-3xl sm:p-10 lg:col-span-7">
            <svg
              aria-hidden="true"
              viewBox="0 0 800 520"
              fill="none"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-80"
            >
              {/* Subtle architectural block grid */}
              <rect width="800" height="520" fill="#EAEAEF" />
              <path
                d="M0 110H800M0 240H800M0 380H800M160 0V520M390 0V520M620 0V520"
                stroke="#D4D4DC"
                strokeWidth="2"
              />
              <path
                d="M0 175H800M275 0V520M505 0V520"
                stroke="#DFDFE6"
                strokeWidth="1"
              />
              {/* Main arterial boulevard illustration */}
              <path
                d="M40 440C210 340 310 270 390 240C495 200 630 165 770 85"
                stroke="#FFFFFF"
                strokeWidth="14"
                strokeLinecap="round"
              />
              <path
                d="M40 440C210 340 310 270 390 240C495 200 630 165 770 85"
                stroke="#C9C9D2"
                strokeWidth="2"
                strokeDasharray="8 8"
                strokeLinecap="round"
              />
              {/* Architectural studio footprint */}
              <rect
                x="332"
                y="186"
                width="116"
                height="78"
                rx="14"
                fill="#FFFFFF"
                stroke="#1D1D1F"
                strokeOpacity="0.14"
                strokeWidth="1.5"
              />
              {/* Studio pin */}
              <circle cx="390" cy="225" r="24" fill="#1D1D1F" fillOpacity="0.08" />
              <circle cx="390" cy="225" r="9" fill="#1D1D1F" />
              <circle cx="390" cy="225" r="3" fill="#F5F5F7" />
            </svg>

            <div className="relative z-10 flex items-center justify-between gap-4">
              <span className="inline-flex items-center rounded-full border border-black/[0.08] bg-white/90 px-4 py-1.5 text-xs font-medium text-[#1D1D1F] backdrop-blur-sm">
                {location.mapGridLabel}
              </span>
              <span className="rounded-full border border-black/[0.08] bg-white/90 px-3.5 py-1.5 font-mono text-[11px] text-[#6E6E73] backdrop-blur-sm">
                Fictional Preview
              </span>
            </div>

            <div className="relative z-10 mt-auto max-w-md rounded-2xl border border-black/[0.08] bg-white/92 p-5 backdrop-blur-sm">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#6E6E73]">
                {location.districtLabel}
              </p>
              <p className="mt-1.5 text-sm font-medium text-[#1D1D1F]">
                {contact.addressLine}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#6E6E73]">
                {location.bayAccessNote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
