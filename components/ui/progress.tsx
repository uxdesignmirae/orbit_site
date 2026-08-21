import * as React from "react";
import { cn } from "@/lib/utils";

export interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  /** 0 ~ max */
  value: number;
  max?: number;
  label?: string;
  /** 우측에 퍼센트 수치 표시 */
  showValue?: boolean;
  size?: "sm" | "md";
  tone?: "accent" | "success" | "warning" | "danger";
}

const tones = {
  accent: "bg-accent",
  success: "bg-success",
  warning: "bg-warning",
  danger: "bg-danger",
};

export function Progress({
  className,
  value,
  max = 100,
  label,
  showValue,
  size = "md",
  tone = "accent",
  ...props
}: ProgressProps) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));

  return (
    <div className={cn("w-full", className)} {...props}>
      {(label || showValue) && (
        <div className="mb-1.5 flex items-baseline justify-between gap-2">
          {label && (
            <span className="text-[13px] font-medium text-fg-muted">{label}</span>
          )}
          {showValue && (
            <span className="text-[13px] font-semibold tabular-nums text-fg">
              {Math.round(pct)}%
            </span>
          )}
        </div>
      )}
      <div
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-label={label}
        className={cn(
          "w-full overflow-hidden rounded-full bg-bg-muted",
          size === "sm" ? "h-1" : "h-2",
        )}
      >
        <div
          className={cn("h-full rounded-full transition-[width] duration-500 ease-standard", tones[tone])}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
