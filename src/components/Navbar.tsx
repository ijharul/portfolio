"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { navItems, profile } from "@/data/portfolio";
import ThemeToggle from "./ThemeToggle";

const sectionIds = navItems.map((item) => item.href.replace(/^#/, ""));

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const visibleHeights = new Map<string, number>();
    const lastSectionId = sectionIds[sectionIds.length - 1];

    const resolveActive = () => {
      if (window.scrollY < 160) {
        setActiveSection("");
        return;
      }

      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;

      if (nearBottom && lastSectionId) {
        setActiveSection(lastSectionId);
        return;
      }

      let bestId = "";
      let maxHeight = -1;
      for (const id of sectionIds) {
        const h = visibleHeights.get(id);
        if (h !== undefined && h > maxHeight) {
          maxHeight = h;
          bestId = id;
        }
      }
      if (bestId) setActiveSection(bestId);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visibleHeights.set(entry.target.id, entry.intersectionRect.height);
          } else {
            visibleHeights.delete(entry.target.id);
          }
        }
        resolveActive();
      },
      {
        rootMargin: "-80px 0px -35% 0px",
        threshold: [0, 0.15, 0.4, 0.75, 1],
      },
    );

    for (const el of elements) observer.observe(el);

    const onScroll = () => {
      if (window.scrollY < 160) {
        setActiveSection("");
      } else if (
        window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 40 &&
        lastSectionId
      ) {
        setActiveSection(lastSectionId);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/92 backdrop-blur-sm">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 w-full max-w-[1360px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12"
      >
        <Link
          href="/"
          aria-label={`${profile.name} — Home`}
          onClick={() => setActiveSection("")}
          className="inline-flex items-center gap-2 font-display text-lg font-bold tracking-tight text-foreground transition-opacity hover:opacity-80 sm:text-xl"
        >
          <span>Ijharul</span>
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-accent"
          />
        </Link>

        <ul className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => {
            const id = item.href.replace(/^#/, "");
            const isActive = activeSection === id;

            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  onClick={() => setActiveSection(id)}
                  className={`relative py-1 text-sm transition-colors ${
                    isActive
                      ? "font-semibold text-foreground after:absolute after:inset-x-0 after:-bottom-[21px] after:h-0.5 after:bg-accent"
                      : "font-medium text-muted hover:text-foreground"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2.5">
          <ThemeToggle />

          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-lg border border-border-strong bg-surface-elevated px-3 py-1.5 text-xs font-semibold text-foreground transition-colors hover:border-foreground sm:text-sm"
          >
            <span>Resume</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-subtle" aria-hidden="true" />
          </a>

          <a
            href="#contact"
            onClick={() => setActiveSection("contact")}
            className="hidden items-center rounded-lg bg-ink px-4 py-1.5 text-sm font-semibold text-ink-foreground transition-opacity hover:opacity-90 md:inline-flex"
          >
            Let&apos;s Talk
          </a>
        </div>
      </nav>
    </header>
  );
}
