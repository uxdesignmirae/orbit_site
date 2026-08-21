import * as React from "react";
import { cn } from "@/lib/utils";

export type Direction = "up" | "down" | "flat";

export function getDirection(value: number): Direction {
  if (value > 0) return "up";
  if (value < 0) return "down";
  return "flat";
}

const toneClass: Record<Direction, string> = {
  up: "text-market-up",
  down: "text-market-down",
  flat: "text-market-flat",
};

/** 국내 증시 관행: 상승 ▲, 하락 ▼, 보합 — */
const glyph: Record<Direction, string> = {
  up: "▲",
  down: "▼",
  flat: "—",
};

/** 스크린리더는 기호 대신 이 텍스트를 읽는다. */
const srLabel: Record<Direction, string> = {
  up: "상승",
  down: "하락",
  flat: "보합",
};

export interface PriceChangeProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** 등락폭 (원 단위). 부호로 방향을 판단한다. */
  change: number;
  /** 등락률 (%). 생략하면 표시하지 않는다. */
  rate?: number;
  /** 통화 단위 표기. 기본 "원" */
  unit?: string;
  size?: "sm" | "md" | "lg";
  /** 등락폭을 숨기고 등락률만 노출 */
  rateOnly?: boolean;
  /** 배경이 있는 pill 형태 */
  filled?: boolean;
}

const sizes = {
  sm: "text-[13px]",
  md: "text-sm",
  lg: "text-base",
};

const fills: Record<Direction, string> = {
  up: "bg-market-up-subtle",
  down: "bg-market-down-subtle",
  flat: "bg-bg-muted",
};

/**
 * 등락 정보를 색·기호·부호 세 가지로 동시에 전달한다.
 * 색상만으로 방향을 표현하면 색각 이상 사용자가 구분할 수 없으므로
 * ▲▼ 기호와 +/- 부호를 항상 함께 노출한다.
 */
export function PriceChange({
  change,
  rate,
  unit = "원",
  size = "md",
  rateOnly,
  filled,
  className,
  ...props
}: PriceChangeProps) {
  const dir = getDirection(change);
  const abs = Math.abs(change);
  const sign = dir === "up" ? "+" : dir === "down" ? "-" : "";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 font-semibold tabular-nums",
        toneClass[dir],
        sizes[size],
        filled && cn("rounded-sm px-1.5 py-0.5", fills[dir]),
        className,
      )}
      {...props}
    >
      <span aria-hidden className="text-[0.75em] leading-none">
        {glyph[dir]}
      </span>
      <span className="sr-only">{srLabel[dir]}</span>
      {!rateOnly && (
        <span>
          {abs.toLocaleString("ko-KR")}
          {unit}
        </span>
      )}
      {rate !== undefined && (
        <span className={cn(!rateOnly && "text-[0.92em] opacity-90")}>
          {rateOnly ? "" : "("}
          {sign}
          {Math.abs(rate).toFixed(2)}%{rateOnly ? "" : ")"}
        </span>
      )}
    </span>
  );
}

/* ── Money — 금액 표기 ────────────────────────────────────────────── */

export interface MoneyProps extends React.HTMLAttributes<HTMLSpanElement> {
  value: number;
  unit?: string;
  /** 부호를 항상 표시 (입출금 내역 등) */
  signed?: boolean;
  /** 방향에 따라 색을 입힌다 */
  colored?: boolean;
  size?: "sm" | "md" | "lg" | "xl";
}

const moneySizes = {
  sm: "text-[13px]",
  md: "text-sm",
  lg: "text-lg",
  xl: "text-2xl",
};

/** 금액은 항상 tabular-nums + 천 단위 구분자. 세로로 쌓았을 때 자릿수가 맞아야 한다. */
export function Money({
  value,
  unit = "원",
  signed,
  colored,
  size = "md",
  className,
  ...props
}: MoneyProps) {
  const dir = getDirection(value);
  const sign = signed ? (dir === "up" ? "+" : dir === "down" ? "-" : "") : "";
  const shown = signed ? Math.abs(value) : value;

  return (
    <span
      className={cn(
        "font-semibold tabular-nums",
        moneySizes[size],
        colored ? toneClass[dir] : "text-fg-strong",
        className,
      )}
      {...props}
    >
      {sign}
      {shown.toLocaleString("ko-KR")}
      <span className="ml-0.5 text-[0.8em] font-medium opacity-70">{unit}</span>
    </span>
  );
}
