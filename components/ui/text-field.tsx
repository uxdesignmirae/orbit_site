"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export type FieldSize = "sm" | "md" | "lg";

const fieldSizes: Record<FieldSize, string> = {
  sm: "h-8 rounded-md px-2.5 text-[13px]",
  md: "h-10 rounded-lg px-3 text-sm",
  lg: "h-12 rounded-lg px-3.5 text-[15px]",
};

export const fieldBase =
  "w-full border bg-bg text-fg placeholder:text-fg-subtle " +
  "transition-colors duration-150 ease-standard " +
  "disabled:cursor-not-allowed disabled:bg-bg-muted disabled:text-fg-disabled " +
  "read-only:bg-bg-subtle";

export function fieldTone(invalid?: boolean) {
  return invalid
    ? "border-danger focus-visible:outline-danger"
    : "border-border-strong hover:border-fg-subtle focus-visible:border-accent";
}

export interface TextFieldProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  label?: string;
  /** 라벨 아래 보조 설명 */
  description?: string;
  /** 검증 실패 메시지. 지정하면 필드가 invalid 상태가 된다. */
  error?: string;
  size?: FieldSize;
  /** 오른쪽 정렬 + tabular-nums. 금액·수량 입력에 사용한다. */
  numeric?: boolean;
  /** 입력값 뒤에 붙는 단위 (원, %, 주 등) */
  suffix?: string;
  prefixIcon?: React.ReactNode;
  /** 하단 우측 글자수 카운터 표시 (maxLength 필요) */
  showCount?: boolean;
}

export const TextField = React.forwardRef<HTMLInputElement, TextFieldProps>(
  function TextField(
    {
      className,
      label,
      description,
      error,
      size = "md",
      numeric,
      suffix,
      prefixIcon,
      showCount,
      id,
      required,
      maxLength,
      value,
      defaultValue,
      onChange,
      ...props
    },
    ref,
  ) {
    const reactId = React.useId();
    const fieldId = id ?? reactId;
    const descId = `${fieldId}-desc`;
    const errId = `${fieldId}-err`;

    const [internal, setInternal] = React.useState(String(defaultValue ?? ""));
    const isControlled = value !== undefined;
    const current = isControlled ? String(value ?? "") : internal;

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

        {description && (
          <p id={descId} className="text-xs text-fg-subtle">
            {description}
          </p>
        )}

        <div className="relative flex items-center">
          {prefixIcon && (
            <span className="pointer-events-none absolute left-3 text-fg-subtle">
              {prefixIcon}
            </span>
          )}
          <input
            ref={ref}
            id={fieldId}
            required={required}
            maxLength={maxLength}
            aria-invalid={error ? true : undefined}
            aria-describedby={
              [description && descId, error && errId].filter(Boolean).join(" ") ||
              undefined
            }
            inputMode={numeric ? "numeric" : undefined}
            value={isControlled ? value : internal}
            onChange={(e) => {
              if (!isControlled) setInternal(e.target.value);
              onChange?.(e);
            }}
            className={cn(
              fieldBase,
              fieldTone(!!error),
              fieldSizes[size],
              prefixIcon && "pl-9",
              suffix && "pr-12",
              numeric && "text-right tabular-nums",
            )}
            {...props}
          />
          {suffix && (
            <span className="pointer-events-none absolute right-3 text-[13px] font-medium text-fg-subtle">
              {suffix}
            </span>
          )}
        </div>

        {(error || (showCount && maxLength)) && (
          <div className="flex items-start justify-between gap-2">
            {error ? (
              <p id={errId} className="text-xs font-medium text-danger">
                {error}
              </p>
            ) : (
              <span />
            )}
            {showCount && maxLength && (
              <span className="shrink-0 text-xs tabular-nums text-fg-subtle">
                {current.length}/{maxLength}
              </span>
            )}
          </div>
        )}
      </div>
    );
  },
);

/* ── TextArea ─────────────────────────────────────────────────────── */

export interface TextAreaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  description?: string;
  error?: string;
}

export const TextArea = React.forwardRef<HTMLTextAreaElement, TextAreaProps>(
  function TextArea(
    { className, label, description, error, id, required, rows = 4, ...props },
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
        <textarea
          ref={ref}
          id={fieldId}
          rows={rows}
          required={required}
          aria-invalid={error ? true : undefined}
          className={cn(
            fieldBase,
            fieldTone(!!error),
            "resize-y rounded-lg px-3 py-2.5 text-sm leading-relaxed",
          )}
          {...props}
        />
        {error && <p className="text-xs font-medium text-danger">{error}</p>}
      </div>
    );
  },
);
