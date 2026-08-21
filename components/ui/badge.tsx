import * as React from "react";
import { cn } from "@/lib/utils";

export type BadgeTone =
  | "neutral"
  | "accent"
  | "brand"
  | "success"
  | "warning"
  | "danger";
export type BadgeVariant = "soft" | "solid" | "outline";
export type BadgeSize = "sm" | "md";

const tones: Record<BadgeTone, { soft: string; solid: string; outline: string }> =
  {
    neutral: {
      soft: "bg-bg-muted text-fg-muted",
      solid: "bg-fg text-bg",
      outline: "border border-border-strong text-fg-muted",
    },
    accent: {
      soft: "bg-accent-subtle text-accent",
      solid: "bg-accent text-accent-fg",
      outline: "border border-accent-border text-accent",
    },
    brand: {
      soft: "bg-brand-subtle text-brand",
      solid: "bg-brand text-white",
      outline: "border border-brand text-brand",
    },
    success: {
      soft: "bg-success-subtle text-success",
      solid: "bg-success text-white",
      outline: "border border-success text-success",
    },
    warning: {
      soft: "bg-warning-subtle text-warning",
      solid: "bg-warning text-white",
      outline: "border border-warning text-warning",
    },
    danger: {
      soft: "bg-danger-subtle text-danger",
      solid: "bg-danger text-white",
      outline: "border border-danger text-danger",
    },
  };

const sizes: Record<BadgeSize, string> = {
  sm: "h-5 px-1.5 text-[11px] rounded-xs",
  md: "h-6 px-2 text-xs rounded-sm",
};

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
  variant?: BadgeVariant;
  size?: BadgeSize;
}

export function Badge({
  className,
  tone = "neutral",
  variant = "soft",
  size = "md",
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 font-semibold whitespace-nowrap tabular-nums",
        tones[tone][variant],
        sizes[size],
        className,
      )}
      {...props}
    />
  );
}

/* ── Chip — 선택 가능한 필터 칩 ────────────────────────────────────── */

export interface ChipProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  selected?: boolean;
}

export function Chip({ className, selected, ...props }: ChipProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      className={cn(
        "inline-flex h-8 items-center gap-1.5 rounded-full border px-3.5 text-[13px] font-medium",
        "transition-colors duration-150 ease-standard",
        "disabled:pointer-events-none disabled:opacity-40",
        selected
          ? "border-accent bg-accent-subtle text-accent"
          : "border-border-strong bg-bg text-fg-muted hover:bg-bg-subtle",
        className,
      )}
      {...props}
    />
  );
}
