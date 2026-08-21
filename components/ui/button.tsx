"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "ghost"
  | "danger"
  | "brand";
export type ButtonSize = "sm" | "md" | "lg";

const base =
  "relative inline-flex select-none items-center justify-center gap-1.5 whitespace-nowrap font-semibold " +
  "transition-[background-color,color,border-color,opacity] duration-150 ease-standard " +
  "disabled:pointer-events-none disabled:opacity-40";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-accent text-accent-fg hover:bg-accent-hover active:bg-accent-active",
  secondary:
    "bg-bg-muted text-fg hover:bg-border-subtle active:bg-border border border-transparent",
  outline:
    "border border-border-strong bg-bg text-fg hover:bg-bg-subtle active:bg-bg-muted",
  ghost: "bg-transparent text-fg-muted hover:bg-bg-muted hover:text-fg",
  danger: "bg-danger text-white hover:opacity-90 active:opacity-80",
  brand: "bg-brand text-white hover:opacity-90 active:opacity-80",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-8 rounded-md px-3 text-[13px]",
  md: "h-10 rounded-lg px-4 text-sm",
  lg: "h-12 rounded-lg px-6 text-[15px]",
};

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** 전체 너비 차지 */
  fullWidth?: boolean;
  /** 로딩 스피너 표시. 클릭은 비활성화되고 라벨은 유지된다. */
  loading?: boolean;
  /** 라벨 앞 아이콘 */
  prefixIcon?: React.ReactNode;
  /** 라벨 뒤 아이콘 */
  suffixIcon?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    {
      className,
      variant = "primary",
      size = "md",
      fullWidth,
      loading,
      prefixIcon,
      suffixIcon,
      children,
      disabled,
      ...props
    },
    ref,
  ) {
    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        aria-busy={loading || undefined}
        className={cn(
          base,
          variants[variant],
          sizes[size],
          fullWidth && "w-full",
          className,
        )}
        {...props}
      >
        {loading && <Spinner />}
        <span
          className={cn(
            "inline-flex items-center gap-1.5",
            loading && "opacity-0",
          )}
        >
          {prefixIcon}
          {children}
          {suffixIcon}
        </span>
      </button>
    );
  },
);

function Spinner() {
  return (
    <svg
      className="absolute size-4 animate-spin"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
    >
      <circle
        cx="12"
        cy="12"
        r="9"
        stroke="currentColor"
        strokeWidth="2.5"
        opacity="0.25"
      />
      <path
        d="M21 12a9 9 0 0 0-9-9"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

/* ── IconButton ───────────────────────────────────────────────────── */

export interface IconButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** 스크린리더용 라벨 — 필수 */
  label: string;
}

const iconSizes: Record<ButtonSize, string> = {
  sm: "size-8 rounded-md",
  md: "size-10 rounded-lg",
  lg: "size-12 rounded-lg",
};

export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(
  function IconButton(
    { className, variant = "ghost", size = "md", label, children, ...props },
    ref,
  ) {
    return (
      <button
        ref={ref}
        aria-label={label}
        title={label}
        className={cn(base, variants[variant], iconSizes[size], "px-0", className)}
        {...props}
      >
        {children}
      </button>
    );
  },
);
