import { MapPin } from "lucide-react";
import { experiences } from "@/data/portfolio";

export default function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-t border-border py-20 md:py-24"
    >
      <div className="mx-auto max-w-5xl px-6">
        <header>
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-accent">
            Experience
          </p>
          <h2
            id="experience-heading"
            className="mt-2.5 font-serif text-3xl font-normal tracking-tight text-foreground sm:text-4xl"
          >
            Where I&apos;ve Built &amp; Contributed
          </h2>
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted">
            Production internship engineering, national-level hackathon
            delivery, and sustained open-source collaboration.
          </p>
        </header>

        <ol className="mt-10 grid gap-5 md:grid-cols-2">
          {experiences.map((exp) =>
            exp.current ? (
              <li
                key={`${exp.organization}-${exp.role}`}
                className="relative overflow-hidden rounded-2xl border border-border-strong bg-surface-elevated p-6 shadow-xs sm:p-8 md:col-span-2"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[3px] bg-accent"
                />

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center rounded-md bg-accent-soft px-2.5 py-0.5 text-xs font-medium text-accent">
                      Current Role
                    </span>
                    <span className="inline-flex items-center rounded-md border border-border bg-surface px-2.5 py-0.5 text-xs text-muted">
                      {exp.type}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
                    <span className="font-mono text-muted">{exp.period}</span>
                    {exp.location && (
                      <span className="inline-flex items-center gap-1 text-subtle">
                        <MapPin
                          className="h-3.5 w-3.5 shrink-0 text-accent"
                          aria-hidden="true"
                        />
                        <span>{exp.location}</span>
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                  <h3 className="font-serif text-2xl font-normal tracking-tight text-foreground">
                    {exp.role}
                  </h3>
                  <span aria-hidden="true" className="text-border-strong">
                    ·
                  </span>
                  <p className="text-sm font-medium text-accent">
                    {exp.organization}
                  </p>
                </div>

                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted sm:text-[15px]">
                  {exp.summary}
                </p>

                <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-muted">
                  {exp.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {exp.stack && exp.stack.length > 0 && (
                  <ul
                    aria-label={`${exp.organization} stack`}
                    className="mt-6 flex flex-wrap gap-1.5 border-t border-border pt-5"
                  >
                    {exp.stack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-md bg-surface px-2.5 py-1 text-xs text-muted"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ) : (
              <li
                key={`${exp.organization}-${exp.role}`}
                className="flex flex-col rounded-2xl border border-border bg-surface-elevated p-6 transition-colors hover:border-border-strong"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center rounded-md border border-border bg-surface px-2.5 py-0.5 text-xs text-muted">
                    {exp.type}
                  </span>
                  <span className="font-mono text-xs text-subtle">
                    {exp.period}
                  </span>
                </div>

                <h3 className="mt-4 font-serif text-xl font-normal tracking-tight text-foreground">
                  {exp.role}
                </h3>

                <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm">
                  <p className="font-medium text-muted">{exp.organization}</p>
                  {exp.location && (
                    <>
                      <span aria-hidden="true" className="text-border-strong">
                        ·
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs text-subtle">
                        <MapPin
                          className="h-3 w-3 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{exp.location}</span>
                      </span>
                    </>
                  )}
                </div>

                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {exp.summary}
                </p>

                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted">
                  {exp.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-subtle"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {exp.stack && exp.stack.length > 0 && (
                  <ul
                    aria-label={`${exp.organization} stack`}
                    className="mt-auto flex flex-wrap gap-1.5 pt-5"
                  >
                    {exp.stack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-md bg-surface px-2.5 py-0.5 text-xs text-muted"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ),
          )}
        </ol>
      </div>
    </section>
  );
}
