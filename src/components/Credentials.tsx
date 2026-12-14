import { ArrowUpRight, Award } from "lucide-react";
import { achievements, certifications } from "@/data/portfolio";

export default function Credentials() {
  return (
    <section
      id="credentials"
      aria-labelledby="credentials-heading"
      className="w-full border-t border-border bg-surface py-16 md:py-24"
    >
      <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <header className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-accent">
            Recognition
          </p>
          <h2
            id="credentials-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            Achievements &amp; Certifications
          </h2>
        </header>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {achievements.map((ach) => {
            const isHonor =
              ach.subheading.includes("Finalist") ||
              ach.subheading.includes("Winner");

            return (
              <article
                key={ach.heading}
                className="flex flex-col justify-between rounded-2xl border border-border bg-surface-elevated p-5 transition-colors hover:border-border-strong"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-xs font-semibold ${
                        isHonor ? "text-highlight" : "text-accent"
                      }`}
                    >
                      {ach.subheading}
                    </span>
                    <span className="font-mono text-xs text-subtle">
                      {ach.year}
                    </span>
                  </div>

                  <h3 className="mt-2.5 font-display text-lg font-bold leading-snug tracking-tight text-foreground">
                    {ach.heading}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {ach.detail}
                  </p>
                </div>

                {ach.url && (
                  <a
                    href={ach.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-accent transition-colors hover:text-accent-hover"
                  >
                    <span>{ach.urlLabel ?? "Verify Profile"}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </article>
            );
          })}
        </div>

        <div className="mt-14">
          <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-subtle">
            Certifications
          </h3>

          <ol className="mt-5 grid gap-x-10 divide-y divide-border border-y border-border md:grid-cols-2 md:divide-y-0">
            {certifications.map((cert, idx) => (
              <li
                key={`${cert.issuer}-${cert.title}`}
                className="flex items-start justify-between gap-4 py-5 md:border-b md:border-border md:nth-last-[-n+2]:border-b-0"
              >
                <div className="flex items-start gap-3.5">
                  <span className="pt-0.5 font-mono text-xs font-semibold text-subtle">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h4 className="font-display text-base font-bold tracking-tight text-foreground">
                      {cert.title}
                    </h4>
                    <p
                      className={`mt-1 text-sm ${
                        cert.highlight
                          ? "font-medium text-highlight"
                          : "text-muted"
                      }`}
                    >
                      {cert.detail}
                    </p>
                  </div>
                </div>

                <span
                  className={`inline-flex shrink-0 items-center gap-1 rounded-md px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider ${
                    cert.highlight
                      ? "bg-highlight-soft text-highlight"
                      : "border border-border bg-surface-elevated text-muted"
                  }`}
                >
                  {cert.highlight && (
                    <Award className="h-3 w-3" aria-hidden="true" />
                  )}
                  <span>{cert.issuer}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
