import { profile } from "@/data/portfolio";

const footerLinks = [
  { label: "GitHub", href: profile.social.github, external: true },
  { label: "LinkedIn", href: profile.social.linkedin, external: true },
  { label: "LeetCode", href: profile.social.leetcode, external: true },
  { label: "Email", href: `mailto:${profile.email}`, external: false },
  { label: "Resume", href: profile.resumeUrl, external: true },
] as const;

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface/60">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 px-6 py-12 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-serif text-xl font-medium tracking-tight text-foreground">
            {profile.name}
            <span className="text-accent">.</span>
          </p>
          <p className="mt-1.5 text-sm text-muted">
            Software Engineer &middot; Kolkata, India
          </p>
          <div className="mt-2.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-subtle">
            <span className="inline-flex items-center gap-1.5 font-medium text-accent">
              <span
                className="h-1.5 w-1.5 rounded-full bg-accent"
                aria-hidden="true"
              />
              <span>{profile.availability}</span>
            </span>
            <span className="text-border-strong" aria-hidden="true">
              &middot;
            </span>
            <span className="font-mono">&copy; 2026</span>
          </div>
        </div>

        <nav aria-label="Footer links">
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted">
            {footerLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  {...(link.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="underline-offset-4 transition-colors hover:text-foreground hover:underline hover:decoration-accent"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
