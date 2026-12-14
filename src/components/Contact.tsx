import {
  ArrowUpRight,
  Code2,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { profile } from "@/data/portfolio";
import ContactForm from "./ContactForm";

const profileTiles = [
  {
    label: "GitHub",
    handle: "@ijharul",
    href: profile.social.github,
    Icon: Github,
    accent: false,
  },
  {
    label: "LinkedIn",
    handle: "ijharul-haque",
    href: profile.social.linkedin,
    Icon: Linkedin,
    accent: false,
  },
  {
    label: "LeetCode",
    handle: "u/ijharul",
    href: profile.social.leetcode,
    Icon: Code2,
    accent: false,
  },
  {
    label: "Resume PDF",
    handle: "View / Download",
    href: profile.resumeUrl,
    Icon: FileText,
    accent: true,
  },
] as const;

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-border bg-surface/55 py-16 md:py-24"
    >
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
        <header className="max-w-2xl">
          <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-accent"
            />
            <span>Get in Touch</span>
          </p>
          <h2
            id="contact-heading"
            className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl"
          >
            Let&apos;s Build Something Great
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            Available for software engineering internships and full-time roles,
            along with focused full-stack and backend engineering collaborations.
            Reach out directly or send a note using the form.
          </p>
        </header>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
          <aside className="space-y-5 lg:col-span-5">
            <div className="rounded-2xl border border-accent/30 bg-accent-soft/60 p-5 sm:p-6">
              <div className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="flex h-5 w-5 items-center justify-center rounded-full bg-accent/20"
                >
                  <span className="h-2 w-2 rounded-full bg-accent" />
                </span>
                <h3 className="font-display text-base font-bold tracking-tight text-foreground sm:text-lg">
                  {profile.availability}
                </h3>
              </div>
              <p className="mt-2 font-mono text-xs font-semibold text-accent">
                {profile.currentRoleBadge}
              </p>
              <p className="mt-2.5 text-xs leading-relaxed text-muted">
                Happy to discuss software engineering opportunities, technical
                interviews, and production web engineering projects.
              </p>
            </div>

            <div className="space-y-5 rounded-2xl border border-border bg-surface-elevated p-6 shadow-xs">
              <div>
                <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-subtle">
                  Direct Channels
                </h3>

                <div className="mt-3 space-y-3">
                  <a
                    href={`mailto:${profile.email}`}
                    className="group flex items-center justify-between gap-3 rounded-xl border border-border bg-background p-3.5 transition-all duration-150 hover:border-accent/50 hover:bg-surface"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                        <Mail className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <span className="block font-mono text-[11px] uppercase tracking-[0.12em] text-subtle">
                          Email
                        </span>
                        <span className="block break-all text-sm font-semibold text-foreground transition-colors group-hover:text-accent">
                          {profile.email}
                        </span>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-subtle transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                      aria-hidden="true"
                    />
                  </a>

                  <a
                    href={profile.phoneHref}
                    className="group flex items-center justify-between gap-3 rounded-xl border border-border bg-background p-3.5 transition-all duration-150 hover:border-accent/50 hover:bg-surface"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                        <Phone className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <span className="block font-mono text-[11px] uppercase tracking-[0.12em] text-subtle">
                          Phone
                        </span>
                        <span className="block font-mono text-sm font-semibold text-foreground transition-colors group-hover:text-accent">
                          {profile.phone}
                        </span>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-subtle transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                      aria-hidden="true"
                    />
                  </a>

                  <div className="flex items-center gap-3 rounded-xl border border-border bg-background p-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-surface text-muted">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <span className="block font-mono text-[11px] uppercase tracking-[0.12em] text-subtle">
                        Location
                      </span>
                      <span className="block text-sm font-medium text-foreground">
                        {profile.location}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t border-border pt-5">
                <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-subtle">
                  Profiles &amp; Resume
                </h3>
                <ul className="mt-3 grid grid-cols-2 gap-3">
                  {profileTiles.map(({ label, handle, href, Icon, accent }) => (
                    <li key={label}>
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={
                          accent
                            ? "group flex h-full flex-col justify-between rounded-xl border border-accent/35 bg-accent-soft/45 p-3.5 transition-all duration-150 hover:-translate-y-0.5 hover:border-accent hover:bg-accent-soft"
                            : "group flex h-full flex-col justify-between rounded-xl border border-border bg-background p-3.5 transition-all duration-150 hover:-translate-y-0.5 hover:border-accent/50 hover:bg-surface"
                        }
                      >
                        <div className="flex items-center justify-between gap-2">
                          <Icon
                            className={
                              accent
                                ? "h-4 w-4 text-accent"
                                : "h-4 w-4 text-muted transition-colors group-hover:text-accent"
                            }
                            aria-hidden="true"
                          />
                          <ArrowUpRight
                            className={
                              accent
                                ? "h-3.5 w-3.5 text-accent transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                : "h-3.5 w-3.5 text-subtle transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                            }
                            aria-hidden="true"
                          />
                        </div>
                        <div className="mt-3">
                          <span className="block text-sm font-semibold text-foreground transition-colors group-hover:text-accent">
                            {label}
                          </span>
                          <span className="mt-0.5 block truncate font-mono text-[11px] text-subtle">
                            {handle}
                          </span>
                        </div>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>

          <div className="lg:col-span-7">
            <ContactForm fallbackEmail={profile.email} />
          </div>
        </div>
      </div>
    </section>
  );
}
