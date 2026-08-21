"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import type { TocEntry } from "@/lib/content";

export function Toc({ entries }: { entries: TocEntry[] }) {
  const [activeId, setActiveId] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (entries.length === 0) return;

    const observer = new IntersectionObserver(
      (records) => {
        const visible = records
          .filter((r) => r.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActiveId(visible[0].target.id);
      },
      // 헤더(64px) 아래부터 화면 상단 1/3 구간에 들어온 제목을 현재 위치로 본다
      { rootMargin: "-80px 0px -66% 0px", threshold: 0 },
    );

    for (const entry of entries) {
      const el = document.getElementById(entry.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [entries]);

  if (entries.length === 0) return null;

  return (
    <nav aria-label="이 페이지의 목차" className="text-[13px]">
      <p className="mb-2.5 text-[11px] font-bold uppercase tracking-[0.08em] text-fg-subtle">
        이 페이지
      </p>
      <ul className="flex flex-col gap-px border-l border-border">
        {entries.map((entry) => (
          <li key={entry.id}>
            <a
              href={`#${entry.id}`}
              className={cn(
                "-ml-px block border-l py-1 leading-snug transition-colors duration-150",
                entry.level === 3 ? "pl-6" : "pl-3",
                activeId === entry.id
                  ? "border-accent font-semibold text-accent"
                  : "border-transparent text-fg-subtle hover:text-fg",
              )}
            >
              {entry.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
