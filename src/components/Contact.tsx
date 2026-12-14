import {
  ArrowUpRight,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { profile } from "@/data/portfolio";
import ContactForm from "./ContactForm";

const socialLinks = [
  { label: "GitHub", href: profile.social.github },
  { label: "LinkedIn", href: profile.social.linkedin },
  { label: "LeetCode", href: profile.social.leetcode },
  { label: "Resume (PDF)", href: profile.resumeUrl },
] as const;

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="w-full border-t border-border bg-background py-16 md:py-24"
    >
      <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-accent">
              Contact
            </p>
            <h2
              id="contact-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
            >
              Let&apos;s work together.
            </h2>

            <p className="mt-4 text-base leading-relaxed text-muted">
              Currently open for software engineering internships and full-time
              SDE roles. Drop a message or reach out directly.
            </p>

            <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent-soft px-3.5 py-1.5 text-xs font-semibold text-accent">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-accent"
              />
              <span>{profile.availability}</span>
            </div>

            <dl className="mt-8 space-y-4 border-t border-border pt-6 text-sm">
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <dt className="sr-only">Email</dt>
                <dd>
                  <a
                    href={`mailto:${profile.email}`}
                    className="font-medium text-foreground underline decoration-border-strong underline-offset-4 transition-colors hover:decoration-accent"
                  >
                    {profile.email}
                  </a>
                </dd>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <dt className="sr-only">Phone</dt>
                <dd>
                  <a
                    href={profile.phoneHref}
                    className="font-mono text-foreground underline decoration-border-strong underline-offset-4 transition-colors hover:decoration-accent"
                  >
                    {profile.phone}
                  </a>
                </dd>
              </div>

              <div className="flex items-center gap-3">
                <MessageCircle
                  className="h-4 w-4 shrink-0 text-accent"
                  aria-hidden="true"
                />
                <dt className="sr-only">WhatsApp</dt>
                <dd>
                  <a
                    href={profile.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-foreground underline decoration-accent/50 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                  >
                    <span>Open in WhatsApp</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  </a>
                </dd>
              </div>

              <div className="flex items-center gap-3">
                <MapPin className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <dt className="sr-only">Location</dt>
                <dd className="text-muted">{profile.location}</dd>
              </div>
            </dl>

            <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2.5 border-t border-border pt-6 text-sm font-semibold">
              {socialLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-foreground transition-colors hover:text-accent"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-subtle" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <ContactForm
              fallbackEmail={profile.email}
              whatsappNumber={profile.whatsappNumber}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
