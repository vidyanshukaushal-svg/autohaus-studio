"use client";

import { useState } from "react";
import { STUDIO_CONFIG, type WorkCategory } from "@/lib/studioConfig";
import { WorkCard } from "@/components/WorkCard";

export function OurWorkSection() {
  const { ourWork } = STUDIO_CONFIG;
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | WorkCategory
  >("All");

  const filteredProjects =
    selectedCategory === "All"
      ? ourWork.projects
      : ourWork.projects.filter(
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
              {ourWork.eyebrow}
            </p>
            <h2
              id="our-work-heading"
              className="mt-4 text-3xl font-semibold tracking-tight leading-[1.08] text-[#1D1D1F] sm:text-5xl lg:text-[56px]"
            >
              {ourWork.heading}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#6E6E73] sm:text-lg">
              {ourWork.subheadline}
            </p>
            <p className="mt-2 text-xs text-[#6E6E73]">
              {ourWork.conceptNotice}
            </p>
          </div>

          {/* Accessible Category Filters */}
          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {ourWork.categories.map((category) => {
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
                : filteredProjects.length === 2
                  ? "half"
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
