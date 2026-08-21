"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { fieldBase, fieldTone, type FieldSize } from "./text-field";

const sizes: Record<FieldSize, string> = {
  sm: "h-8 rounded-md pl-2.5 pr-8 text-[13px]",
  md: "h-10 rounded-lg pl-3 pr-9 text-sm",
  lg: "h-12 rounded-lg pl-3.5 pr-10 text-[15px]",
};

export interface SelectProps
  extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, "size"> {
  label?: string;
  description?: string;
  error?: string;
  size?: FieldSize;
  placeholder?: string;
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  function Select(
    {
      className,
      label,
      description,
      error,
      size = "md",
      placeholder,
      id,
      required,
      children,
      defaultValue,
      value,
      ...props
    },
    ref,
  ) {
    const reactId = React.useId();
    const fieldId = id ?? reactId;

    return (
      <div className={cn("flex w-full flex-col gap-1.5", className)}>
        {label && (
          <label
            htmlFor={fieldId}
            className="text-[13px] font-semibold text-fg-muted"
          >
            {label}
            {required && <span className="ml-0.5 text-danger">*</span>}
          </label>
        )}
        {description && <p className="text-xs text-fg-subtle">{description}</p>}

        <div className="relative flex items-center">
          <select
            ref={ref}
            id={fieldId}
            required={required}
            aria-invalid={error ? true : undefined}
            value={value}
            defaultValue={placeholder && value === undefined ? (defaultValue ?? "") : defaultValue}
            className={cn(
              fieldBase,
              fieldTone(!!error),
              sizes[size],
              "cursor-pointer appearance-none",
            )}
            {...props}
          >
            {placeholder && (
              <option value="" disabled>
                {placeholder}
              </option>
            )}
            {children}
          </select>
          <ChevronDown
            className="pointer-events-none absolute right-3 size-4 text-fg-subtle"
            aria-hidden
          />
        </div>

        {error && <p className="text-xs font-medium text-danger">{error}</p>}
      </div>
    );
  },
);
