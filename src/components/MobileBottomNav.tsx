"use client";

import { useEffect, useState } from "react";
import { Briefcase, FolderKanban, Home, Layers, Mail } from "lucide-react";

const dockItems = [
  { id: "top", label: "Top", title: "Back to top", href: "#top", icon: Home },
  {
    id: "experience",
    label: "Exp",
    title: "Experience",
    href: "#experience",
    icon: Briefcase,
  },
  {
    id: "projects",
    label: "Work",
    title: "Projects",
    href: "#projects",
    icon: FolderKanban,
  },
  {
    id: "skills",
    label: "Skills",
    title: "Skills",
    href: "#skills",
    icon: Layers,
  },
  {
    id: "contact",
    label: "Contact",
    title: "Contact",
    href: "#contact",
    icon: Mail,
  },
] as const;

type DockTabId = (typeof dockItems)[number]["id"];

const observedSectionIds = [
  "experience",
  "projects",
  "skills",
  "contact",
] as const;

export default function MobileBottomNav() {
  const [activeTab, setActiveTab] = useState<DockTabId>("top");

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const elements = observedSectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const visibleHeights = new Map<string, number>();

    const resolveActiveTab = () => {
      if (window.scrollY < 160) {
        setActiveTab("top");
        return;
      }

      const nearPageBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;

      if (nearPageBottom) {
        setActiveTab("contact");
        return;
      }

      if (visibleHeights.size === 0) {
        return;
      }

      let bestId: DockTabId | "" = "";
      let maxHeight = -1;

      for (const id of observedSectionIds) {
        const height = visibleHeights.get(id);
        if (height !== undefined && height > maxHeight) {
          maxHeight = height;
          bestId = id;
        }
      }

      if (bestId) {
        setActiveTab(bestId);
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

        resolveActiveTab();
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
        setActiveTab("top");
        return;
      }

      const nearPageBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;

      if (nearPageBottom) {
        setActiveTab("contact");
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <nav
      aria-label="Mobile quick navigation"
      className="fixed inset-x-3 bottom-3 z-40 md:hidden"
    >
      <div className="rounded-2xl border border-border-strong bg-surface-elevated/95 px-2 py-1.5 shadow-lg backdrop-blur-md">
        <ul className="grid grid-cols-5 items-center gap-1">
          {dockItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  title={item.title}
                  aria-current={isActive ? "location" : undefined}
                  onClick={(event) => {
                    if (item.id === "top") {
                      event.preventDefault();
                      const prefersReducedMotion = window.matchMedia(
                        "(prefers-reduced-motion: reduce)"
                      ).matches;
                      window.scrollTo({
                        top: 0,
                        behavior: prefersReducedMotion ? "auto" : "smooth",
                      });
                      if (window.location.hash) {
                        window.history.replaceState(
                          null,
                          "",
                          window.location.pathname + window.location.search
                        );
                      }
                    }
                    setActiveTab(item.id);
                  }}
                  className={`flex min-h-[46px] flex-col items-center justify-center gap-1 rounded-xl px-1 py-1.5 text-[11px] leading-none transition-colors ${
                    isActive
                      ? "bg-accent-soft font-semibold text-accent"
                      : "font-medium text-muted hover:bg-surface-hover hover:text-foreground"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
