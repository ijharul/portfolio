import Image from "next/image";
import { ArrowUpRight, Github } from "lucide-react";
import { profile, projects } from "@/data/portfolio";

export default function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="w-full border-t border-border bg-background py-16 md:py-24"
    >
      <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-accent">
              Selected Work
            </p>
            <h2
              id="projects-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
            >
              Featured Projects
            </h2>
          </div>
          <p className="max-w-md text-sm text-muted">
            Three deployed full-stack builds focused on clean APIs, security,
            and real-time interactions.
          </p>
        </header>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {projects.map((project, idx) => (
            <article
              key={project.slug}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface-elevated transition-all duration-200 hover:-translate-y-1 hover:border-foreground/30 hover:shadow-md"
            >
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${project.title} live site`}
                className="block border-b border-border bg-surface p-2.5 pb-0"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-t-xl border border-b-0 border-border bg-background">
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
              </a>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-baseline justify-between gap-2">
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono text-xs font-semibold text-accent">
                      0{idx + 1}
                    </span>
                    <h3 className="font-display text-lg font-bold tracking-tight text-foreground">
                      {project.title}
                    </h3>
                  </div>
                  <span className="shrink-0 font-mono text-[11px] text-subtle">
                    {project.year}
                  </span>
                </div>

                <p className="mt-1 text-xs font-semibold text-muted">
                  {project.subtitle}
                </p>

                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {project.description}
                </p>

                <p className="mt-3.5 font-mono text-[11px] leading-relaxed text-subtle">
                  {project.tech.join(" · ")}
                </p>

                <div className="mt-auto flex items-center justify-between gap-3 border-t border-border pt-4 text-sm font-semibold">
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${project.title} live demo`}
                    className="group/link inline-flex items-center gap-1 text-foreground transition-colors hover:text-accent"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight
                      className="h-4 w-4 text-accent transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.title} source code on GitHub`}
                    className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-foreground"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <span>Code</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-border bg-ink px-6 py-5 text-ink-foreground sm:flex-row sm:items-center">
          <div>
            <p className="font-display text-base font-bold tracking-tight text-ink-foreground">
              Want to see more projects and source code?
            </p>
            <p className="mt-0.5 text-xs text-ink-muted sm:text-sm">
              Browse additional builds, practice repos, and open-source
              contributions on GitHub.
            </p>
          </div>
          <a
            href={profile.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent-hover active:scale-[0.98]"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            <span>Go to GitHub</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
