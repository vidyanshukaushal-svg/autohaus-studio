"use client";

import Link from "next/link";
import { STUDIO_CONFIG } from "@/lib/studioConfig";

function selectBookingOption(option: string) {
  window.dispatchEvent(
    new CustomEvent("autohaus:select-service", { detail: option })
  );
}

export function PricingSection() {
  const { pricing } = STUDIO_CONFIG;

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="border-t border-black/[0.08] bg-[#F5F5F7] px-6 py-24 sm:px-10 sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-3xl">
          <p className="text-xs font-medium uppercase tracking-[0.24em] text-[#6E6E73]">
            {pricing.eyebrow}
          </p>
          <h2
            id="pricing-heading"
            className="mt-4 text-3xl font-semibold tracking-tight leading-[1.08] text-[#1D1D1F] sm:text-5xl lg:text-[56px]"
          >
            {pricing.heading}
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#6E6E73] sm:text-lg">
            {pricing.subheadline}
          </p>
          <p className="mt-3 text-xs leading-relaxed text-[#6E6E73]">
            {pricing.disclaimer}
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {pricing.tiers.map((tier) => (
            <article
              key={tier.id}
              className="flex flex-col justify-between rounded-2xl border border-black/[0.06] bg-white p-7 transition-colors duration-300 hover:border-black/[0.15] sm:rounded-3xl sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-medium uppercase tracking-[0.18em] text-[#6E6E73]">
                    {tier.isCustomQuote ? "Bespoke" : "Starting at"}
                  </span>
                  <span className="font-mono text-xs text-[#6E6E73]">
                    {tier.duration}
                  </span>
                </div>

                <h3 className="mt-3 text-xl font-semibold tracking-tight text-[#1D1D1F] sm:text-2xl">
                  {tier.name}
                </h3>

                <p className="mt-3 text-3xl font-semibold tracking-tight text-[#1D1D1F]">
                  {tier.priceLabel}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-[#6E6E73]">
                  {tier.summary}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-black/[0.06] pt-6">
                  {tier.inclusions.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#1D1D1F]/80"
                    >
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 16 16"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={1.5}
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#6E6E73]"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M3.5 8.5l3 3 6-7"
                        />
                      </svg>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <Link
                  href="#book"
                  onClick={() => selectBookingOption(tier.bookingOption)}
                  className="inline-flex h-11 w-full items-center justify-center rounded-full border border-[#1D1D1F]/20 px-6 text-sm font-medium text-[#1D1D1F] transition-colors duration-200 hover:border-[#1D1D1F] hover:bg-[#1D1D1F] hover:text-[#F5F5F7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D1D1F]"
                >
                  {tier.isCustomQuote
                    ? "Request Modification Quote"
                    : `Select ${tier.name}`}
                </Link>
              </div>
            </article>
          ))}

          {/* Dedicated Custom Quote Card */}
          <article className="flex flex-col justify-between rounded-2xl border border-[#1D1D1F]/15 bg-[#1D1D1F] p-7 text-[#F5F5F7] sm:rounded-3xl sm:p-8">
            <div>
              <span className="text-xs font-medium uppercase tracking-[0.2em] text-[#F5F5F7]/65">
                {pricing.customQuoteBanner.eyebrow}
              </span>
              <h3 className="mt-3 text-xl font-semibold tracking-tight sm:text-2xl">
                {pricing.customQuoteBanner.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[#F5F5F7]/75">
                {pricing.customQuoteBanner.description}
              </p>
            </div>

            <div className="mt-8">
              <Link
                href="#book"
                onClick={() =>
                  selectBookingOption(pricing.customQuoteBanner.bookingOption)
                }
                className="inline-flex h-11 w-full items-center justify-center rounded-full bg-[#F5F5F7] px-6 text-sm font-medium text-[#1D1D1F] transition-colors duration-200 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5F5F7]"
              >
                {pricing.customQuoteBanner.ctaLabel}
              </Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
