"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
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

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visibleHeights.set(entry.target.id, entry.intersectionRect.height);
          } else {
            visibleHeights.delete(entry.target.id);
          }
        }

        if (visibleHeights.size === 0) {
          if (window.scrollY < 240) {
            setActiveSection("");
          }
          return;
        }

        const nearPageBottom =
          window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 40;

        if (nearPageBottom && lastSectionId && visibleHeights.has(lastSectionId)) {
          setActiveSection(lastSectionId);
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
      },
      {
        rootMargin: "-80px 0px -35% 0px",
        threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
      }
    );

    for (const element of elements) {
      observer.observe(element);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/92 backdrop-blur-sm">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-6"
      >
        <Link
          href="/"
          aria-label={`${profile.name} — Home`}
          onClick={() => {
            setOpen(false);
            setActiveSection("");
          }}
          className="shrink-0 whitespace-nowrap transition-opacity hover:opacity-85"
        >
          <span className="font-serif text-xl font-medium tracking-tight text-foreground">
            {profile.name}
            <span className="text-accent">.</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-4 md:flex lg:gap-7">
          {navItems.map((item) => {
            const id = item.href.replace(/^#/, "");
            const isActive = activeSection === id;

            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  onClick={() => setActiveSection(id)}
                  className={`relative py-1.5 text-[13px] transition-colors after:absolute after:right-0 after:bottom-0 after:left-0 after:h-0.5 after:origin-left after:rounded-full after:bg-accent after:transition-transform after:duration-200 lg:text-sm ${
                    isActive
                      ? "font-medium text-foreground after:scale-x-100"
                      : "text-muted hover:text-foreground after:scale-x-0"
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
            className="hidden items-center gap-1 whitespace-nowrap rounded-md border border-border-strong bg-surface-elevated px-3 py-2 text-xs font-medium text-foreground transition-colors hover:border-accent hover:text-accent md:inline-flex"
          >
            <span>Resume</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <a
            href="#contact"
            onClick={() => setActiveSection("contact")}
            className="hidden items-center whitespace-nowrap rounded-md bg-accent px-3.5 py-2 text-xs font-medium text-accent-foreground transition-colors hover:bg-accent-hover md:inline-flex"
          >
            Hire / Contact
          </a>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border border-border bg-surface-elevated text-foreground transition-colors hover:border-border-strong hover:bg-surface-hover md:hidden"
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
          open ? "border-t border-border bg-background md:hidden" : "hidden"
        }
      >
        <div className="mx-auto max-w-5xl px-6 py-4">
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
                    className={`block rounded-md border-l-2 px-3 py-2.5 text-sm transition-colors ${
                      isActive
                        ? "border-accent bg-accent-soft/60 font-medium text-foreground"
                        : "border-transparent font-medium text-muted hover:bg-surface-hover hover:text-foreground"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="mt-4 flex flex-col gap-2 border-t border-border pt-4">
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center gap-1.5 rounded-md border border-border-strong bg-surface-elevated px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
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
              className="inline-flex items-center justify-center rounded-md bg-accent px-4 py-2.5 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent-hover"
            >
              Hire / Contact
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
