"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface RadioProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size" | "type"> {
  label?: React.ReactNode;
  description?: string;
}

export const Radio = React.forwardRef<HTMLInputElement, RadioProps>(
  function Radio({ className, label, description, id, disabled, ...props }, ref) {
    const reactId = React.useId();
    const fieldId = id ?? reactId;

    return (
      <div className={cn("flex gap-2.5", className)}>
        <div className="relative flex shrink-0 items-center pt-0.5">
          <input
            ref={ref}
            id={fieldId}
            type="radio"
            disabled={disabled}
            className="peer absolute size-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
            {...props}
          />
          <span
            aria-hidden
            className={cn(
              "flex size-5 items-center justify-center rounded-full border transition-colors duration-150 ease-standard",
              "border-border-strong bg-bg",
              "peer-hover:border-fg-subtle",
              "peer-checked:border-accent peer-checked:border-[6px]",
              "peer-disabled:border-border peer-disabled:bg-bg-muted",
              "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent",
            )}
          />
        </div>

        {(label || description) && (
          <label
            htmlFor={fieldId}
            className={cn(
              "cursor-pointer select-none leading-snug",
              disabled && "cursor-not-allowed opacity-50",
            )}
          >
            {label && (
              <span className="block text-sm font-medium text-fg">{label}</span>
            )}
            {description && (
              <span className="mt-0.5 block text-[13px] text-fg-subtle">
                {description}
              </span>
            )}
          </label>
        )}
      </div>
    );
  },
);

export interface RadioGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  label?: string;
  orientation?: "vertical" | "horizontal";
}

export function RadioGroup({
  className,
  label,
  orientation = "vertical",
  children,
  ...props
}: RadioGroupProps) {
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={cn(
        "flex",
        orientation === "vertical" ? "flex-col gap-3" : "flex-row flex-wrap gap-5",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
