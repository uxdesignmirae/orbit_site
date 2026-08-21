"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { IconButton } from "@/components/ui/button";

/**
 * 테마의 진짜 저장소는 <html>의 dark 클래스다. React state로 복제하지 않고
 * useSyncExternalStore로 그 DOM을 직접 구독한다. 하이드레이션 시점에는
 * getServerSnapshot(false)이 쓰이므로 서버 마크업과 어긋나지 않는다.
 */
const listeners = new Set<() => void>();

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  return () => {
    listeners.delete(onChange);
  };
}

function getSnapshot() {
  return document.documentElement.classList.contains("dark");
}

function getServerSnapshot() {
  return false;
}

export function ThemeToggle() {
  const dark = React.useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  const toggle = () => {
    const next = !dark;
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("orbit-theme", next ? "dark" : "light");
    } catch {
      /* 프라이빗 모드 등에서 실패해도 토글 자체는 동작해야 한다 */
    }
    for (const listener of listeners) listener();
  };

  return (
    <IconButton
      label={dark ? "라이트 모드로 전환" : "다크 모드로 전환"}
      size="sm"
      onClick={toggle}
    >
      {dark ? <Sun className="size-[18px]" /> : <Moon className="size-[18px]" />}
    </IconButton>
  );
}

/** 하이드레이션 이전에 테마를 적용해 화면 깜빡임을 없앤다. */
export const themeScript = `
(function () {
  try {
    var stored = localStorage.getItem('orbit-theme');
    var dark = stored ? stored === 'dark'
      : window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (dark) document.documentElement.classList.add('dark');
  } catch (e) {}
})();
`;
