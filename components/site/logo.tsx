import { cn } from "@/lib/utils";

/**
 * ORBIT 마크 — 궤도(원)와 그 위를 도는 점.
 * 점 하나에만 미래에셋 CI 오렌지를 쓴다. 사이트 전체에서 오렌지가
 * 등장하는 거의 유일한 자리이며, 그래서 시선이 여기 머문다.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={cn("size-6", className)}
      aria-hidden
    >
      <circle cx="12" cy="12" r="8.25" stroke="currentColor" strokeWidth="1.75" />
      <circle cx="12" cy="12" r="2.75" fill="currentColor" />
      <circle cx="19.2" cy="6.4" r="3" fill="var(--brand)" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <LogoMark className="size-[22px] text-fg-strong" />
      <span className="font-display text-[17px] font-bold tracking-[-0.03em] text-fg-strong">
        ORBIT
      </span>
    </span>
  );
}
