import { ArrowUpRight } from "lucide-react";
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
    <footer className="border-t border-border bg-surface/70">
      <div className="flex w-full flex-col gap-6 px-5 pt-12 pb-28 sm:px-8 md:flex-row md:items-end md:justify-between md:pb-12 lg:px-12 xl:px-16">
        <div>
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-accent font-display text-[11px] font-bold tracking-tight text-accent-foreground"
            >
              {profile.initials}
            </span>
            <p className="font-display text-lg font-bold tracking-tight text-foreground sm:text-xl">
              {profile.name}
            </p>
          </div>
          <p className="mt-2 text-sm text-muted">
            Software Engineer &middot; {profile.shortLocation}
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
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted sm:gap-x-6">
            {footerLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  {...(link.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="inline-flex items-center gap-1 py-1 underline-offset-4 transition-colors hover:text-foreground hover:underline hover:decoration-accent"
                >
                  <span>{link.label}</span>
                  {link.external && (
                    <ArrowUpRight
                      className="h-3.5 w-3.5 text-subtle"
                      aria-hidden="true"
                    />
                  )}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
