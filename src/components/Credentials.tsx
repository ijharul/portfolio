import { ArrowUpRight, Award, BadgeCheck, Trophy } from "lucide-react";
import { achievements, certifications } from "@/data/portfolio";

export default function Credentials() {
  return (
    <section
      id="credentials"
      aria-labelledby="credentials-heading"
      className="border-t border-border py-16 md:py-24"
    >
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
        <header className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-accent"
              />
              <span>Recognition &amp; Certifications</span>
            </p>
            <h2
              id="credentials-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl"
            >
              Achievements &amp; Credentials
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              Algorithmic problem-solving benchmarks, national hackathon finals,
              open-source recognition, and verified technical certifications.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface-elevated px-4 py-2.5 shadow-xs">
              <span className="font-mono text-sm font-bold text-foreground">
                {achievements.length}
              </span>
              <span className="text-xs font-medium text-muted">Milestones</span>
            </div>
            <div className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface-elevated px-4 py-2.5 shadow-xs">
              <span className="font-mono text-sm font-bold text-highlight">
                {certifications.length}
              </span>
              <span className="text-xs font-medium text-muted">
                Certifications
              </span>
            </div>
          </div>
        </header>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <div className="mb-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent-soft text-accent">
                  <Trophy className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="font-display text-xl font-bold tracking-tight text-foreground">
                  Achievements
                </h3>
              </div>
              <span className="font-mono text-xs text-subtle">
                {achievements.length} highlights
              </span>
            </div>

            <ul className="space-y-4">
              {achievements.map((ach) => {
                const isCompetitionHonor =
                  ach.subheading.includes("Finalist") ||
                  ach.subheading.includes("Winner");

                return (
                  <li
                    key={ach.heading}
                    className="group rounded-2xl border border-border bg-surface-elevated p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-sm sm:p-6"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h4 className="font-display text-lg font-bold leading-snug tracking-tight text-foreground">
                        {ach.heading}
                      </h4>
                      <span className="shrink-0 rounded-md border border-border bg-surface px-2.5 py-0.5 font-mono text-xs font-medium text-subtle">
                        {ach.year}
                      </span>
                    </div>

                    <div className="mt-2">
                      <span
                        className={
                          isCompetitionHonor
                            ? "inline-flex items-center rounded-lg border border-highlight/20 bg-highlight-soft px-2.5 py-1 text-xs font-semibold text-highlight"
                            : "inline-flex items-center rounded-lg bg-accent-soft px-2.5 py-1 text-xs font-semibold text-accent"
                        }
                      >
                        {ach.subheading}
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {ach.detail}
                    </p>

                    {ach.url ? (
                      <div className="mt-4">
                        <a
                          href={ach.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-accent/30 bg-accent-soft/70 px-3.5 py-2 text-xs font-semibold text-accent transition-colors duration-150 hover:border-accent hover:bg-accent hover:text-accent-foreground"
                        >
                          <span>{ach.urlLabel ?? "Verify Credential"}</span>
                          <ArrowUpRight
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        </a>
                      </div>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <div className="mb-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-highlight-soft text-highlight">
                  <Award className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="font-display text-xl font-bold tracking-tight text-foreground">
                  Certifications
                </h3>
              </div>
              <span className="font-mono text-xs text-subtle">
                {certifications.length} verified
              </span>
            </div>

            <ul className="grid gap-4 sm:grid-cols-2">
              {certifications.map((cert) => {
                const isNptel = cert.issuer === "NPTEL";

                return (
                  <li
                    key={`${cert.issuer}-${cert.title}`}
                    className={
                      cert.highlight
                        ? "relative flex flex-col justify-between overflow-hidden rounded-2xl border border-highlight/35 bg-surface-elevated p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-highlight/60 hover:shadow-sm"
                        : "flex flex-col justify-between rounded-2xl border border-border bg-surface-elevated p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-border-strong hover:shadow-sm"
                    }
                  >
                    {cert.highlight ? (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 top-0 h-1 bg-highlight"
                      />
                    ) : null}

                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={
                            cert.highlight
                              ? "inline-flex items-center gap-1.5 rounded-lg border border-highlight/20 bg-highlight-soft px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-highlight"
                              : isNptel
                                ? "inline-flex items-center gap-1.5 rounded-lg bg-accent-soft px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-accent"
                                : "inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-muted"
                          }
                        >
                          {cert.highlight ? (
                            <Award className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : (
                            <BadgeCheck
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          )}
                          <span>{cert.issuer}</span>
                        </span>

                        {cert.highlight ? (
                          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-highlight">
                            Top Merit
                          </span>
                        ) : null}
                      </div>

                      <h4 className="mt-4 font-display text-base font-bold leading-snug tracking-tight text-foreground sm:text-lg">
                        {cert.title}
                      </h4>
                    </div>

                    <p
                      className={
                        cert.highlight
                          ? "mt-3 border-t border-border pt-3 text-sm font-medium leading-relaxed text-highlight"
                          : "mt-3 border-t border-border pt-3 text-sm leading-relaxed text-muted"
                      }
                    >
                      {cert.detail}
                    </p>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
