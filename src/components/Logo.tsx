import {
  BRAND_LOGO,
  STORE_NAME,
  STORE_NAME_ACCENT,
  STORE_NAME_PRIMARY,
  STORE_TAGLINE,
} from "../config";

interface LogoProps {
  light?: boolean;
  compact?: boolean;
}

export default function Logo({ light = false, compact = false }: LogoProps) {
  return (
    <a
      href="#inicio"
      aria-label={`${STORE_NAME} — voltar ao início`}
      className={`group inline-flex items-center gap-2.5 no-underline ${light ? "text-white" : "text-ink"}`}
    >
      <span className="relative grid size-12 shrink-0 place-items-center overflow-hidden rounded-full border border-white/10 bg-black shadow-[0_5px_18px_rgba(0,0,0,.28)] transition-transform duration-300 group-hover:scale-105 sm:size-13">
        <img
          src={BRAND_LOGO}
          alt=""
          width="208"
          height="208"
          className="size-full object-contain"
        />
      </span>

      <span className="flex min-w-0 flex-col leading-none">
        <span className="font-display text-[1.55rem] font-extrabold tracking-[0.025em] uppercase italic sm:text-[1.7rem]">
          {STORE_NAME_PRIMARY}{" "}
          <em className="not-italic text-crimson">{STORE_NAME_ACCENT}</em>
        </span>
        {!compact && (
          <span
            className={`mt-1 hidden text-[0.57rem] font-bold tracking-[0.18em] uppercase sm:block ${
              light ? "text-white/50" : "text-inksoft"
            }`}
          >
            {STORE_TAGLINE}
          </span>
        )}
      </span>
    </a>
  );
}
