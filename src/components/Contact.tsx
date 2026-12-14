import { ArrowUpRight, FileText, Mail, MapPin, Phone } from "lucide-react";
import { profile } from "@/data/portfolio";
import ContactForm from "./ContactForm";

const socialLinks = [
  { label: "GitHub", handle: "@ijharul", href: profile.social.github },
  { label: "LinkedIn", handle: "ijharul-haque", href: profile.social.linkedin },
  { label: "LeetCode", handle: "u/ijharul", href: profile.social.leetcode },
] as const;

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-border py-20 md:py-24"
    >
      <div className="mx-auto max-w-5xl px-6">
        <header className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-accent">
            Contact
          </p>
          <h2
            id="contact-heading"
            className="mt-3 font-serif text-3xl font-medium tracking-tight text-foreground sm:text-4xl"
          >
            Let&apos;s Work Together
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            Open for software engineering internships and full-time roles, as
            well as focused engineering collaborations. Leave a note below or
            reach out directly.
          </p>
        </header>

        <div className="mt-10 grid gap-10 lg:grid-cols-[330px_1fr] lg:items-start">
          <aside className="space-y-6 rounded-2xl border border-border bg-surface-elevated p-6 shadow-xs">
            <div className="inline-flex items-center gap-2 rounded-full bg-accent-soft px-3 py-1.5 text-xs font-medium text-accent">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-accent"
              />
              <span>{profile.availability}</span>
            </div>

            <dl className="divide-y divide-border border-y border-border">
              <div className="py-4">
                <dt className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-subtle">
                  <Mail className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  <span>Email</span>
                </dt>
                <dd className="mt-1.5 text-sm text-foreground">
                  <a
                    href={`mailto:${profile.email}`}
                    className="break-all font-medium underline decoration-border-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                  >
                    {profile.email}
                  </a>
                </dd>
              </div>

              <div className="py-4">
                <dt className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-subtle">
                  <Phone
                    className="h-3.5 w-3.5 text-accent"
                    aria-hidden="true"
                  />
                  <span>Phone</span>
                </dt>
                <dd className="mt-1.5 font-mono text-sm text-foreground">
                  <a
                    href={profile.phoneHref}
                    className="underline decoration-border-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                  >
                    {profile.phone}
                  </a>
                </dd>
              </div>

              <div className="py-4">
                <dt className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-subtle">
                  <MapPin
                    className="h-3.5 w-3.5 text-accent"
                    aria-hidden="true"
                  />
                  <span>Location</span>
                </dt>
                <dd className="mt-1.5 text-sm text-foreground">
                  {profile.location}
                </dd>
              </div>
            </dl>

            <div>
              <h3 className="text-[11px] font-medium uppercase tracking-[0.14em] text-subtle">
                Profiles &amp; Resume
              </h3>
              <ul className="mt-3 space-y-2">
                {socialLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground transition-colors hover:border-accent/40 hover:bg-surface"
                    >
                      <span className="font-medium transition-colors group-hover:text-accent">
                        {link.label}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-subtle transition-colors group-hover:text-accent">
                        <span>{link.handle}</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                      </span>
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href={profile.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground transition-colors hover:border-accent/40 hover:bg-surface"
                  >
                    <span className="inline-flex items-center gap-2 font-medium transition-colors group-hover:text-accent">
                      <FileText
                        className="h-4 w-4 text-subtle transition-colors group-hover:text-accent"
                        aria-hidden="true"
                      />
                      <span>Resume PDF</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-subtle transition-colors group-hover:text-accent">
                      <span>View</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                    </span>
                  </a>
                </li>
              </ul>
            </div>
          </aside>

          <ContactForm fallbackEmail={profile.email} />
        </div>
      </div>
    </section>
  );
}
