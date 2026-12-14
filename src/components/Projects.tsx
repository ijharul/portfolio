import { ArrowUpRight, Github } from "lucide-react";
import { profile, projects } from "@/data/portfolio";
import ProjectGrid from "./ProjectGrid";

export default function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-t border-border py-16 md:py-24"
    >
      <div className="mx-auto w-full px-5 sm:px-8 lg:px-12 xl:px-16">
        <header className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              Selected Work
            </p>
            <h2
              id="projects-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl"
            >
              Featured Applications
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">
              Production-deployed full-stack platforms, encrypted credential
              vaults, and real-time web applications built for clarity and
              dependability.
            </p>
          </div>

          <a
            href={profile.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit shrink-0 items-center gap-2 rounded-xl border border-border-strong bg-surface-elevated px-4 py-2.5 text-sm font-semibold text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:text-accent"
          >
            <Github className="h-4 w-4 text-muted" aria-hidden="true" />
            <span>All Repositories on GitHub</span>
            <ArrowUpRight
              className="h-4 w-4 text-subtle"
              aria-hidden="true"
            />
          </a>
        </header>

        <div className="mt-10">
          <ProjectGrid projects={projects} />
        </div>
      </div>
    </section>
  );
}
