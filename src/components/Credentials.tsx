import { ArrowUpRight, Award } from "lucide-react";
import { achievements, certifications } from "@/data/portfolio";

export default function Credentials() {
  return (
    <section
      id="credentials"
      aria-labelledby="credentials-heading"
      className="border-t border-border py-20 md:py-24"
    >
      <div className="mx-auto max-w-5xl px-6">
        <header className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-accent">
            Recognition
          </p>
          <h2
            id="credentials-heading"
            className="mt-3 font-serif text-3xl font-medium tracking-tight text-foreground sm:text-4xl"
          >
            Achievements &amp; Certifications
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            Algorithmic problem-solving milestones, national competition finals,
            and verified technical certifications.
          </p>
        </header>

        <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:items-start">
          <div>
            <div className="mb-4 flex items-baseline justify-between gap-4">
              <h3 className="font-serif text-xl font-medium tracking-tight text-foreground">
                Achievements
              </h3>
              <span className="font-mono text-xs text-subtle">
                {achievements.length} milestones
              </span>
            </div>

            <ul className="divide-y divide-border rounded-2xl border border-border bg-surface-elevated shadow-xs">
              {achievements.map((ach) => (
                <li key={ach.title} className="p-5 sm:p-6">
                  <div className="flex items-baseline justify-between gap-4">
                    <h4 className="text-sm font-semibold leading-snug text-foreground sm:text-base">
                      {ach.title}
                    </h4>
                    <span className="shrink-0 font-mono text-xs text-subtle">
                      {ach.year}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    {ach.detail}
                  </p>
                  {ach.url ? (
                    <div className="mt-3">
                      <a
                        href={ach.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-accent-hover hover:decoration-accent"
                      >
                        <span>{ach.urlLabel ?? "View credential"}</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                      </a>
                    </div>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="mb-4 flex items-baseline justify-between gap-4">
              <h3 className="font-serif text-xl font-medium tracking-tight text-foreground">
                Certifications
              </h3>
              <span className="font-mono text-xs text-subtle">
                {certifications.length} credentials
              </span>
            </div>

            <ul className="divide-y divide-border rounded-2xl border border-border bg-surface-elevated shadow-xs">
              {certifications.map((cert) => (
                <li
                  key={`${cert.issuer}-${cert.title}`}
                  className="p-5 sm:p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
                    <h4 className="text-sm font-semibold leading-snug text-foreground sm:text-base">
                      {cert.title}
                    </h4>
                    <span
                      className={
                        cert.highlight
                          ? "inline-flex shrink-0 items-center gap-1 rounded-md border border-highlight/20 bg-highlight-soft px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-highlight"
                          : "inline-flex shrink-0 items-center rounded-md border border-border bg-surface px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wider text-muted"
                      }
                    >
                      {cert.highlight ? (
                        <Award className="h-3 w-3" aria-hidden="true" />
                      ) : null}
                      <span>{cert.issuer}</span>
                    </span>
                  </div>
                  <p
                    className={
                      cert.highlight
                        ? "mt-1.5 text-sm font-medium leading-relaxed text-highlight"
                        : "mt-1.5 text-sm leading-relaxed text-muted"
                    }
                  >
                    {cert.detail}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
