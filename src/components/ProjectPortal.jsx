import * as React from "react";
import {
  PROJECT_CATEGORIES,
  PROJECT_CARDS,
  COLORS,
  PROPERTY_IMAGES,
} from "../data/mockData";
import ScrollReveal from "./ScrollReveal";
import TiltCard from "./TiltCard";

const FEATURED_HOMES = PROJECT_CARDS.filter((project) => project.type === "house").slice(0, 10);

export default function ProjectPortal({ onViewDetails }) {
  const [activeFilter, setActiveFilter] = React.useState("houses");

  const filteredProjects = (() => {
    switch (activeFilter) {
      case "houses":
        return FEATURED_HOMES;
      case "plots":
        return PROJECT_CARDS.filter((project) => project.type === "plot");
      case "all":
        return [
          ...FEATURED_HOMES,
          ...PROJECT_CARDS.filter((project) => project.type === "plot"),
        ];
      case "ready":
        return FEATURED_HOMES.filter((project) => project.status === "Ready to Move");
      case "construction":
        return FEATURED_HOMES.filter((project) => project.status === "Under Construction");
      default:
        return FEATURED_HOMES;
    }
  })();

  return (
    <section id="projects" className="bg-offwhite py-24 text-charcoal">
      <div className="mx-auto max-w-7xl px-6">
        <ScrollReveal className="mb-16 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.32em] text-gold">
            Find your place
          </p>
          <h2 className="mb-4 text-4xl font-bold md:text-5xl">
            Our Project Portal
          </h2>
          <div className="gold-rule mx-auto mb-6" />
          <p className="mx-auto max-w-2xl text-lg text-slate-600">
            Explore 10 handpicked homes with architectural photography, alongside
            available residential plots.
          </p>
        </ScrollReveal>

        <ScrollReveal
          id="plots"
          className="mb-12 flex flex-wrap justify-center gap-3"
          delay={0.1}
        >
          {PROJECT_CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => setActiveFilter(category.filter)}
              aria-pressed={activeFilter === category.filter}
              className={`rounded-full border px-5 py-3 text-sm font-medium transition-all duration-300 hover:-translate-y-0.5 ${
                activeFilter === category.filter
                  ? "border-gold bg-gold text-charcoal shadow-lg shadow-gold/20"
                  : "border-charcoal/10 bg-white/70 text-charcoal hover:border-gold hover:bg-gold"
              }`}
              style={{
                color: activeFilter === category.filter ? COLORS.charcoal : COLORS.slate,
              }}
            >
              {category.name}
            </button>
          ))}
        </ScrollReveal>

        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project, index) => {
              const isHouse = project.type === "house";
              const image = isHouse
                ? project.image
                : PROPERTY_IMAGES[index % PROPERTY_IMAGES.length];

              return (
                <ScrollReveal
                  key={`${project.type}-${project.id}`}
                  delay={(index % 3) * 0.07}
                  amount={0.08}
                >
                  <TiltCard className="depth-card group h-full overflow-hidden rounded-2xl border border-charcoal/10 bg-white shadow-lg shadow-charcoal/5">
                    <div className="relative h-56 overflow-hidden bg-slate">
                      <img
                        src={image}
                        alt={`${project.name} exterior`}
                        loading={index < 3 ? "eager" : "lazy"}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-black/10" />
                      <span className="absolute left-4 top-4 rounded-full border border-white/25 bg-charcoal/55 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-md">
                        {project.status}
                      </span>
                      <span className="absolute bottom-4 left-5 text-xs font-medium uppercase tracking-[0.2em] text-white/80">
                        {project.block ? `Block ${project.block}` : `Plot ${project.plotId}`}
                      </span>
                    </div>

                    <div className="flex min-h-[260px] flex-col p-5 text-charcoal">
                      <div className="mb-2 flex items-start justify-between gap-3">
                        <h3 className="text-xl font-semibold">{project.name}</h3>
                        <span className="shrink-0 rounded-full bg-gold/15 px-3 py-1 text-xs font-semibold text-charcoal">
                          {project.bedrooms}
                        </span>
                      </div>
                      <p className="mb-4 text-sm text-slate-600">{project.area ?? project.size}</p>
                      <p className="mb-6 line-clamp-2 min-h-10 text-sm leading-relaxed text-slate-600">
                        {project.highlight}
                      </p>
                      <div className="mt-auto flex items-center justify-between border-t border-charcoal/10 pt-4">
                        <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
                          {isHouse ? "Premium residence" : project.price}
                        </span>
                        {isHouse ? (
                          <button
                            type="button"
                            onClick={() => onViewDetails(project.id)}
                            className="text-sm font-semibold text-charcoal transition-colors hover:text-gold"
                          >
                            View details <span aria-hidden="true">→</span>
                          </button>
                        ) : (
                          <a
                            href="#contact"
                            className="text-sm font-semibold text-charcoal transition-colors hover:text-gold"
                          >
                            Enquire <span aria-hidden="true">→</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </TiltCard>
                </ScrollReveal>
              );
            })}
          </div>
        ) : (
          <p className="py-16 text-center text-slate-600">
            No homes currently match this filter.
          </p>
        )}
      </div>
    </section>
  );
}
