import { ServiceCard, type ServiceItem } from "@/components/ServiceCard";

const SERVICES: ServiceItem[] = [
  {
    id: "ppf",
    number: "01",
    title: "Paint Protection Film (PPF)",
    description:
      "Optically clear, self-healing urethane film custom-plotted and seamlessly wrapped around every panel edge to guard against stone chips and road debris.",
    image: "/images/service-ppf.jpg",
    imageAlt:
      "Close-up of a metallic sports car front fender protected with seamless paint protection film",
    href: "#book",
  },
  {
    id: "ceramic-coating",
    number: "02",
    title: "Ceramic Coating",
    description:
      "Multi-layer nano-ceramic protection that bonds at the molecular level, delivering deep liquid gloss, UV resistance, and effortless hydrophobic water shedding.",
    image: "/images/service-ceramic.jpg",
    imageAlt:
      "Uniform water beading on a mirror-gloss dark metallic hood after ceramic coating",
    href: "#book",
  },
  {
    id: "premium-detailing",
    number: "03",
    title: "Premium Detailing",
    description:
      "Single-stage and multi-stage paint correction paired with museum-grade interior restoration to return every leather, Alcantara, and metal surface to factory-new clarity.",
    image: "/images/service-detailing.jpg",
    imageAlt:
      "Immaculate luxury sports car interior featuring hand-stitched leather and brushed aluminum trim",
    href: "#book",
  },
  {
    id: "bespoke-modifications",
    number: "04",
    title: "Bespoke Modifications",
    description:
      "OEM-plus aerodynamic carbon fiber, forged lightweight wheels, suspension calibration, and acoustic exhaust upgrades tailored to your exact driving character.",
    image: "/images/service-modifications.jpg",
    imageAlt:
      "Forged satin-black alloy wheel, carbon-ceramic brake, and woven carbon-fiber side skirt in studio lighting",
    href: "#book",
  },
];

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
          {SERVICES.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}
