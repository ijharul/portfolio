import { GraduationCap } from "lucide-react";
import { education } from "@/data/portfolio";

export default function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="w-full border-t border-border py-16 md:py-24"
    >
      <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <header className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-accent">
            Academic Background
          </p>
          <h2
            id="education-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            Education
          </h2>
        </header>

        <ol className="mt-10 grid gap-6 md:grid-cols-3">
          {education.map((item) => (
            <li
              key={`${item.degree}-${item.period}`}
              className={`flex flex-col justify-between rounded-2xl border p-6 ${
                item.primary
                  ? "border-accent/40 bg-accent-soft/40"
                  : "border-border bg-surface-elevated"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-subtle">
                    {item.period}
                  </span>
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-subtle">
                    {item.board}
                  </span>
                </div>

                <p className="mt-4 font-display text-2xl font-bold tracking-tight text-accent">
                  {item.score}
                </p>

                <h3 className="mt-2 font-display text-lg font-bold leading-snug tracking-tight text-foreground">
                  {item.degree}
                </h3>

                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  {item.institution}
                </p>
              </div>

              {item.primary && (
                <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-accent">
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  <span>Current Undergraduate Degree</span>
                </div>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
