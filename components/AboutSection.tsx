import Image from "next/image";
import { STUDIO_CONFIG } from "@/lib/studioConfig";

export function AboutSection() {
  const { about } = STUDIO_CONFIG;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-t border-black/[0.08] bg-[#F5F5F7] px-6 py-24 sm:px-10 sm:py-32"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Editorial Copy Column */}
        <div className="lg:col-span-6">
          <p className="text-xs font-medium uppercase tracking-[0.24em] text-[#6E6E73]">
            {about.eyebrow}
          </p>
          <h2
            id="about-heading"
            className="mt-4 text-3xl font-semibold tracking-tight leading-[1.08] text-[#1D1D1F] sm:text-5xl"
          >
            {about.heading}
          </h2>
          <div className="mt-6 space-y-5 text-base leading-relaxed text-[#6E6E73] sm:text-lg">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-2 gap-6 border-t border-black/[0.08] pt-8">
            {about.metrics.map((metric) => (
              <div key={metric.label}>
                <p className="font-mono text-2xl font-semibold tracking-tight text-[#1D1D1F] sm:text-3xl">
                  {metric.value}
                </p>
                <p className="mt-1 text-sm text-[#6E6E73]">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Workshop Photograph Column */}
        <div className="lg:col-span-6">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-black/[0.06] bg-[#EAEAEF] sm:rounded-3xl">
            <Image
              src={about.image}
              alt={about.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
