import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Github,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
} from "lucide-react";
import { profile, stats } from "@/data/portfolio";
import CopyEmailButton from "./CopyEmailButton";
import RoleRotator from "./RoleRotator";

const socialLinks = [
  { label: "GitHub", href: profile.social.github, icon: Github, external: true },
  {
    label: "LinkedIn",
    href: profile.social.linkedin,
    icon: Linkedin,
    external: true,
  },
  {
    label: "LeetCode",
    href: profile.social.leetcode,
    icon: Code2,
    external: true,
  },
  {
    label: "WhatsApp",
    href: profile.whatsappUrl,
    icon: MessageCircle,
    external: true,
  },
  { label: "Email", href: `mailto:${profile.email}`, icon: Mail, external: false },
] as const;

export default function Hero() {
  return (
    <section id="top" aria-label="Introduction" className="w-full bg-background">
      <div className="mx-auto w-full max-w-[1360px] px-5 pt-10 pb-14 sm:px-8 sm:pt-14 md:pt-16 md:pb-20 lg:px-12">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-border pb-4 text-xs font-medium sm:text-sm">
          <span className="font-mono text-xs text-muted">
            {profile.currentRoleBadge}
          </span>
          <span className="inline-flex items-center gap-2 font-semibold text-accent">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-accent"
            />
            <span>{profile.availability}</span>
          </span>
        </div>

        <div className="mt-10 flex flex-col-reverse items-start justify-between gap-10 lg:mt-14 lg:flex-row lg:items-center lg:gap-16">
          <div className="max-w-3xl flex-1">
            <h1 className="font-display text-4xl font-bold tracking-[-0.035em] text-foreground sm:text-5xl lg:text-6xl xl:text-[4.25rem] xl:leading-[1.03]">
              Ijharul Haque
            </h1>

            <p className="mt-3 flex flex-wrap items-baseline gap-x-2 text-xl font-medium text-muted sm:text-2xl lg:text-[1.75rem]">
              <span>Engineering as a</span>
              <RoleRotator roles={profile.dynamicRoles} />
            </p>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-[17px]">
              {profile.bio[0]}
            </p>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-subtle sm:text-base">
              {profile.bio[1]}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-ink px-5 py-3 text-sm font-semibold text-ink-foreground transition-all hover:opacity-90 active:scale-[0.98]"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4 text-accent" aria-hidden="true" />
              </a>

              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-border-strong bg-surface-elevated px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-foreground active:scale-[0.98]"
              >
                <span>View Resume</span>
                <ArrowUpRight className="h-4 w-4 text-subtle" aria-hidden="true" />
              </a>

              <CopyEmailButton email={profile.email} />
            </div>

            <nav
              aria-label="Social links"
              className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5"
            >
              {socialLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    {...(item.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="group inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-foreground"
                  >
                    <Icon
                      className="h-4 w-4 shrink-0 text-subtle transition-colors group-hover:text-accent"
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                  </a>
                );
              })}
            </nav>
          </div>

          <div className="flex shrink-0 flex-col items-center">
            <div className="rounded-3xl border border-border bg-surface-elevated p-2.5 shadow-sm">
              <div className="relative h-48 w-48 overflow-hidden rounded-2xl bg-white sm:h-56 sm:w-56 lg:h-64 lg:w-64">
                <Image
                  src={profile.portrait}
                  alt="Portrait of Ijharul Haque"
                  fill
                  priority
                  sizes="(max-width: 640px) 192px, (max-width: 1024px) 224px, 256px"
                  className="object-contain object-bottom"
                />
              </div>

              <div className="mt-2.5 flex items-center justify-between gap-2 px-1 text-xs">
                <span className="inline-flex items-center gap-1 font-medium text-foreground">
                  <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  <span>{profile.shortLocation}</span>
                </span>
                <span className="font-mono text-[11px] text-subtle">
                  B.Tech &apos;27
                </span>
              </div>
            </div>
          </div>
        </div>

        <dl
          aria-label="Key engineering metrics"
          className="mt-12 grid grid-cols-2 gap-6 rounded-2xl border border-border bg-ink px-6 py-7 text-ink-foreground sm:grid-cols-4 sm:gap-0 sm:divide-x sm:divide-white/15 sm:px-8"
        >
          {stats.map((stat, idx) => (
            <div
              key={stat.label}
              className={idx === 0 ? "sm:pr-6" : "sm:px-6"}
            >
              <dt className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                {stat.label}
              </dt>
              <dd className="mt-1.5 font-display text-3xl font-bold tracking-tight text-ink-foreground sm:text-4xl">
                {stat.value}
              </dd>
              <dd className="mt-1 text-xs text-ink-muted">{stat.detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
