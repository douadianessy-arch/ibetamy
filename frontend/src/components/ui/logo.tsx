import { cn } from "@/lib/utils";

export function Logo({ className, inverse = false }: { className?: string; inverse?: boolean }) {
  return (
    <div className={cn("flex items-center gap-2", className)} aria-label="Ikawari">
      <span
        className={cn(
          "relative flex h-9 w-9 items-center justify-center rounded-2xl",
          inverse
            ? "bg-white/10 text-white ring-1 ring-white/20"
            : "bg-gradient-hero text-white shadow-glow"
        )}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="h-5 w-5"
          aria-hidden="true"
        >
          <path
            d="M4 14L10.5 7.5L13.5 10.5L20 4"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="20" cy="4" r="1.6" fill="#F46A25" />
          <path
            d="M4 20H20"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.6"
          />
        </svg>
      </span>
      <span
        className={cn(
          "font-display text-lg font-semibold tracking-tight",
          inverse ? "text-white" : "text-ink-900"
        )}
      >
        Ikawari
      </span>
    </div>
  );
}
