"use client";

import Image from "next/image";
import Link from "next/link";

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  href: string;
}

interface ServiceCardProps {
  service: ServiceItem;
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
          <span className="font-mono text-xs tracking-[0.2em] text-[#6E6E73]">
            {service.number}
          </span>
          <h3 className="mt-3 text-2xl font-semibold tracking-tight text-[#1D1D1F] sm:text-[26px]">
            {service.title}
          </h3>
          <p className="mt-3 text-base leading-relaxed text-[#6E6E73]">
            {service.description}
          </p>
        </div>

        <div className="mt-8">
          <Link
            href={service.href}
            onClick={() => {
              window.dispatchEvent(
                new CustomEvent("autohaus:select-service", {
                  detail: service.title,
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
        </div>
      </div>
    </article>
  );
}
