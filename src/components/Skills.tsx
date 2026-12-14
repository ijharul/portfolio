import { education, skillGroups } from "@/data/portfolio";

export default function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-t border-border py-20 md:py-24"
    >
      <div className="mx-auto max-w-5xl px-6">
        <header className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-accent">
            Capabilities
          </p>
          <h2
            id="skills-heading"
            className="mt-3 font-serif text-3xl font-medium tracking-tight text-foreground sm:text-4xl"
          >
            Technical Skills &amp; Education
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            Core programming languages, full-stack frameworks, computer science
            fundamentals, and formal academic foundation.
          </p>
        </header>

        <div className="mt-10 divide-y divide-border rounded-2xl border border-border bg-surface-elevated shadow-xs">
          {skillGroups.map((group) => (
            <div
              key={group.category}
              className="grid gap-3 px-6 py-5 md:grid-cols-[200px_1fr] md:items-baseline"
            >
              <h3 className="text-sm font-semibold text-foreground">
                {group.category}
              </h3>
              <ul className="flex flex-wrap gap-2" aria-label={group.category}>
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-border bg-background px-2.5 py-1 text-xs font-medium text-muted"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14">
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="font-serif text-xl font-medium tracking-tight text-foreground sm:text-2xl">
              Education
            </h3>
            <span className="text-xs font-medium uppercase tracking-[0.14em] text-subtle">
              Academic Record
            </span>
          </div>

          <ol className="mt-5 grid gap-4 md:grid-cols-3">
            {education.map((item, index) => {
              const isPrimary = index === 0;

              return (
                <li
                  key={`${item.degree}-${item.period}`}
                  className={
                    isPrimary
                      ? "flex flex-col justify-between rounded-xl border border-border-strong bg-surface-elevated p-5 shadow-xs"
                      : "flex flex-col justify-between rounded-xl border border-border bg-surface-elevated p-5"
                  }
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs text-subtle">
                        {item.period}
                      </span>
                      <span
                        className={
                          isPrimary
                            ? "inline-flex shrink-0 items-center rounded-md bg-accent-soft px-2.5 py-1 font-mono text-xs font-semibold text-accent"
                            : "inline-flex shrink-0 items-center rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-xs font-medium text-foreground"
                        }
                      >
                        {item.score}
                      </span>
                    </div>

                    <h4 className="mt-4 text-sm font-semibold leading-snug text-foreground sm:text-base">
                      {item.degree}
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                      {item.institution}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-border pt-3">
                    <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-subtle">
                      {item.board}
                    </span>
                    {isPrimary ? (
                      <span className="text-xs font-medium text-accent">
                        Undergraduate
                      </span>
                    ) : null}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
