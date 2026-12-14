import { ArrowUpRight, Award, BadgeCheck } from "lucide-react";
import { achievements, certifications } from "@/data/portfolio";

export default function Credentials() {
  return (
    <section
      id="credentials"
      aria-labelledby="credentials-heading"
      className="w-full border-t border-border bg-surface/65 py-16 md:py-24"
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

        <div className="mt-10">
          <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-subtle">
            Key Achievements
          </h3>

          <ul className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {achievements.map((ach) => {
              const isHonor =
                ach.subheading.includes("Finalist") ||
                ach.subheading.includes("Winner");

              return (
                <li
                  key={ach.heading}
                  className="flex flex-col justify-between rounded-2xl border border-border bg-surface-elevated p-5"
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

                    <h4 className="mt-2.5 font-display text-lg font-bold leading-snug tracking-tight text-foreground">
                      {ach.heading}
                    </h4>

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
                </li>
              );
            })}
          </ul>
        </div>

        <div className="mt-14">
          <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-subtle">
            Certifications
          </h3>

          <ul className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((cert) => (
              <li
                key={`${cert.issuer}-${cert.title}`}
                className="flex flex-col justify-between rounded-2xl border border-border bg-surface-elevated p-5"
              >
                <div>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider ${
                      cert.highlight
                        ? "bg-highlight-soft text-highlight"
                        : "bg-accent-soft text-accent"
                    }`}
                  >
                    {cert.highlight ? (
                      <Award className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>{cert.issuer}</span>
                  </span>

                  <h4 className="mt-3.5 font-display text-base font-bold leading-snug tracking-tight text-foreground">
                    {cert.title}
                  </h4>
                </div>

                <p
                  className={`mt-2.5 text-sm leading-relaxed ${
                    cert.highlight ? "font-medium text-highlight" : "text-muted"
                  }`}
                >
                  {cert.detail}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
