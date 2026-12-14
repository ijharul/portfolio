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
      id="top"
      aria-label="Introduction"
      className="relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="studio-grid-bg pointer-events-none absolute inset-0 opacity-35 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]"
      />

      <div className="relative mx-auto w-full px-5 pt-8 pb-16 sm:px-8 sm:pt-12 md:pb-24 lg:px-12 xl:px-16">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-10">
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <p className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-elevated px-3.5 py-1.5 text-xs font-medium text-foreground shadow-xs sm:text-[13px]">
                  <Briefcase
                    className="h-3.5 w-3.5 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <span>{profile.currentRoleBadge}</span>
                </p>

                <span className="inline-flex items-center gap-2 rounded-full bg-accent-soft px-3.5 py-1.5 text-xs font-semibold text-accent sm:text-[13px]">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                  />
                  <span>{profile.availability}</span>
                </span>
              </div>

              <h1 className="mt-6 font-display text-4xl font-bold tracking-[-0.03em] text-foreground sm:text-6xl xl:text-[4.25rem] xl:leading-[1.04]">
                <span className="block">{profile.name}</span>
                <span className="mt-3 flex flex-wrap items-baseline gap-x-2.5 gap-y-1 text-xl font-normal tracking-tight sm:text-3xl xl:text-[2.1rem]">
                  <span className="font-sans text-base font-medium text-subtle sm:text-xl">
                    Engineering as a
                  </span>
                  <RoleRotator roles={profile.dynamicRoles} />
                </span>
              </h1>

              <div className="mt-6 max-w-2xl space-y-3 text-base leading-relaxed text-muted sm:text-[17px]">
                {profile.bio.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-accent-foreground shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-hover"
                >
                  <span>Explore Projects</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-border-strong bg-surface-elevated px-5 py-3 text-sm font-semibold text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:text-accent"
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

                <CopyEmailButton
                  email={profile.email}
                  className="rounded-xl px-5 py-3 font-semibold"
                />
              </div>
            </div>

            <nav
              aria-label="Social and contact links"
              className="mt-8 flex flex-wrap items-center gap-2.5 border-t border-border/80 pt-6 lg:mt-10"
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
                    className="group inline-flex items-center gap-2 rounded-xl border border-border bg-surface-elevated px-3.5 py-2 text-sm font-medium text-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/60 hover:text-foreground"
                  >
                    <Icon
                      className="h-4 w-4 shrink-0 text-accent transition-colors"
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                    {item.external && (
                      <ArrowUpRight
                        className="h-3.5 w-3.5 shrink-0 text-subtle transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                        aria-hidden="true"
                      />
                    )}
                  </a>
                );
              })}
            </nav>
          </div>

          <div className="flex flex-col gap-4 lg:col-span-5">
            <div className="rounded-2xl border border-border bg-surface-elevated p-3 shadow-sm">
              <div className="relative aspect-[4/3.6] w-full overflow-hidden rounded-xl bg-surface sm:aspect-[16/10] lg:aspect-[4/3.6]">
                <Image
                  src={profile.portrait}
                  alt="Portrait of Ijharul Haque"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-top"
                />
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 text-xs">
                <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
                  <MapPin
                    className="h-3.5 w-3.5 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <span>{profile.shortLocation}</span>
                </span>
                <span className="rounded-md bg-surface px-2 py-0.5 font-mono text-[11px] font-medium text-muted">
                  B.Tech CSE &apos;27 · TMSL
                </span>
              </div>
            </div>

            <div
              aria-label="Key engineering metrics"
              className="grid grid-cols-2 gap-3"
            >
              {stats.map((stat, idx) => (
                <div
                  key={stat.label}
                  className="group rounded-2xl border border-border bg-surface-elevated p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-xs sm:p-5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-display text-2xl font-bold tracking-tight text-foreground transition-colors group-hover:text-accent sm:text-3xl">
                      {stat.value}
                    </p>
                    <span className="font-mono text-[11px] text-subtle">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm font-semibold text-foreground">
                    {stat.label}
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] leading-relaxed text-subtle">
                    {stat.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
