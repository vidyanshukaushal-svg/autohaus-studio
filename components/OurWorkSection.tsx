"use client";

import { useState } from "react";
import {
  WorkCard,
  type WorkCategory,
  type WorkProject,
} from "@/components/WorkCard";

const CATEGORIES: Array<"All" | WorkCategory> = [
  "All",
  "Detailing",
  "PPF",
  "Ceramic Coating",
  "Modifications",
];

const WORK_PROJECTS: WorkProject[] = [
  {
    id: "gt3-rs-stealth-ppf",
    title: "Full-Body Satin Stealth Transformation",
    vehicle: "Porsche 911 GT3 RS",
    category: "PPF",
    description:
      "Seamless edge-wrapped satin paint protection film preserving every aero louver and carbon vent with a uniform architectural sheen.",
    image: "/images/work-gt3rs.jpg",
    imageAlt:
      "Chalk-gray Porsche 911 GT3 RS finished in satin stealth paint protection film inside the studio",
    featured: true,
  },
  {
    id: "vantage-ceramic-shield",
    title: "Triple-Layer Molecular Ceramic Shield",
    vehicle: "Aston Martin Vantage",
    category: "Ceramic Coating",
    description:
      "Multi-stage gloss refinement sealed beneath three layers of 9H nano-ceramic protection for deep metallic clarity and effortless maintenance.",
    image: "/images/work-vantage.jpg",
    imageAlt:
      "Dark emerald metallic Aston Martin Vantage with mirror-gloss ceramic coating in architectural lighting",
  },
  {
    id: "296-gtb-concours-detail",
    title: "Concours Paint Correction & Cabin Care",
    vehicle: "Ferrari 296 GTB",
    category: "Detailing",
    description:
      "Two-stage optical paint leveling paired with pH-neutral leather conditioning and Alcantara restoration across the entire cockpit.",
    image: "/images/work-296gtb.jpg",
    imageAlt:
      "Rosso Ferrari 296 GTB under diffused studio lights after concours-level paint correction",
  },
  {
    id: "m4-csl-forged-aero",
    title: "Forged Wheel & Carbon Aero Calibration",
    vehicle: "BMW M4 CSL",
    category: "Modifications",
    description:
      "Lightweight forged monoblock wheels, precision coilover alignment, and factory-weave dry carbon aerodynamics tuned for road and track.",
    image: "/images/work-m4csl.jpg",
    imageAlt:
      "Matte dark gray BMW M4 CSL fitted with forged bronze wheels and carbon-fiber aerodynamic trim",
    featured: true,
  },
];

export function OurWorkSection() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | WorkCategory
  >("All");

  const filteredProjects =
    selectedCategory === "All"
      ? WORK_PROJECTS
      : WORK_PROJECTS.filter(
          (project) => project.category === selectedCategory
        );

  return (
    <section
      id="our-work"
      aria-labelledby="our-work-heading"
      className="border-t border-black/[0.08] bg-[#F5F5F7] px-6 py-24 sm:px-10 sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.24em] text-[#6E6E73]">
              Our Work
            </p>
            <h2
              id="our-work-heading"
              className="mt-4 text-3xl font-semibold tracking-tight leading-[1.08] text-[#1D1D1F] sm:text-5xl lg:text-[56px]"
            >
              Crafted to Be Seen.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#6E6E73] sm:text-lg">
              A closer look at the details that make the difference.
            </p>
          </div>

          {/* Accessible Category Filters */}
          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-5 py-2.5 text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D1D1F] ${
                    isActive
                      ? "bg-[#1D1D1F] text-[#F5F5F7]"
                      : "border border-black/[0.12] bg-white text-[#1D1D1F]/80 hover:border-black/[0.28] hover:text-[#1D1D1F]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Varied-Size Responsive Portfolio Grid */}
        <div
          aria-live="polite"
          className="mt-14 grid grid-cols-1 gap-6 lg:mt-16 lg:grid-cols-12 lg:gap-8"
        >
          {filteredProjects.map((project, index) => {
            const layoutSpan =
              filteredProjects.length === 1
                ? "full"
                : project.featured === true || index % 3 === 0
                  ? "wide"
                  : "compact";

            return (
              <WorkCard
                key={project.id}
                project={project}
                layoutSpan={layoutSpan}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
