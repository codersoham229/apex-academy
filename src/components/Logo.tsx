import React from "react";

interface LogoProps {
  variant?: "light" | "dark";
  showTagline?: boolean;
}

export function Logo({ variant = "dark", showTagline = false }: LogoProps) {
  const isLight = variant === "light";

  return (
    <span className="inline-flex items-center gap-3 select-none">
      <span
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-transform duration-200 ${
          isLight ? "bg-white/10 ring-1 ring-white/25" : "bg-navy shadow-sm"
        }`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 36 36"
          fill="none"
          className="h-6 w-6"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M18 5L30 28H24.6L21.9 22.5H14.1L11.4 28H6L18 5Z"
            fill="#FFFFFF"
          />
          <path d="M16 18.8H20L18 14.3L16 18.8Z" fill="#14213D" />
          <rect x="13" y="25.5" width="10" height="2.8" rx="1.4" fill="#F2A541" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-base font-extrabold tracking-[0.06em] sm:text-lg ${
            isLight ? "text-white" : "text-navy"
          }`}
        >
          APEX ACADEMY
        </span>
        {showTagline ? (
          <span
            className={`mt-1 text-[11px] font-medium tracking-wide ${
              isLight ? "text-white/75" : "text-slate"
            }`}
          >
            Learn with Clarity. Achieve with Confidence.
          </span>
        ) : (
          <span
            className={`mt-1 text-[10px] font-semibold tracking-[0.12em] uppercase ${
              isLight ? "text-saffron" : "text-royal"
            }`}
          >
            Mumbai · JEE · NEET · MHT-CET
          </span>
        )}
      </span>
    </span>
  );
}
