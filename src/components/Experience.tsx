import {
  Building2,
  GitPullRequest,
  Layers,
  MapPin,
  TrendingUp,
  Trophy,
} from "lucide-react";
import { experiences } from "@/data/portfolio";

export default function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-t border-border bg-surface/55 py-16 md:py-24"
    >
      <div className="mx-auto w-full px-5 sm:px-8 lg:px-12 xl:px-16">
        <header className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              Experience &amp; Milestones
            </p>
            <h2
              id="experience-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl"
            >
              Where I&apos;ve Built &amp; Shipped
            </h2>
          </div>

          <p className="max-w-xl text-base leading-relaxed text-muted">
            Production internship engineering, national hackathon prototyping,
            and collaborative open-source software delivery.
          </p>
        </header>

        <ol className="mt-10 grid gap-6 lg:grid-cols-2">
          {experiences.map((exp) =>
            exp.current ? (
              <li
                key={`${exp.heading}-${exp.subheading}`}
                className="relative overflow-hidden rounded-3xl border border-border-strong bg-surface-elevated p-6 shadow-sm sm:p-8 lg:col-span-2 lg:p-10"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1 w-full bg-accent"
                />

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      />
                      <span>Current Role</span>
                    </span>
                    <span className="inline-flex items-center rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs font-medium text-muted">
                      {exp.type}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs">
                    <span className="font-mono font-medium text-foreground">
                      {exp.period}
                    </span>
                    {exp.location && (
                      <span className="inline-flex items-center gap-1.5 text-muted">
                        <MapPin
                          className="h-3.5 w-3.5 shrink-0 text-accent"
                          aria-hidden="true"
                        />
                        <span>{exp.location}</span>
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2">
                  <h3 className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                    {exp.heading}
                  </h3>
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-1 text-sm font-semibold text-accent">
                    <Building2
                      className="h-3.5 w-3.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{exp.subheading}</span>
                  </span>
                </div>

                <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">
                  {exp.summary}
                </p>

                {exp.products && exp.products.length > 0 ? (
                  <div className="mt-7 grid gap-5 lg:grid-cols-2">
                    {exp.products.map((product, idx) => (
                      <div
                        key={product.name}
                        className="flex flex-col rounded-2xl border border-border bg-background/80 p-5 transition-colors hover:border-accent/50 sm:p-6"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2.5">
                            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-soft text-accent">
                              {idx === 0 ? (
                                <TrendingUp
                                  className="h-4 w-4"
                                  aria-hidden="true"
                                />
                              ) : (
                                <Layers
                                  className="h-4 w-4"
                                  aria-hidden="true"
                                />
                              )}
                            </span>
                            <h4 className="font-display text-xl font-bold tracking-tight text-foreground">
                              {product.name}
                            </h4>
                          </div>

                          <span
                            className={`inline-flex items-center rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold ${
                              idx === 0
                                ? "bg-accent-soft text-accent"
                                : "border border-border bg-surface text-muted"
                            }`}
                          >
                            {product.status}
                          </span>
                        </div>

                        <p className="mt-2 text-xs font-semibold uppercase tracking-[0.1em] text-accent">
                          {product.tagline}
                        </p>

                        <p className="mt-3 text-sm leading-relaxed text-muted">
                          {product.description}
                        </p>

                        <ul className="mt-4 space-y-2 text-sm leading-relaxed text-foreground/90">
                          {product.highlights.map((item) => (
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
                          aria-label={`${product.name} capabilities`}
                          className="mt-auto flex flex-wrap gap-1.5 pt-5"
                        >
                          {product.stack.map((chip) => (
                            <li
                              key={chip}
                              className="rounded-md border border-border bg-surface px-2.5 py-0.5 font-mono text-[11px] font-medium text-muted"
                            >
                              {chip}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="mt-6 grid gap-4 md:grid-cols-3">
                    {exp.highlights.map((item, idx) => (
                      <div
                        key={item}
                        className="flex flex-col rounded-xl border border-border bg-background/70 p-4 transition-colors hover:border-border-strong"
                      >
                        <span className="font-mono text-xs font-semibold text-accent">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <p className="mt-2 text-sm leading-relaxed text-foreground/90">
                          {item}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {exp.stack && exp.stack.length > 0 && (
                  <ul
                    aria-label={`${exp.subheading} technology stack`}
                    className="mt-6 flex flex-wrap gap-2 border-t border-border pt-6"
                  >
                    {exp.stack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-lg border border-border bg-surface px-3 py-1 font-mono text-xs font-medium text-muted"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ) : (
              <li
                key={`${exp.heading}-${exp.subheading}`}
                className="flex flex-col rounded-3xl border border-border bg-surface-elevated p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-border-strong hover:shadow-sm sm:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs font-medium text-muted">
                    {exp.type === "Hackathon" ? (
                      <Trophy
                        className="h-3.5 w-3.5 shrink-0 text-highlight"
                        aria-hidden="true"
                      />
                    ) : (
                      <GitPullRequest
                        className="h-3.5 w-3.5 shrink-0 text-accent"
                        aria-hidden="true"
                      />
                    )}
                    <span>{exp.type}</span>
                  </span>

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                    <span className="font-mono font-medium text-subtle">
                      {exp.period}
                    </span>
                    {exp.location && (
                      <span className="inline-flex items-center gap-1 text-subtle">
                        <MapPin
                          className="h-3 w-3 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{exp.location}</span>
                      </span>
                    )}
                  </div>
                </div>

                <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-foreground">
                  {exp.heading}
                </h3>

                <p
                  className={`mt-2.5 inline-flex w-fit items-center rounded-md px-2.5 py-1 text-xs font-semibold ${
                    exp.type === "Hackathon"
                      ? "bg-highlight-soft text-highlight"
                      : "bg-accent-soft text-accent"
                  }`}
                >
                  {exp.subheading}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-muted sm:text-[15px]">
                  {exp.summary}
                </p>

                <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-muted">
                  {exp.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                          exp.type === "Hackathon"
                            ? "bg-highlight"
                            : "bg-accent"
                        }`}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {exp.stack && exp.stack.length > 0 && (
                  <div className="mt-auto pt-6">
                    <ul
                      aria-label={`${exp.heading} technology stack`}
                      className="flex flex-wrap gap-2 border-t border-border pt-5"
                    >
                      {exp.stack.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-lg border border-border bg-surface px-2.5 py-1 font-mono text-xs text-muted"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            ),
          )}
        </ol>
      </div>
    </section>
  );
}
