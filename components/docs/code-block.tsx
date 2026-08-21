"use client";

import * as React from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

/** 서버에서 shiki로 구운 HTML을 받아 복사 버튼만 얹는다. */
export function CodeBlock({
  html,
  code,
  className,
}: {
  html: string;
  code: string;
  className?: string;
}) {
  const [copied, setCopied] = React.useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* 클립보드 권한이 없으면 조용히 무시한다 */
    }
  };

  return (
    <div className={cn("group relative", className)}>
      <div
        className="overflow-x-auto rounded-lg border border-border bg-bg-subtle p-4 text-[13px] leading-relaxed [&_pre]:bg-transparent!"
        dangerouslySetInnerHTML={{ __html: html }}
      />
      <button
        type="button"
        onClick={copy}
        aria-label={copied ? "복사됨" : "코드 복사"}
        className={cn(
          "absolute right-2.5 top-2.5 inline-flex size-8 items-center justify-center rounded-md",
          "border border-border bg-bg text-fg-subtle opacity-0 transition-all duration-150",
          "hover:text-fg group-hover:opacity-100 focus-visible:opacity-100",
        )}
      >
        {copied ? (
          <Check className="size-4 text-success" />
        ) : (
          <Copy className="size-4" />
        )}
      </button>
    </div>
  );
}
