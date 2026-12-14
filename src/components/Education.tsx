import { education } from "@/data/portfolio";

export default function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="w-full border-t border-border bg-background py-16 md:py-24"
    >
      <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <header className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-accent">
            Academic Timeline
          </p>
          <h2
            id="education-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            Education
          </h2>
        </header>

        <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
          {education.map((item) => (
            <li key={`${item.degree}-${item.period}`} className="relative pt-6">
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px bg-border"
              />
              <span
                aria-hidden="true"
                className={`absolute top-[-4px] left-0 h-2.5 w-2.5 rounded-full ${
                  item.primary ? "bg-accent" : "bg-border-strong"
                }`}
              />

              <div className="flex items-center justify-between gap-2 font-mono text-xs text-subtle">
                <span>{item.period}</span>
                <span className="uppercase tracking-wider">{item.board}</span>
              </div>

              <p
                className={`mt-4 font-display text-3xl font-bold tracking-tight ${
                  item.primary ? "text-accent" : "text-foreground"
                }`}
              >
                {item.score}
              </p>

              <h3 className="mt-2.5 font-display text-lg font-bold leading-snug tracking-tight text-foreground">
                {item.degree}
              </h3>

              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                {item.institution}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
