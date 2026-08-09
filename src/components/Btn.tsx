import type { ReactNode } from "react";
import { waLink } from "../config";
import WhatsIcon from "./WhatsIcon";

type ButtonVariant = "whats" | "dark" | "light";
type ButtonSize = "sm" | "md" | "xl";

interface BtnProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  msg?: string;
  href?: string;
  icon?: boolean;
  full?: boolean;
  className?: string;
  children: ReactNode;
}

const base =
  "inline-flex items-center justify-center gap-2 font-display italic font-bold uppercase tracking-wider whitespace-nowrap rounded-xl transition duration-200 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer";

const variants: Record<ButtonVariant, string> = {
  whats:
    "bg-whats text-white shadow-[0_6px_18px_rgba(31,170,83,.35)] hover:bg-whatsdark hover:shadow-[0_10px_26px_rgba(31,170,83,.45)]",
  dark: "bg-ink text-white shadow-card hover:bg-black hover:shadow-float",
  light: "bg-white text-ink hover:bg-paper",
};

const sizes: Record<ButtonSize, string> = {
  sm: "text-base px-4 py-2",
  md: "text-lg px-7 py-3.5",
  xl: "text-2xl px-10 py-4.5 rounded-2xl",
};

export default function Btn({
  variant = "whats",
  size = "md",
  msg,
  href,
  icon = false,
  full = false,
  className = "",
  children,
}: BtnProps) {
  const isWhats = msg !== undefined;

  return (
    <a
      href={isWhats ? waLink(msg) : href}
      {...(isWhats ? { target: "_blank", rel: "noopener" } : {})}
      className={`${base} ${variants[variant]} ${sizes[size]} ${full ? "w-full" : ""} ${className}`}
    >
      {icon && <WhatsIcon />}
      {children}
    </a>
  );
}
