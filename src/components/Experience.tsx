import { MapPin } from "lucide-react";
import { experiences } from "@/data/portfolio";

export default function Experience() {
  const currentExp = experiences.find((item) => item.current);
  const milestoneExps = experiences.filter((item) => !item.current);

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="w-full border-t border-border bg-surface/65 py-16 md:py-24"
    >
      <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <header className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-accent">
            Experience
          </p>
          <h2
            id="experience-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            Where I&apos;ve Built &amp; Shipped
          </h2>
        </header>

        {currentExp && (
          <div className="mt-10 grid gap-8 border-t border-border pt-10 lg:grid-cols-[320px_1fr] lg:gap-12">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-2.5 py-0.5 font-semibold text-accent">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-accent"
                  />
                  Current Role
                </span>
                <span className="font-mono text-subtle">
                  {currentExp.period}
                </span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-foreground">
                {currentExp.heading}
              </h3>
              <p className="mt-1 text-base font-semibold text-accent">
                {currentExp.subheading}
              </p>

              {currentExp.location && (
                <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-subtle">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{currentExp.location}</span>
                </p>
              )}

              <p className="mt-4 text-sm leading-relaxed text-muted">
                {currentExp.summary}
              </p>
            </div>

            <div className="grid gap-10 md:grid-cols-2">
              {currentExp.products?.map((product, idx) => (
                <div
                  key={product.name}
                  className={`border-l-2 pl-5 ${
                    idx === 0 ? "border-accent" : "border-border-strong"
                  }`}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-display text-xl font-bold tracking-tight text-foreground">
                      {product.name}
                    </h4>
                    <span
                      className={`font-mono text-[11px] font-semibold uppercase tracking-wider ${
                        idx === 0 ? "text-accent" : "text-subtle"
                      }`}
                    >
                      {product.status}
                    </span>
                  </div>

                  <p className="mt-1 text-sm font-medium text-muted">
                    {product.tagline}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {product.description}
                  </p>

                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-foreground/90">
                    {product.highlights.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-4 font-mono text-xs text-subtle">
                    {product.stack.join(" · ")}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-12 grid gap-10 border-t border-border pt-10 md:grid-cols-2 lg:gap-12">
          {milestoneExps.map((exp) => (
            <article key={exp.heading}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-semibold ${
                    exp.type === "Hackathon"
                      ? "bg-highlight-soft text-highlight"
                      : "bg-accent-soft text-accent"
                  }`}
                >
                  {exp.subheading}
                </span>
                <span className="font-mono text-xs text-subtle">
                  {exp.period}
                </span>
              </div>

              <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-foreground">
                {exp.heading}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-muted">
                {exp.summary}
              </p>

              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted">
                {exp.highlights.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                        exp.type === "Hackathon"
                          ? "bg-highlight"
                          : "bg-accent"
                      }`}
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              {exp.stack && exp.stack.length > 0 && (
                <p className="mt-4 font-mono text-xs text-subtle">
                  {exp.stack.join(" · ")}
                </p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
