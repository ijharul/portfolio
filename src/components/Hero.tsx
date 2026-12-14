import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Code2,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";
import { profile, stats } from "@/data/portfolio";
import CopyEmailButton from "./CopyEmailButton";
import RoleRotator from "./RoleRotator";

const directLinks = [
  {
    label: "GitHub",
    href: profile.social.github,
    icon: Github,
    external: true,
  },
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
    label: "Contact",
    href: "#contact",
    icon: Mail,
    external: false,
  },
] as const;

export default function Hero() {
  return (
    <section
      aria-label="Introduction"
      className="pt-12 pb-20 md:pt-20 md:pb-24"
    >
      <div className="mx-auto max-w-5xl px-6">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-x-4 gap-y-2.5 border-b border-border pb-4">
          <p className="inline-flex items-center gap-2 text-xs font-medium text-muted sm:text-[13px]">
            <Briefcase
              className="h-3.5 w-3.5 shrink-0 text-accent"
              aria-hidden="true"
            />
            <span>{profile.currentRoleBadge}</span>
          </p>
          <span className="inline-flex items-center rounded-md bg-accent-soft px-2.5 py-1 text-xs font-medium text-accent">
            {profile.availability}
          </span>
        </div>

        <div className="grid gap-10 md:grid-cols-[1fr_250px] md:items-start lg:grid-cols-[1fr_275px]">
          <div>
            <h1 className="font-serif text-4xl font-normal tracking-tight text-foreground sm:text-5xl lg:text-[3.4rem] lg:leading-[1.12]">
              <span className="block">{profile.name}</span>
              <span className="mt-2 flex flex-wrap items-baseline gap-x-2.5 text-2xl sm:text-3xl lg:text-[2.1rem]">
                <span className="font-sans text-base font-normal tracking-normal text-subtle sm:text-lg">
                  Building as a
                </span>
                <RoleRotator roles={profile.dynamicRoles} />
              </span>
            </h1>

            <div className="mt-6 max-w-2xl space-y-3.5 text-[15.5px] leading-[1.7] text-muted">
              {profile.bio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-medium text-accent-foreground shadow-xs transition-colors hover:bg-accent-hover"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-border-strong bg-surface-elevated px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
              >
                <FileText
                  className="h-4 w-4 shrink-0 text-muted"
                  aria-hidden="true"
                />
                <span>View Resume</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 shrink-0 text-subtle"
                  aria-hidden="true"
                />
              </a>

              <CopyEmailButton email={profile.email} />
            </div>

            <nav
              aria-label="Social and contact links"
              className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2.5"
            >
              {directLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    {...(item.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-accent"
                  >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{item.label}</span>
                    {item.external && (
                      <ArrowUpRight
                        className="h-3.5 w-3.5 text-subtle"
                        aria-hidden="true"
                      />
                    )}
                  </a>
                );
              })}
            </nav>
          </div>

          <div className="w-fit rounded-2xl border border-border bg-surface-elevated p-2.5 shadow-sm md:w-full">
            <div className="relative aspect-[4/5] w-48 overflow-hidden rounded-xl bg-surface sm:w-56 md:w-full">
              <Image
                src={profile.portrait}
                alt="Portrait of Ijharul Haque"
                fill
                priority
                sizes="(max-width: 768px) 224px, 275px"
                className="object-cover object-top"
              />
            </div>

            <div className="mt-2.5 flex items-center justify-between gap-2 px-1 text-xs text-subtle">
              <span className="inline-flex items-center gap-1">
                <MapPin
                  className="h-3.5 w-3.5 shrink-0 text-accent"
                  aria-hidden="true"
                />
                <span>Kolkata, India</span>
              </span>
              <span className="font-mono text-[11px] text-subtle">
                B.Tech &apos;27
              </span>
            </div>
          </div>
        </div>

        <div
          aria-label="Key engineering metrics"
          className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-4"
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-border bg-surface-elevated p-5 transition-colors hover:border-border-strong"
            >
              <p className="font-serif text-3xl font-normal tracking-tight text-foreground">
                {stat.value}
              </p>
              <p className="mt-1.5 text-sm font-medium text-foreground">
                {stat.label}
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-subtle">
                {stat.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
