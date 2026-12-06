import { STUDIO_CONFIG } from "@/lib/studioConfig";
import { ServiceCard } from "@/components/ServiceCard";

export function ServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="border-t border-black/[0.08] bg-[#F5F5F7] px-6 py-24 sm:px-10 sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-3xl">
          <p className="text-xs font-medium uppercase tracking-[0.24em] text-[#6E6E73]">
            Our Services
          </p>
          <h2
            id="services-heading"
            className="mt-4 text-3xl font-semibold tracking-tight leading-[1.08] text-[#1D1D1F] sm:text-5xl lg:text-[56px]"
          >
            Engineered to Preserve.
            <br />
            Tailored to Perform.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#6E6E73] sm:text-lg">
            Four specialized disciplines executed inside our climate-controlled
            studio, combining surgical preparation with enduring materials.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-16 lg:gap-8">
          {STUDIO_CONFIG.services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}
