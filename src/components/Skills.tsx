import {
  Code2,
  Layout,
  Server,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import {
  productionSystems,
  skillGroups,
  type SkillGroup,
} from "@/data/portfolio";

const groupIcons: Record<SkillGroup["id"], LucideIcon> = {
  languages: Code2,
  frontend: Layout,
  backend: Server,
  core: ShieldCheck,
};

export default function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="w-full border-t border-border bg-surface py-16 md:py-24"
    >
      <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-accent">
              Capabilities
            </p>
            <h2
              id="skills-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
            >
              Technical Skills
            </h2>
          </div>
          <p className="max-w-md text-sm text-muted">
            Core languages, full-stack frameworks, relational &amp; NoSQL
            databases, and computer science fundamentals.
          </p>
        </header>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group, idx) => {
            const Icon = groupIcons[group.id];
            return (
              <div
                key={group.id}
                className="flex flex-col rounded-2xl border border-border bg-surface-elevated p-6 transition-colors hover:border-border-strong"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent-soft text-accent">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs text-subtle">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-lg font-bold tracking-tight text-foreground">
                  {group.category}
                </h3>

                <ul
                  aria-label={group.category}
                  className="mt-4 flex flex-wrap gap-2"
                >
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-md border border-border bg-surface px-2.5 py-1 text-xs font-medium text-foreground transition-colors hover:border-accent/50"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex flex-col gap-3 rounded-2xl border border-border bg-surface-elevated px-6 py-4 lg:flex-row lg:items-center lg:justify-between">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-accent">
            Production Systems @ YoForex
          </span>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-foreground">
            {productionSystems.map((system) => (
              <li key={system} className="inline-flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-accent"
                />
                <span>{system}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
