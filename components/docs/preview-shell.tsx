"use client";

import * as React from "react";
import { Check, Code2, Copy, Eye } from "lucide-react";
import { cn } from "@/lib/utils";

export function PreviewShell({
  children,
  code,
  html,
  className,
}: {
  children: React.ReactNode;
  code: string;
  html: string;
  className?: string;
}) {
  const [showCode, setShowCode] = React.useState(false);
  const [copied, setCopied] = React.useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* 클립보드 접근이 막힌 환경에서는 조용히 넘어간다 */
    }
  };

  return (
    <div
      className={cn(
        "not-prose my-6 overflow-hidden rounded-xl border border-border bg-bg",
        className,
      )}
    >
      <div className={cn(showCode && "hidden")}>{children}</div>

      {showCode && (
        <div
          className="overflow-x-auto border-b border-border bg-bg-subtle p-4 text-[13px] leading-relaxed [&_pre]:bg-transparent!"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      )}

      <div className="flex items-center justify-between gap-2 border-t border-border bg-bg-subtle px-3 py-2">
        <button
          type="button"
          onClick={() => setShowCode((v) => !v)}
          className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-semibold text-fg-subtle transition-colors hover:bg-bg-muted hover:text-fg"
        >
          {showCode ? (
            <>
              <Eye className="size-3.5" /> 미리보기
            </>
          ) : (
            <>
              <Code2 className="size-3.5" /> 코드 보기
            </>
          )}
        </button>

        <button
          type="button"
          onClick={copy}
          aria-label={copied ? "복사됨" : "코드 복사"}
          className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-semibold text-fg-subtle transition-colors hover:bg-bg-muted hover:text-fg"
        >
          {copied ? (
            <>
              <Check className="size-3.5 text-success" /> 복사됨
            </>
          ) : (
            <>
              <Copy className="size-3.5" /> 복사
            </>
          )}
        </button>
      </div>
    </div>
  );
}
