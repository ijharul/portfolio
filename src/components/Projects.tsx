import { ArrowUpRight, Github } from "lucide-react";
import { profile, projects } from "@/data/portfolio";
import ProjectGrid from "./ProjectGrid";

export default function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-t border-border py-20 md:py-24"
    >
      <div className="mx-auto max-w-5xl px-6">
        <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-accent">
              Selected Work
            </p>
            <h2
              id="projects-heading"
              className="mt-2.5 font-serif text-3xl font-normal tracking-tight text-foreground sm:text-4xl"
            >
              Projects &amp; Engineering Systems
            </h2>
            <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted">
              Full-stack web applications, authentication architectures,
              streaming data pipelines, and operational systems.
            </p>
          </div>
          <p className="shrink-0 font-mono text-xs text-subtle">
            {projects.length} projects
          </p>
        </header>

        <div className="mt-10">
          <ProjectGrid projects={projects} />
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-8">
          <p className="text-sm text-muted">
            More repositories, system utilities, and coursework live on GitHub.
          </p>
          <a
            href={profile.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-border-strong bg-surface-elevated px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
          >
            <Github className="h-4 w-4 text-muted" aria-hidden="true" />
            <span>Browse all repositories on GitHub</span>
            <ArrowUpRight
              className="h-4 w-4 text-subtle"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
