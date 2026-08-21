import * as React from "react";
import { cn } from "@/lib/utils";

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  shape?: "text" | "block" | "circle";
}

/**
 * 데이터가 도착하기 전 자리를 잡아 레이아웃 이동(CLS)을 막는다.
 * 실제 콘텐츠와 같은 크기·위치로 두는 것이 원칙이다.
 */
export function Skeleton({
  className,
  shape = "block",
  ...props
}: SkeletonProps) {
  return (
    <div
      aria-hidden
      className={cn(
        "animate-pulse bg-bg-muted",
        shape === "text" && "h-4 rounded-sm",
        shape === "block" && "rounded-lg",
        shape === "circle" && "rounded-full",
        className,
      )}
      {...props}
    />
  );
}

export function SkeletonText({
  lines = 3,
  className,
}: {
  lines?: number;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-2", className)} role="status" aria-label="불러오는 중">
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton
          key={i}
          shape="text"
          className={i === lines - 1 ? "w-3/5" : "w-full"}
        />
      ))}
    </div>
  );
}
