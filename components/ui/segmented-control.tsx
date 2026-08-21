"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface SegmentedControlProps {
  items: { value: string; label: React.ReactNode }[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  size?: "sm" | "md";
  fullWidth?: boolean;
  "aria-label"?: string;
  className?: string;
}

/**
 * 3~5개의 상호 배타적 뷰를 전환한다. 기간 필터(1일/1주/1개월)처럼
 * 선택지가 짧고 개수가 고정된 경우에 쓴다.
 */
export function SegmentedControl({
  items,
  value,
  defaultValue,
  onValueChange,
  size = "md",
  fullWidth,
  className,
  ...props
}: SegmentedControlProps) {
  const [internal, setInternal] = React.useState(
    defaultValue ?? items[0]?.value,
  );
  const current = value ?? internal;

  const select = (next: string) => {
    if (value === undefined) setInternal(next);
    onValueChange?.(next);
  };

  const refs = React.useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (e: React.KeyboardEvent, index: number) => {
    const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const next = (index + dir + items.length) % items.length;
    select(items[next].value);
    refs.current[next]?.focus();
  };

  return (
    <div
      role="tablist"
      className={cn(
        "inline-flex gap-0.5 rounded-lg bg-bg-muted p-1",
        fullWidth && "flex w-full",
        className,
      )}
      {...props}
    >
      {items.map((item, i) => {
        const active = item.value === current;
        return (
          <button
            key={item.value}
            ref={(el) => {
              refs.current[i] = el;
            }}
            role="tab"
            type="button"
            aria-selected={active}
            tabIndex={active ? 0 : -1}
            onClick={() => select(item.value)}
            onKeyDown={(e) => onKeyDown(e, i)}
            className={cn(
              "flex-1 whitespace-nowrap rounded-md font-semibold transition-all duration-150 ease-standard",
              size === "sm" ? "h-7 px-3 text-[13px]" : "h-9 px-4 text-sm",
              active
                ? "bg-bg text-fg shadow-xs"
                : "text-fg-subtle hover:text-fg-muted",
            )}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
