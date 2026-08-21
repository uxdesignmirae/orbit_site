"use client";

import * as React from "react";
import { Check, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

export interface CheckboxProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size" | "type"> {
  label?: React.ReactNode;
  description?: string;
  /** 일부만 선택된 상태 (전체선택 체크박스에 사용) */
  indeterminate?: boolean;
  size?: "sm" | "md";
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  function Checkbox(
    { className, label, description, indeterminate, size = "md", id, disabled, ...props },
    ref,
  ) {
    const reactId = React.useId();
    const fieldId = id ?? reactId;
    const innerRef = React.useRef<HTMLInputElement>(null);

    React.useImperativeHandle(ref, () => innerRef.current!, []);
    React.useEffect(() => {
      if (innerRef.current) innerRef.current.indeterminate = !!indeterminate;
    }, [indeterminate]);

    const box = size === "sm" ? "size-4 rounded-xs" : "size-5 rounded-sm";
    const icon = size === "sm" ? "size-3" : "size-3.5";

    return (
      <div className={cn("flex gap-2.5", className)}>
        <div className="relative flex shrink-0 items-center pt-0.5">
          <input
            ref={innerRef}
            id={fieldId}
            type="checkbox"
            disabled={disabled}
            className="peer absolute size-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
            {...props}
          />
          <span
            aria-hidden
            className={cn(
              "flex items-center justify-center border transition-colors duration-150 ease-standard",
              box,
              "border-border-strong bg-bg text-transparent",
              "peer-hover:border-fg-subtle",
              "peer-checked:border-accent peer-checked:bg-accent peer-checked:text-accent-fg",
              "peer-indeterminate:border-accent peer-indeterminate:bg-accent peer-indeterminate:text-accent-fg",
              "peer-disabled:border-border peer-disabled:bg-bg-muted peer-disabled:text-fg-disabled",
              "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent",
            )}
          >
            {indeterminate ? (
              <Minus className={icon} strokeWidth={3} />
            ) : (
              <Check className={icon} strokeWidth={3} />
            )}
          </span>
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
