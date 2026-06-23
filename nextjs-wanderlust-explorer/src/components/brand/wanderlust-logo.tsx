import type { SVGProps } from "react";

type WanderlustLogoProps = {
  showWordmark?: boolean;
  className?: string;
};

function WanderlustMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" {...props}>
      <defs>
        <linearGradient id="wanderlustGradient" x1="8" y1="8" x2="56" y2="56">
          <stop offset="0" stopColor="#0E7C86" />
          <stop offset="1" stopColor="#FF7A59" />
        </linearGradient>
      </defs>
      <rect x="8" y="8" width="48" height="48" rx="16" fill="url(#wanderlustGradient)" />
      <path
        d="M32 17.5 36.8 28.6 47.9 33.4 36.8 38.2 32 49.3 27.2 38.2 16.1 33.4 27.2 28.6 32 17.5Z"
        fill="white"
        fillOpacity="0.96"
      />
      <circle cx="32" cy="33.4" r="4.2" fill="#0E7C86" fillOpacity="0.95" />
    </svg>
  );
}

export function WanderlustLogo({
  showWordmark = true,
  className,
}: WanderlustLogoProps) {
  return (
    <div className={className}>
      <WanderlustMark className="h-8 w-8 shrink-0" />
      {showWordmark ? (
        <div className="min-w-0">
          <p className="truncate text-base font-semibold tracking-tight text-stone-900">
            Wanderlust
          </p>
          <p className="-mt-0.5 text-[11px] font-medium tracking-[0.15em] text-teal-700 uppercase">
            Explorer
          </p>
        </div>
      ) : null}
    </div>
  );
}
