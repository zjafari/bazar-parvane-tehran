export default function Logo({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" fill="none">
      <defs>
        <linearGradient id="bp-wing-up" x1="34" y1="10" x2="60" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="var(--color-primary)" />
          <stop offset="1" stopColor="var(--color-primary)" stopOpacity="0.55" />
        </linearGradient>
        <linearGradient id="bp-wing-low" x1="34" y1="32" x2="52" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="var(--color-accent)" />
          <stop offset="1" stopColor="var(--color-accent)" stopOpacity="0.65" />
        </linearGradient>
      </defs>

      <g transform="translate(64 0) scale(-1 1)">
        <WingHalf />
      </g>
      <WingHalf />

      <circle cx="32" cy="15.5" r="2.8" fill="var(--color-ink)" />
      <rect x="30.1" y="18" width="3.8" height="34" rx="1.9" fill="var(--color-ink)" />
      <path
        d="M31 22h2M31 27h2M31 32h2M31 37h2M31 42h2"
        stroke="var(--color-bg)"
        strokeOpacity="0.3"
        strokeWidth="0.8"
        strokeLinecap="round"
      />
      <path
        d="M31 20v28"
        stroke="var(--color-bg)"
        strokeOpacity="0.18"
        strokeWidth="0.9"
        strokeLinecap="round"
      />
    </svg>
  );
}

function WingHalf() {
  return (
    <g>
      <path
        d="M33.5 25.5C37 14 49 4.5 57.5 8.5c7 3.4 4.6 16.8-9.2 23.2-6 2.8-12 2.6-15-1.2Z"
        fill="url(#bp-wing-up)"
        stroke="var(--color-ink)"
        strokeOpacity="0.14"
        strokeWidth="0.9"
      />
      <path
        d="M35.5 25.5c4.5-6 11-10.6 19-12.6M36 28.5c6.5-2.8 12.5-6.8 17-12M38.5 32c6.8-1.6 12.8-4.6 17.5-8.8"
        stroke="var(--color-ink)"
        strokeOpacity="0.22"
        strokeWidth="0.9"
        strokeLinecap="round"
      />
      <circle cx="51.5" cy="15.5" r="4.6" fill="var(--color-bg)" fillOpacity="0.6" />
      <circle cx="51.5" cy="15.5" r="2.2" fill="var(--color-primary)" />
      <circle cx="44.5" cy="24" r="1.7" fill="var(--color-ink)" fillOpacity="0.3" />
      <circle cx="56" cy="20" r="1.1" fill="var(--color-ink)" fillOpacity="0.25" />

      <path
        d="M33.5 31.5c6.5.4 15.5 4.2 18.3 11.8 2.1 5.8-2.6 11-8.7 9.6-5.4-1.3-9.2-8.4-9.8-15.2-.2-2.2-.1-4.2.2-6.2Z"
        fill="url(#bp-wing-low)"
        stroke="var(--color-ink)"
        strokeOpacity="0.14"
        strokeWidth="0.9"
      />
      <path
        d="M35.5 35.5c4.6 1.8 9.4 5.2 12 10M35.5 40c3.4 1.8 6.6 4.6 8.6 8.4"
        stroke="var(--color-ink)"
        strokeOpacity="0.22"
        strokeWidth="0.9"
        strokeLinecap="round"
      />
      <circle cx="43.5" cy="45" r="3.3" fill="var(--color-bg)" fillOpacity="0.6" />
      <circle cx="43.5" cy="45" r="1.5" fill="var(--color-accent)" />
      <circle cx="49.5" cy="40" r="1.2" fill="var(--color-ink)" fillOpacity="0.25" />

      <path
        d="M33 17c1.4-4.2 4-7.4 7.6-9"
        stroke="var(--color-ink)"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <circle cx="41.2" cy="7.6" r="1.6" fill="var(--color-ink)" />
    </g>
  );
}
