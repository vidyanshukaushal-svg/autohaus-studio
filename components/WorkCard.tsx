import Image from "next/image";
import type { WorkProjectItem } from "@/lib/studioConfig";

interface WorkCardProps {
  project: WorkProjectItem;
  layoutSpan?: "full" | "half" | "wide" | "compact";
}

export function WorkCard({ project, layoutSpan = "compact" }: WorkCardProps) {
  const spanClass =
    layoutSpan === "full"
      ? "lg:col-span-12"
      : layoutSpan === "half"
        ? "lg:col-span-6"
        : layoutSpan === "wide"
          ? "lg:col-span-7"
          : "lg:col-span-5";

  const aspectClass =
    layoutSpan === "full"
      ? "aspect-[16/10] lg:aspect-[21/9]"
      : layoutSpan === "half"
        ? "aspect-[16/10]"
        : layoutSpan === "wide"
          ? "aspect-[16/10] lg:aspect-[16/9]"
          : "aspect-[16/10] lg:aspect-[4/3]";

  const sizesAttr =
    layoutSpan === "full"
      ? "(max-width: 1024px) 100vw, 1152px"
      : layoutSpan === "half"
        ? "(max-width: 1024px) 100vw, 50vw"
        : layoutSpan === "wide"
          ? "(max-width: 1024px) 100vw, 58vw"
          : "(max-width: 1024px) 100vw, 42vw";

  return (
    <figure
      className={`group flex flex-col overflow-hidden rounded-2xl border border-black/[0.06] bg-white transition-colors duration-300 hover:border-black/[0.15] sm:rounded-3xl ${spanClass}`}
    >
      <div className={`relative w-full overflow-hidden bg-[#EAEAEF] ${aspectClass}`}>
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          sizes={sizesAttr}
          className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
        />
      </div>

      <figcaption className="flex flex-1 flex-col justify-between p-6 sm:p-8">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-[#6E6E73]">
              {project.category} · Concept
            </span>
            <span className="font-mono text-xs text-[#6E6E73]">
              {project.vehicle}
            </span>
          </div>
          <h3 className="mt-3 text-xl font-semibold tracking-tight text-[#1D1D1F] sm:text-2xl">
            {project.title}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-[#6E6E73] sm:text-base">
            {project.description}
          </p>
        </div>
      </figcaption>
    </figure>
  );
}
