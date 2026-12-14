"use client";

import { useState } from "react";
import { Layers, TrendingUp } from "lucide-react";
import type { ExperienceProduct } from "@/data/portfolio";

interface YoForexShowcaseProps {
  products: ExperienceProduct[];
}

export default function YoForexShowcase({ products }: YoForexShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = products[activeIndex] ?? products[0];

  if (!active) return null;

  return (
    <div className="flex flex-col">
      <div
        role="tablist"
        aria-label="YoForex production platforms"
        className="flex flex-wrap gap-2 border-b border-border pb-4"
      >
        {products.map((product, idx) => {
          const isActive = idx === activeIndex;
          const Icon = idx === 0 ? TrendingUp : Layers;

          return (
            <button
              key={product.name}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveIndex(idx)}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border px-4 py-2 text-sm font-semibold transition-all ${
                isActive
                  ? "border-ink bg-ink text-ink-foreground"
                  : "border-border bg-surface-elevated text-muted hover:border-border-strong hover:text-foreground"
              }`}
            >
              <Icon
                className={`h-4 w-4 ${isActive ? "text-accent" : "text-subtle"}`}
                aria-hidden="true"
              />
              <span>{product.name}</span>
              <span
                className={`font-mono text-[11px] ${
                  isActive ? "text-ink-muted" : "text-subtle"
                }`}
              >
                {product.status}
              </span>
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        className="mt-6 rounded-2xl border border-border bg-surface-elevated p-6 sm:p-7"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h4 className="font-display text-2xl font-bold tracking-tight text-foreground">
              {active.name}
            </h4>
            <p className="mt-0.5 text-sm font-semibold text-accent">
              {active.tagline}
            </p>
          </div>
          <span className="rounded-md bg-accent-soft px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-accent">
            {active.status}
          </span>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-muted sm:text-[15px]">
          {active.description}
        </p>

        <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-foreground/90">
          {active.highlights.map((bullet) => (
            <li key={bullet} className="flex items-start gap-2.5">
              <span
                aria-hidden="true"
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
              />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>

        <ul
          aria-label={`${active.name} stack`}
          className="mt-6 flex flex-wrap gap-2 border-t border-border pt-4"
        >
          {active.stack.map((chip) => (
            <li
              key={chip}
              className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-xs font-medium text-foreground"
            >
              {chip}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
