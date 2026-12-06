import { STUDIO_CONFIG } from "@/lib/studioConfig";

export function WhyChooseUsSection() {
  const { whyChooseUs } = STUDIO_CONFIG;

  return (
    <section
      aria-labelledby="why-choose-us-heading"
      className="border-t border-black/[0.08] bg-[#F5F5F7] px-6 py-24 sm:px-10 sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.24em] text-[#6E6E73]">
            {whyChooseUs.eyebrow}
          </p>
          <h2
            id="why-choose-us-heading"
            className="mt-4 text-3xl font-semibold tracking-tight leading-[1.08] text-[#1D1D1F] sm:text-5xl"
          >
            {whyChooseUs.heading}
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
          {whyChooseUs.pillars.map((pillar) => (
            <article
              key={pillar.number}
              className="flex flex-col justify-between rounded-2xl border border-black/[0.06] bg-white p-7 transition-colors duration-300 hover:border-black/[0.15] sm:rounded-3xl sm:p-8"
            >
              <div>
                <span className="font-mono text-xs tracking-[0.2em] text-[#6E6E73]">
                  {pillar.number}
                </span>
                <h3 className="mt-4 text-xl font-semibold tracking-tight text-[#1D1D1F]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#6E6E73]">
                  {pillar.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
