"use client";

import { useEffect, useState } from "react";
import { Briefcase, FolderKanban, Home, Layers, Mail } from "lucide-react";

const dockItems = [
  { id: "top", label: "Home", href: "#top", icon: Home },
  { id: "experience", label: "Exp", href: "#experience", icon: Briefcase },
  { id: "projects", label: "Work", href: "#projects", icon: FolderKanban },
  { id: "skills", label: "Skills", href: "#skills", icon: Layers },
  { id: "contact", label: "Contact", href: "#contact", icon: Mail },
] as const;

const observedIds = [
  "experience",
  "projects",
  "skills",
  "education",
  "credentials",
  "contact",
] as const;

export default function MobileBottomNav() {
  const [activeId, setActiveId] = useState<string>("top");

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const elements = observedIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const visibleHeights = new Map<string, number>();

    const resolveActive = () => {
      if (window.scrollY < 160) {
        setActiveId("top");
        return;
      }

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        setActiveId("contact");
        return;
      }

      let bestId = "";
      let maxH = -1;
      for (const id of observedIds) {
        const h = visibleHeights.get(id);
        if (h !== undefined && h > maxH) {
          maxH = h;
          bestId = id;
        }
      }
      if (bestId) {
        setActiveId(
          bestId === "credentials" || bestId === "education"
            ? "skills"
            : bestId,
        );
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
        setActiveId("top");
      } else if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        setActiveId("contact");
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 px-2 pt-1.5 pb-[calc(0.5rem+env(safe-area-inset-bottom))] backdrop-blur-md md:hidden"
    >
      <ul className="mx-auto grid max-w-md grid-cols-5 gap-1">
        {dockItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeId === item.id;

          return (
            <li key={item.id}>
              <a
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                onClick={(e) => {
                  setActiveId(item.id);
                  if (item.id === "top") {
                    e.preventDefault();
                    const reduced = window.matchMedia(
                      "(prefers-reduced-motion: reduce)",
                    ).matches;
                    window.scrollTo({
                      top: 0,
                      behavior: reduced ? "auto" : "smooth",
                    });
                  }
                }}
                className={`flex min-h-[44px] flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1 text-[11px] transition-colors ${
                  isActive
                    ? "bg-accent-soft font-semibold text-accent"
                    : "font-medium text-muted hover:text-foreground"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{item.label}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
