"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Github } from "lucide-react";
import type { ProjectFilterTag, ProjectItem } from "@/data/portfolio";

type FilterOption = "All" | ProjectFilterTag;

interface ProjectGridProps {
  projects: ProjectItem[];
}

const FILTER_TAGS: readonly ProjectFilterTag[] = [
  "Full-Stack",
  "Security & Auth",
  "Real-Time & API",
];

function ProjectShowcaseCard({ project }: { project: ProjectItem }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-surface-elevated shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-border-strong hover:shadow-md">
      <div className="flex items-center justify-between gap-3 border-b border-border bg-surface px-4 py-2.5">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
            <span className="h-2.5 w-2.5 rounded-full bg-border-strong/75" />
            <span className="h-2.5 w-2.5 rounded-full bg-border-strong/55" />
          </div>

          <span className="truncate rounded-md border border-border bg-background/85 px-2.5 py-0.5 font-mono text-[11px] text-muted">
            {project.domain}
          </span>
        </div>

        <span className="shrink-0 rounded-md bg-background/70 px-2 py-0.5 font-mono text-[11px] font-medium text-subtle">
          {project.year}
        </span>
      </div>

      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border bg-surface">
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div>
          <h3 className="font-display text-2xl font-bold tracking-tight text-foreground">
            {project.title}
          </h3>
          <p className="mt-1 text-sm font-medium text-accent">
            {project.subtitle}
          </p>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[15px]">
          {project.description}
        </p>

        <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted">
          {project.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <span
                aria-hidden="true"
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <ul
          aria-label={`${project.title} technologies`}
          className="mt-5 flex flex-wrap gap-1.5"
        >
          {project.tech.map((tag) => (
            <li
              key={tag}
              className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-[11px] font-medium text-muted"
            >
              {tag}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-6">
          <div className="flex flex-wrap items-center gap-3 border-t border-border pt-5">
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.title} live demo`}
              className="inline-flex min-w-[132px] flex-1 items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-accent-foreground shadow-xs transition-colors hover:bg-accent-hover"
            >
              <span>Live Demo</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>

            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} source code on GitHub`}
              className="inline-flex min-w-[132px] flex-1 items-center justify-center gap-2 rounded-xl border border-border-strong bg-background px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              <Github className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Source Code</span>
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function ProjectGrid({ projects }: ProjectGridProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");

  const filters: { label: string; value: FilterOption; count: number }[] = [
    { label: "All Projects", value: "All", count: projects.length },
    ...FILTER_TAGS.map((tag) => ({
      label: tag,
      value: tag,
      count: projects.filter((project) => project.filterTags.includes(tag))
        .length,
    })),
  ];

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((project) => project.filterTags.includes(activeFilter));

  return (
    <div>
      <div
        role="group"
        aria-label="Filter projects by engineering focus"
        className="flex flex-wrap items-center gap-2.5"
      >
        {filters.map((tab) => {
          const isActive = activeFilter === tab.value;
          return (
            <button
              key={tab.value}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveFilter(tab.value)}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold transition-all duration-200 ${
                isActive
                  ? "border-accent bg-accent text-accent-foreground shadow-xs"
                  : "border-border bg-surface-elevated text-muted hover:border-border-strong hover:text-foreground"
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`font-mono text-xs ${
                  isActive ? "text-accent-foreground/85" : "text-subtle"
                }`}
              >
                ({tab.count})
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:gap-8">
        {filteredProjects.map((project) => (
          <ProjectShowcaseCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}
