import { profile } from "@/data/portfolio";

const footerLinks = [
  { label: "GitHub", href: profile.social.github, external: true },
  { label: "LinkedIn", href: profile.social.linkedin, external: true },
  { label: "LeetCode", href: profile.social.leetcode, external: true },
  { label: "WhatsApp", href: profile.whatsappUrl, external: true },
  { label: "Email", href: `mailto:${profile.email}`, external: false },
  { label: "Resume", href: profile.resumeUrl, external: true },
] as const;

export default function Footer() {
  return (
    <footer className="w-full border-t border-border bg-surface">
      <div className="mx-auto flex w-full max-w-[1360px] flex-col gap-6 px-5 pt-10 pb-24 sm:px-8 md:flex-row md:items-center md:justify-between md:pb-10 lg:px-12">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
          <span className="font-display font-bold text-foreground">
            {profile.name}
          </span>
          <span aria-hidden="true" className="text-border-strong">
            ·
          </span>
          <span>{profile.shortLocation}</span>
          <span aria-hidden="true" className="text-border-strong">
            ·
          </span>
          <span className="font-mono text-xs text-subtle">&copy; 2026</span>
        </div>

        <nav aria-label="Footer links">
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium text-muted">
            {footerLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  {...(link.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="transition-colors hover:text-accent"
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
