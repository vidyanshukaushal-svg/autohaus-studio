"use client";

import Image from "next/image";
import Link from "next/link";
import type { ServiceConfigItem } from "@/lib/studioConfig";

interface ServiceCardProps {
  service: ServiceConfigItem;
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-black/[0.06] bg-white transition-colors duration-300 hover:border-black/[0.15] sm:rounded-3xl">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EAEAEF]">
        <Image
          src={service.image}
          alt={service.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between p-7 sm:p-9">
        <div>
          <div className="flex items-center justify-between gap-4">
            <span className="font-mono text-xs tracking-[0.2em] text-[#6E6E73]">
              {service.number}
            </span>
            <span className="font-mono text-xs text-[#6E6E73]">
              Est. {service.duration}
            </span>
          </div>

          <div className="mt-3 flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-2xl font-semibold tracking-tight text-[#1D1D1F] sm:text-[26px]">
              {service.title}
            </h3>
            <span className="text-sm font-semibold tracking-tight text-[#1D1D1F]">
              {service.priceLabel}
            </span>
          </div>

          <p className="mt-3 text-base leading-relaxed text-[#6E6E73]">
            {service.description}
          </p>

          <ul
            aria-label={`${service.title} inclusions`}
            className="mt-5 space-y-2 border-t border-black/[0.06] pt-5"
          >
            {service.inclusions.map((item) => (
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

        <div className="mt-8 flex items-center justify-between gap-4">
          <Link
            href="#book"
            onClick={() => {
              window.dispatchEvent(
                new CustomEvent("autohaus:select-service", {
                  detail: service.bookingOption,
                })
              );
            }}
            aria-label={`Explore Service: ${service.title}`}
            className="group/link inline-flex items-center gap-2 rounded-sm text-sm font-medium text-[#1D1D1F] transition-opacity duration-200 hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D1D1F]"
          >
            <span>Explore Service</span>
            <svg
              aria-hidden="true"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-0.5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3.5 8h9m0 0L9 4.5M12.5 8 9 11.5"
              />
            </svg>
          </Link>
          <span className="text-[11px] text-[#6E6E73]">
            Demo starting rate
          </span>
        </div>
      </div>
    </article>
  );
}
