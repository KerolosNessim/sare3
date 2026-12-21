"use client";

import { useEffect, useState } from "react";

type Theme = "dark" | "light";

/**
 * Light mode is opt-in. Dark is the brand default, so the page ships dark and
 * this button is the only way into the light theme. The choice is remembered
 * per browser; layout and copy are identical in both.
 */
export function ThemeToggle({ labels }: { labels: { label: string; toLight: string; toDark: string } }) {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark");
  }, []);

  function apply(next: Theme) {
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("sare3-theme", next);
    } catch {
      /* private mode: the toggle still works for this page view */
    }
  }

  const light = theme === "light";

  return (
    <button
      type="button"
      onClick={() => apply(light ? "dark" : "light")}
      aria-pressed={light}
      aria-label={light ? labels.toDark : labels.toLight}
      title={light ? labels.toDark : labels.toLight}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-olive text-ink transition-colors hover:border-lime hover:text-lime-ink"
    >
      {light ? (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden className="h-4 w-4">
          <path
            d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden className="h-4 w-4">
          <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
          <path
            d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      )}
    </button>
  );
}
