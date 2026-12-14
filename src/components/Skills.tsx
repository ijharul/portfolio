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
      className="w-full border-t border-border bg-surface/65 py-16 md:py-24"
    >
      <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <header className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-accent">
            Skills
          </p>
          <h2
            id="skills-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            Technical Skills
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
            Focused core stack across application engineering, databases,
            security, and CS fundamentals.
          </p>
        </header>

        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group) => {
            const Icon = groupIcons[group.id];
            return (
              <div key={group.id} className="border-t-2 border-border pt-5">
                <div className="flex items-center gap-2.5">
                  <Icon
                    className="h-4 w-4 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <h3 className="font-display text-base font-bold tracking-tight text-foreground">
                    {group.category}
                  </h3>
                </div>

                <ul
                  aria-label={group.category}
                  className="mt-4 space-y-2.5 text-sm text-muted"
                >
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 font-medium text-foreground/90"
                    >
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent/70"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="mt-12 border-t border-border pt-6">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-accent">
              Production Systems @ YoForex
            </span>
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-muted">
              {productionSystems.map((system) => (
                <li key={system} className="text-foreground">
                  {system}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
