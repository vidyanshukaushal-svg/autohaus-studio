import Image from "next/image";

export function AboutSection() {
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
            About Us
          </p>
          <h2
            id="about-heading"
            className="mt-4 text-3xl font-semibold tracking-tight leading-[1.08] text-[#1D1D1F] sm:text-5xl"
          >
            More Than Detailing. It&apos;s a Standard.
          </h2>
          <div className="mt-6 space-y-5 text-base leading-relaxed text-[#6E6E73] sm:text-lg">
            <p>
              AUTOHAUS STUDIO was founded on a simple conviction: extraordinary
              vehicles deserve the same discipline in preservation and
              personalization that went into engineering them.
            </p>
            <p>
              Inside our climate-controlled architectural bays, every surface
              is measured, inspected under calibrated color-match lighting, and
              treated with surgical patience. From wrapped-edge Paint Protection
              Film to multi-stage paint correction and OEM-plus hardware, we
              never rush the process—because perfection is built in the
              millimeters most people never look at.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-6 border-t border-black/[0.08] pt-8">
            <div>
              <p className="font-mono text-2xl font-semibold tracking-tight text-[#1D1D1F] sm:text-3xl">
                100%
              </p>
              <p className="mt-1 text-sm text-[#6E6E73]">
                Climate-controlled bay preparation
              </p>
            </div>
            <div>
              <p className="font-mono text-2xl font-semibold tracking-tight text-[#1D1D1F] sm:text-3xl">
                1-on-1
              </p>
              <p className="mt-1 text-sm text-[#6E6E73]">
                Dedicated specialist per vehicle
              </p>
            </div>
          </div>
        </div>

        {/* Workshop Photograph Column */}
        <div className="lg:col-span-6">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-black/[0.06] bg-[#EAEAEF] sm:rounded-3xl">
            <Image
              src="/images/about-studio.jpg"
              alt="Clean architectural detailing bay inside AUTOHAUS STUDIO with diffused overhead lighting"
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
