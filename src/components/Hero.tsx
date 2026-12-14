import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Github,
  Linkedin,
  Mail,
  MapPin,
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
  { label: "Email", href: `mailto:${profile.email}`, icon: Mail, external: false },
] as const;

export default function Hero() {
  return (
    <section id="top" aria-label="Introduction" className="hero-sheen relative">
      <div className="mx-auto w-full max-w-[1360px] px-5 pt-12 pb-16 sm:px-8 sm:pt-16 md:pt-20 md:pb-20 lg:px-12">
        <div className="flex flex-col-reverse items-start justify-between gap-10 lg:flex-row lg:items-center lg:gap-16">
          <div className="max-w-3xl flex-1">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-medium sm:text-sm">
              <span className="inline-flex items-center gap-2 font-semibold text-accent">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-accent"
                />
                {profile.availability}
              </span>
              <span aria-hidden="true" className="text-border-strong">
                ·
              </span>
              <span className="text-muted">{profile.currentRoleBadge}</span>
            </div>

            <h1 className="mt-5 font-display text-4xl font-bold tracking-[-0.03em] text-foreground sm:text-5xl lg:text-6xl xl:text-[4rem] xl:leading-[1.06]">
              Hi, I&apos;m {profile.name}.
            </h1>

            <p className="mt-3 flex flex-wrap items-baseline gap-x-2 text-xl font-medium text-muted sm:text-2xl lg:text-[1.75rem]">
              <span>Building software as a</span>
              <RoleRotator roles={profile.dynamicRoles} />
            </p>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              {profile.bio[0]}
            </p>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">
              {profile.bio[1]}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground shadow-xs transition-colors hover:bg-accent-hover"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-border-strong bg-background px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-surface"
              >
                <span>View Resume</span>
                <ArrowUpRight className="h-4 w-4 text-subtle" aria-hidden="true" />
              </a>

              <CopyEmailButton email={profile.email} />
            </div>

            <nav
              aria-label="Social links"
              className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2"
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
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-accent"
                  >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{item.label}</span>
                  </a>
                );
              })}
            </nav>
          </div>

          <div className="flex shrink-0 flex-col items-center">
            <div className="relative h-44 w-44 overflow-hidden rounded-full bg-white p-1 ring-1 ring-border shadow-lg sm:h-56 sm:w-56 lg:h-64 lg:w-64">
              <div className="relative h-full w-full overflow-hidden rounded-full bg-white">
                <Image
                  src={profile.portrait}
                  alt="Portrait of Ijharul Haque"
                  fill
                  priority
                  sizes="(max-width: 640px) 176px, (max-width: 1024px) 224px, 256px"
                  className="object-contain object-bottom"
                />
              </div>
            </div>

            <p className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-subtle">
              <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              <span>{profile.shortLocation}</span>
              <span aria-hidden="true" className="text-border-strong">
                ·
              </span>
              <span className="font-mono">B.Tech &apos;27</span>
            </p>
          </div>
        </div>

        <dl
          aria-label="Key engineering metrics"
          className="mt-14 grid grid-cols-2 gap-y-6 border-y border-border py-7 sm:grid-cols-4 sm:divide-x sm:divide-border"
        >
          {stats.map((stat, idx) => (
            <div
              key={stat.label}
              className={idx === 0 ? "sm:pr-6" : "sm:px-6 first:pl-0"}
            >
              <dt className="text-xs font-medium uppercase tracking-wider text-subtle">
                {stat.label}
              </dt>
              <dd className="mt-1 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                {stat.value}
              </dd>
              <dd className="mt-1 text-xs text-muted">{stat.detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
