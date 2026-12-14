import {
  Code2,
  Cpu,
  Database,
  GraduationCap,
  Layers,
  Layout,
  Server,
  ShieldCheck,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { education, skillGroups, type SkillGroup } from "@/data/portfolio";

const groupIcons: Record<SkillGroup["id"], LucideIcon> = {
  languages: Code2,
  frontend: Layout,
  backend: Server,
  security: ShieldCheck,
  databases: Database,
  "core-cs": Cpu,
  systems: Layers,
  tools: Wrench,
};

const groupSpanClasses: Partial<Record<SkillGroup["id"], string>> = {
  systems: "lg:col-span-2 xl:col-span-1",
};

export default function Skills() {
  const totalSkills = skillGroups.reduce(
    (count, group) => count + group.items.length,
    0,
  );

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-t border-border bg-surface/55 py-16 md:py-24"
    >
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
        <header className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-accent"
              />
              <span>Technical Stack</span>
            </p>
            <h2
              id="skills-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl"
            >
              Skills &amp; Engineering Toolkit
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              Core programming languages, component-driven web interfaces,
              modular backend systems, security practices, and computer science
              fundamentals.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface-elevated px-4 py-2.5 shadow-xs">
              <span className="font-mono text-sm font-bold text-foreground">
                {skillGroups.length}
              </span>
              <span className="text-xs font-medium text-muted">
                Core Domains
              </span>
            </div>
            <div className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface-elevated px-4 py-2.5 shadow-xs">
              <span className="font-mono text-sm font-bold text-accent">
                {totalSkills}
              </span>
              <span className="text-xs font-medium text-muted">
                Technologies
              </span>
            </div>
          </div>
        </header>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {skillGroups.map((group) => {
            const Icon = groupIcons[group.id];
            const spanClass = groupSpanClasses[group.id] ?? "";

            return (
              <article
                key={group.id}
                className={`group flex flex-col rounded-2xl border border-border bg-surface-elevated p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-sm ${spanClass}`.trim()}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent transition-colors duration-200 group-hover:bg-accent group-hover:text-accent-foreground">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="inline-flex items-center rounded-full border border-border bg-surface px-2.5 py-0.5 font-mono text-xs font-semibold text-subtle">
                    {group.items.length}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-lg font-bold tracking-tight text-foreground">
                  {group.category}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  {group.summary}
                </p>

                <ul
                  aria-label={group.category}
                  className="mt-4 flex flex-wrap gap-2 pt-1"
                >
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-lg border border-border bg-background px-2.5 py-1 text-xs font-medium text-foreground transition-colors duration-150 group-hover:border-border-strong"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        <div className="mt-14">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent-soft text-accent">
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
              </span>
              <h3 className="font-display text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                Academic Background
              </h3>
            </div>
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-subtle">
              Formal Education
            </span>
          </div>

          <ol className="mt-5 grid gap-5 md:grid-cols-3">
            {education.map((item) => (
              <li
                key={`${item.degree}-${item.period}`}
                className={
                  item.primary
                    ? "relative flex flex-col justify-between overflow-hidden rounded-2xl border border-accent/40 bg-surface-elevated p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/70 hover:shadow-sm"
                    : "flex flex-col justify-between rounded-2xl border border-border bg-surface-elevated p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-border-strong hover:shadow-sm"
                }
              >
                {item.primary ? (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-1 bg-accent"
                  />
                ) : null}

                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs text-subtle">
                      {item.period}
                    </span>
                    <span
                      className={
                        item.primary
                          ? "inline-flex shrink-0 items-center rounded-lg bg-accent-soft px-3 py-1 font-mono text-xs font-semibold text-accent"
                          : "inline-flex shrink-0 items-center rounded-lg border border-border bg-surface px-3 py-1 font-mono text-xs font-semibold text-foreground"
                      }
                    >
                      {item.score}
                    </span>
                  </div>

                  <h4 className="mt-4 font-display text-base font-bold leading-snug tracking-tight text-foreground sm:text-lg">
                    {item.degree}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    {item.institution}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-2 border-t border-border pt-3.5">
                  <span className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-subtle">
                    {item.board}
                  </span>
                  {item.primary ? (
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-accent"
                      />
                      <span>Undergraduate</span>
                    </span>
                  ) : null}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
