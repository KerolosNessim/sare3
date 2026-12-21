import type { ComponentType } from "react";

/**
 * Client wordmark marks. Each one is a simple drawn mark that inherits the
 * current text colour, so it follows the theme (dark or light) automatically.
 * The names next to them come from src/content/landing.ts.
 */
type MarkProps = { className?: string };

function Nile({ className }: MarkProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path
        d="M2.5 9c2.4-3 4.3-3 6.3 0s4.2 3 6.3 0 4.3-3 6.4 0M2.5 15c2.4-3 4.3-3 6.3 0s4.2 3 6.3 0 4.3-3 6.4 0"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

function Sahara({ className }: MarkProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path
        d="M3 17.5 9.2 6.5l4 7.2M11.5 17.5 16 9.8l5 7.7"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Bawaba({ className }: MarkProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path
        d="M4.5 20V11a7.5 7.5 0 0 1 15 0v9M4.5 20h15M9.5 20v-5.5a2.5 2.5 0 0 1 5 0V20"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Zaytoun({ className }: MarkProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path
        d="M12 20c0-5.5 2.6-9.4 7-11-1 5.9-3.6 9.2-7 11Zm0 0C12 14.5 9.4 10.6 5 9c1 5.9 3.6 9.2 7 11Zm0-1.2V20"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Madar({ className }: MarkProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.7" />
      <ellipse
        cx="12"
        cy="12"
        rx="9.2"
        ry="4.2"
        stroke="currentColor"
        strokeWidth="1.7"
        transform="rotate(-28 12 12)"
      />
    </svg>
  );
}

const marks: Record<string, ComponentType<MarkProps>> = {
  nile: Nile,
  sahara: Sahara,
  bawaba: Bawaba,
  zaytoun: Zaytoun,
  madar: Madar,
};

export function ClientMark({ slug, className }: { slug: string; className?: string }) {
  const Mark = marks[slug];
  return Mark ? <Mark className={className} /> : null;
}
