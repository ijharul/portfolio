"use client";

import { useEffect, useState } from "react";

interface RoleRotatorProps {
  roles: readonly string[];
}

const ROTATION_INTERVAL_MS = 3000;

export default function RoleRotator({ roles }: RoleRotatorProps) {
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (roles.length <= 1 || isPaused) {
      return;
    }

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % roles.length);
    }, ROTATION_INTERVAL_MS);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [roles.length, isPaused]);

  if (roles.length === 0) {
    return null;
  }

  const safeIndex = index % roles.length;
  const currentRole = roles[safeIndex];
  const longestRole = roles.reduce(
    (longest, role) => (role.length > longest.length ? role : longest),
    roles[0],
  );

  return (
    <span
      className="relative inline-flex h-[1.35em] max-w-full items-center overflow-hidden align-bottom whitespace-nowrap"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <span className="sr-only">{roles[0]}</span>
      <span
        aria-hidden="true"
        className="pointer-events-none invisible pr-[0.06em] font-display font-semibold whitespace-nowrap select-none"
      >
        {longestRole}
      </span>
      <span
        key={currentRole}
        aria-hidden="true"
        className="animate-role-enter absolute inset-y-0 left-0 inline-flex items-center pr-[0.06em] font-display font-semibold whitespace-nowrap text-accent underline decoration-accent/40 decoration-2 underline-offset-4"
      >
        {currentRole}
      </span>
    </span>
  );
}
