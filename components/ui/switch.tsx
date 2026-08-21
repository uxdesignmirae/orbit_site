"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface SwitchProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size" | "type"> {
  label?: React.ReactNode;
  description?: string;
  size?: "sm" | "md";
  /** 라벨을 왼쪽, 스위치를 오른쪽 끝으로 배치 (설정 목록 레이아웃) */
  justified?: boolean;
}

export const Switch = React.forwardRef<HTMLInputElement, SwitchProps>(
  function Switch(
    { className, label, description, size = "md", justified, id, disabled, ...props },
    ref,
  ) {
    const reactId = React.useId();
    const fieldId = id ?? reactId;

    const track = size === "sm" ? "h-5 w-9" : "h-6 w-11";
    const thumb =
      size === "sm"
        ? "size-4 peer-checked:translate-x-4"
        : "size-5 peer-checked:translate-x-5";

    const control = (
      <span className="relative inline-flex shrink-0 items-center">
        <input
          ref={ref}
          id={fieldId}
          type="checkbox"
          role="switch"
          disabled={disabled}
          className="peer absolute size-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
          {...props}
        />
        <span
          aria-hidden
          className={cn(
            "rounded-full bg-border-strong transition-colors duration-200 ease-standard",
            track,
            "peer-checked:bg-accent",
            "peer-disabled:opacity-40",
            "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent",
          )}
        />
        <span
          aria-hidden
          className={cn(
            "pointer-events-none absolute left-0.5 rounded-full bg-white shadow-sm",
            "transition-transform duration-200 ease-standard",
            thumb,
          )}
        />
      </span>
    );

    if (!label && !description) {
      return <span className={className}>{control}</span>;
    }

    return (
      <div
        className={cn(
          "flex gap-3",
          justified ? "w-full items-center justify-between" : "items-start",
          className,
        )}
      >
        {justified && (
          <label htmlFor={fieldId} className="cursor-pointer select-none leading-snug">
            <span className="block text-sm font-medium text-fg">{label}</span>
            {description && (
              <span className="mt-0.5 block text-[13px] text-fg-subtle">
                {description}
              </span>
            )}
          </label>
        )}
        {control}
        {!justified && (
          <label htmlFor={fieldId} className="cursor-pointer select-none leading-snug">
            <span className="block text-sm font-medium text-fg">{label}</span>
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
