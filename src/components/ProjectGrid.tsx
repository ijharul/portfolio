"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Github } from "lucide-react";
import type { ProjectCategory, ProjectItem } from "@/data/portfolio";

type FilterOption = "All" | ProjectCategory;

interface ProjectGridProps {
  projects: ProjectItem[];
}

function VisualProjectCard({ project }: { project: ProjectItem }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface-elevated transition-all duration-200 hover:-translate-y-0.5 hover:border-border-strong hover:shadow-sm">
      {project.image && (
        <div className="border-b border-border bg-surface p-3 pb-0">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-t-lg border border-b-0 border-border bg-background">
            <Image
              src={project.image}
              alt={project.imageAlt ?? `${project.title} application screenshot`}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.015]"
            />
          </div>
        </div>
      )}

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="font-serif text-xl font-normal tracking-tight text-foreground">
              {project.title}
            </h3>
            <p className="mt-0.5 text-sm text-muted">{project.subtitle}</p>
          </div>
          <span className="shrink-0 pt-1 font-mono text-xs text-subtle">
            {project.year}
          </span>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-muted">
          {project.description}
        </p>

        <ul className="mt-4 space-y-1.5 text-sm leading-relaxed text-muted">
          {project.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <span
                aria-hidden="true"
                className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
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
              className="rounded-md bg-surface px-2.5 py-0.5 text-xs text-muted"
            >
              {tag}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-6">
          <div className="flex flex-wrap items-center gap-2.5 border-t border-border pt-4">
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${project.title} live demo`}
                className="inline-flex items-center gap-1.5 rounded-lg bg-accent-soft px-3 py-1.5 text-sm font-medium text-accent transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                <span>Live Demo</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}

            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} source code on GitHub`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-1.5 text-sm font-medium text-foreground transition-colors hover:border-border-strong hover:bg-surface-hover"
            >
              <Github className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
              <span>Source Code</span>
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

function TechnicalProjectCard({ project }: { project: ProjectItem }) {
  return (
    <article className="flex flex-col rounded-2xl border border-border bg-surface-elevated p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-border-strong hover:shadow-sm">
      <div className="flex items-center justify-between gap-4">
        <span className="text-xs font-medium uppercase tracking-[0.12em] text-accent">
          {project.category}
        </span>
        <span className="font-mono text-xs text-subtle">{project.year}</span>
      </div>

      <h3 className="mt-3 font-serif text-xl font-normal tracking-tight text-foreground">
        {project.title}
      </h3>
      <p className="mt-0.5 text-sm text-muted">{project.subtitle}</p>

      <p className="mt-3 text-sm leading-relaxed text-muted">
        {project.description}
      </p>

      <ul className="mt-4 space-y-1.5 text-sm leading-relaxed text-muted">
        {project.highlights.map((item) => (
          <li key={item} className="flex items-start gap-2.5">
            <span
              aria-hidden="true"
              className="mt-2 h-1 w-1 shrink-0 rounded-full bg-subtle"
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
            className="rounded-md bg-surface px-2.5 py-0.5 text-xs text-muted"
          >
            {tag}
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-6">
        <div className="flex flex-wrap items-center gap-3 border-t border-border pt-4">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${project.title} source code on GitHub`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-accent"
          >
            <Github className="h-4 w-4 text-muted" aria-hidden="true" />
            <span>View on GitHub</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 text-subtle"
              aria-hidden="true"
            />
          </a>

          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.title} live demo`}
              className="inline-flex items-center gap-1 text-sm font-medium text-accent transition-colors hover:text-accent-hover"
            >
              <span>Live Demo</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function ProjectGrid({ projects }: ProjectGridProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");

  const fullStackCount = projects.filter(
    (project) => project.category === "Full Stack",
  ).length;
  const dataSystemsCount = projects.filter(
    (project) => project.category === "Data & Systems",
  ).length;

  const filters: { label: string; value: FilterOption; count: number }[] = [
    { label: "All", value: "All", count: projects.length },
    { label: "Full Stack", value: "Full Stack", count: fullStackCount },
    {
      label: "Data & Systems",
      value: "Data & Systems",
      count: dataSystemsCount,
    },
  ];

  const visualProjects = projects.filter((project) => Boolean(project.image));
  const systemProjects = projects.filter((project) => !project.image);
  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  return (
    <div>
      <div
        role="group"
        aria-label="Filter projects by category"
        className="flex flex-wrap items-center gap-6 border-b border-border"
      >
        {filters.map((tab) => {
          const isActive = activeFilter === tab.value;
          return (
            <button
              key={tab.value}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveFilter(tab.value)}
              className={`-mb-px inline-flex cursor-pointer items-baseline gap-1.5 border-b-2 pb-3 text-sm transition-colors ${
                isActive
                  ? "border-accent font-medium text-foreground"
                  : "border-transparent text-muted hover:text-foreground"
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`font-mono text-xs ${
                  isActive ? "text-accent" : "text-subtle"
                }`}
              >
                ({tab.count})
              </span>
            </button>
          );
        })}
      </div>

      {activeFilter === "All" ? (
        <div className="mt-8">
          <div className="grid gap-6 md:grid-cols-2">
            {visualProjects.map((project) => (
              <VisualProjectCard key={project.slug} project={project} />
            ))}
          </div>

          {systemProjects.length > 0 && (
            <div className="mt-14">
              <div className="mb-6 flex flex-wrap items-baseline justify-between gap-4 border-b border-border pb-3">
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-accent">
                  Data Engineering, Analytics &amp; Linux Systems
                </p>
                <p className="shrink-0 font-mono text-xs text-subtle">
                  {systemProjects.length} projects
                </p>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                {systemProjects.map((project) => (
                  <TechnicalProjectCard key={project.slug} project={project} />
                ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {filteredProjects.map((project) =>
            project.image ? (
              <VisualProjectCard key={project.slug} project={project} />
            ) : (
              <TechnicalProjectCard key={project.slug} project={project} />
            ),
          )}
        </div>
      )}
    </div>
  );
}
