import Image from "next/image";
import Link from "next/link";
import { STUDIO_CONFIG } from "@/lib/studioConfig";

export function Hero() {
  const { hero } = STUDIO_CONFIG;

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="flex flex-col items-center px-6 pt-16 pb-12 sm:px-10 sm:pt-24 sm:pb-16"
    >
      <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
        <p className="mb-5 text-xs font-medium uppercase tracking-[0.24em] text-[#6E6E73]">
          {hero.eyebrow}
        </p>

        <h1
          id="hero-heading"
          className="text-4xl font-semibold tracking-tight leading-[1.06] text-[#1D1D1F] sm:text-6xl lg:text-7xl"
        >
          {hero.headline}
        </h1>

        <p className="mt-6 max-w-2xl text-base font-normal leading-relaxed text-[#6E6E73] sm:text-lg lg:text-xl">
          {hero.subheadline}
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href={hero.primaryCta.href}
            className="inline-flex h-12 min-w-[190px] items-center justify-center rounded-full bg-[#1D1D1F] px-7 text-sm font-medium text-[#F5F5F7] transition-colors duration-200 hover:bg-[#333336] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D1D1F]"
          >
            {hero.primaryCta.label}
          </Link>
          <Link
            href={hero.secondaryCta.href}
            className="inline-flex h-12 min-w-[190px] items-center justify-center rounded-full border border-[#1D1D1F]/25 px-7 text-sm font-medium text-[#1D1D1F] transition-colors duration-200 hover:border-[#1D1D1F] hover:bg-black/[0.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D1D1F]"
          >
            {hero.secondaryCta.label}
          </Link>
        </div>
      </div>

      {/* Hero Automotive Showcase */}
      <div className="mt-14 w-full max-w-6xl sm:mt-18">
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-black/[0.06] bg-[#EAEAEF] sm:rounded-3xl">
          <Image
            src={hero.image}
            alt={hero.imageAlt}
            fill
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 92vw, 1152px"
            className="object-cover object-center"
          />
        </div>
      </div>

      {/* Minimal Scroll Indicator */}
      <div
        aria-hidden="true"
        className="mt-12 flex flex-col items-center gap-3 text-[#6E6E73]"
      >
        <span className="text-[11px] font-medium uppercase tracking-[0.22em]">
          Scroll
        </span>
        <span className="h-8 w-px bg-[#1D1D1F]/20" />
      </div>
    </section>
  );
}
