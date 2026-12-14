"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, FileText, Menu, X } from "lucide-react";
import { navItems, profile } from "@/data/portfolio";
import ThemeToggle from "./ThemeToggle";

const sectionIds = navItems.map((item) => item.href.replace(/^#/, ""));

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const visibleHeights = new Map<string, number>();
    const lastSectionId = sectionIds[sectionIds.length - 1];

    const resolveActiveSection = () => {
      if (window.scrollY < 160) {
        setActiveSection("");
        return;
      }

      const nearPageBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;

      if (nearPageBottom && lastSectionId) {
        setActiveSection(lastSectionId);
        return;
      }

      if (visibleHeights.size === 0) {
        return;
      }

      let bestId = "";
      let maxHeight = -1;

      for (const id of sectionIds) {
        const height = visibleHeights.get(id);
        if (height !== undefined && height > maxHeight) {
          maxHeight = height;
          bestId = id;
        }
      }

      if (bestId) {
        setActiveSection(bestId);
      }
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

        resolveActiveSection();
      },
      {
        rootMargin: "-80px 0px -35% 0px",
        threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
      }
    );

    for (const element of elements) {
      observer.observe(element);
    }

    const handleScroll = () => {
      if (window.scrollY < 160) {
        setActiveSection("");
        return;
      }

      const nearPageBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;

      if (nearPageBottom && lastSectionId) {
        setActiveSection(lastSectionId);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/90 backdrop-blur-md">
      <nav
        aria-label="Primary navigation"
        className="flex h-16 w-full items-center justify-between gap-2 px-5 sm:px-8 lg:gap-4 lg:px-12 xl:px-16"
      >
        <Link
          href="/"
          aria-label={`${profile.name} — Home`}
          onClick={() => {
            setOpen(false);
            setActiveSection("");
          }}
          className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap transition-opacity hover:opacity-90"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent font-display text-xs font-bold tracking-tight text-accent-foreground"
          >
            {profile.initials}
          </span>
          <span className="font-display text-base font-bold tracking-tight text-foreground sm:text-lg">
            {profile.name}
          </span>
        </Link>

        <ul className="hidden items-center gap-1 rounded-full border border-border bg-surface/80 p-1 md:flex">
          {navItems.map((item) => {
            const id = item.href.replace(/^#/, "");
            const isActive = activeSection === id;

            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  onClick={() => setActiveSection(id)}
                  className={`inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-1.5 text-xs transition-colors lg:px-3.5 lg:text-[13px] ${
                    isActive
                      ? "bg-surface-elevated font-medium text-foreground shadow-xs"
                      : "text-muted hover:text-foreground"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex shrink-0 items-center gap-2">
          <ThemeToggle />

          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View resume"
            title="View resume"
            className="inline-flex h-9 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-border-strong bg-surface-elevated px-2.5 text-xs font-medium text-foreground transition-colors hover:border-accent hover:text-accent md:hidden"
          >
            <FileText
              className="h-3.5 w-3.5 shrink-0 text-accent"
              aria-hidden="true"
            />
            <span className="hidden min-[380px]:inline">Resume</span>
          </a>

          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1 whitespace-nowrap rounded-lg border border-border-strong bg-surface-elevated px-3 py-2 text-xs font-medium text-foreground transition-colors hover:border-accent hover:text-accent md:inline-flex"
          >
            <span>Resume</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <a
            href="#contact"
            onClick={() => setActiveSection("contact")}
            className="hidden items-center whitespace-nowrap rounded-lg bg-accent px-3 py-2 text-xs font-semibold text-accent-foreground transition-colors hover:bg-accent-hover md:inline-flex lg:px-3.5"
          >
            Hire Me
          </a>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface-elevated text-foreground transition-colors hover:border-border-strong hover:bg-surface-hover md:hidden"
          >
            {open ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      <div
        id="mobile-nav"
        hidden={!open}
        className={
          open
            ? "border-t border-border bg-background/95 backdrop-blur-md md:hidden"
            : "hidden"
        }
      >
        <div className="w-full px-5 py-4 sm:px-8">
          <ul className="flex flex-col gap-1">
            {navItems.map((item) => {
              const id = item.href.replace(/^#/, "");
              const isActive = activeSection === id;

              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={isActive ? "location" : undefined}
                    onClick={() => {
                      setActiveSection(id);
                      setOpen(false);
                    }}
                    className={`flex items-center justify-between rounded-lg border-l-2 px-3.5 py-2.5 text-sm transition-colors ${
                      isActive
                        ? "border-accent bg-accent-soft font-semibold text-accent"
                        : "border-transparent font-medium text-muted hover:bg-surface-hover hover:text-foreground"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-accent"
                        aria-hidden="true"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-border pt-4">
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-border-strong bg-surface-elevated px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              <span>Resume</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href="#contact"
              onClick={() => {
                setActiveSection("contact");
                setOpen(false);
              }}
              className="inline-flex items-center justify-center rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent-hover"
            >
              Hire Me
            </a>
          </div>

          <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-subtle">
            <span
              className="h-1.5 w-1.5 rounded-full bg-accent"
              aria-hidden="true"
            />
            <span>{profile.availability}</span>
          </p>
        </div>
      </div>
    </header>
  );
}
