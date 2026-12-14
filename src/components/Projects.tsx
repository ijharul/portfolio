import Image from "next/image";
import { ArrowUpRight, Github } from "lucide-react";
import { profile, projects } from "@/data/portfolio";

export default function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="w-full border-t border-border py-16 md:py-24"
    >
      <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <header className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-accent">
            Selected Work
          </p>
          <h2
            id="projects-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            Featured Projects
          </h2>
        </header>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.slug}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface-elevated transition-all duration-200 hover:-translate-y-0.5 hover:border-border-strong hover:shadow-sm"
            >
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${project.title} live site`}
                className="relative block aspect-[16/10] w-full overflow-hidden border-b border-border bg-surface"
              >
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </a>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-display text-lg font-bold tracking-tight text-foreground">
                    {project.title}
                  </h3>
                  <span className="shrink-0 font-mono text-[11px] text-subtle">
                    {project.year}
                  </span>
                </div>

                <p className="mt-0.5 text-xs font-semibold text-accent">
                  {project.subtitle}
                </p>

                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {project.description}
                </p>

                <p className="mt-3.5 font-mono text-[11px] leading-relaxed text-subtle">
                  {project.tech.join(" · ")}
                </p>

                <div className="mt-auto flex items-center gap-4 border-t border-border pt-4 text-sm font-semibold">
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${project.title} live demo`}
                    className="inline-flex items-center gap-1 text-accent transition-colors hover:text-accent-hover"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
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

        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-xl border border-border bg-surface px-6 py-4 sm:flex-row sm:items-center">
          <p className="text-sm text-muted">
            For more projects, experiments, and open-source work, visit my
            GitHub profile.
          </p>
          <a
            href={profile.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent-hover"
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
