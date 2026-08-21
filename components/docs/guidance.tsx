import * as React from "react";
import { Check, X } from "lucide-react";
import { cn } from "@/lib/utils";

/** Do / Don't 를 나란히 놓아 판단 기준을 한눈에 보여준다. */
export function DoDont({ children }: { children: React.ReactNode }) {
  return (
    <div className="not-prose my-6 grid gap-4 sm:grid-cols-2">{children}</div>
  );
}

export function Do({
  title,
  children,
}: {
  title?: string;
  children: React.ReactNode;
}) {
  return <Card kind="do" title={title}>{children}</Card>;
}

export function Dont({
  title,
  children,
}: {
  title?: string;
  children: React.ReactNode;
}) {
  return <Card kind="dont" title={title}>{children}</Card>;
}

function Card({
  kind,
  title,
  children,
}: {
  kind: "do" | "dont";
  title?: string;
  children: React.ReactNode;
}) {
  const isDo = kind === "do";
  const Icon = isDo ? Check : X;

  return (
    <div className="overflow-hidden rounded-xl border border-border">
      <div
        className={cn(
          "flex items-center gap-1.5 px-4 py-2 text-[13px] font-bold",
          isDo
            ? "bg-success-subtle text-success"
            : "bg-danger-subtle text-danger",
        )}
      >
        <Icon className="size-4" strokeWidth={3} />
        {isDo ? "이렇게" : "이렇게는 말고"}
        {title && (
          <span className="ml-1 font-medium opacity-80">— {title}</span>
        )}
      </div>
      <div className="p-4 text-sm leading-relaxed text-fg-muted [&>:first-child]:mt-0 [&>:last-child]:mb-0">
        {children}
      </div>
    </div>
  );
}

/** 문서 상단 메타 정보 바 */
export function DocMeta({
  status = "stable",
  since,
  figma,
  source,
}: {
  status?: "stable" | "beta" | "deprecated" | "planned";
  since?: string;
  figma?: string;
  source?: string;
}) {
  const labels = {
    stable: { text: "Stable", cls: "bg-success-subtle text-success" },
    beta: { text: "Beta", cls: "bg-warning-subtle text-warning" },
    deprecated: { text: "Deprecated", cls: "bg-danger-subtle text-danger" },
    planned: { text: "Planned", cls: "bg-bg-muted text-fg-subtle" },
  };
  const label = labels[status];

  return (
    <div className="not-prose mb-8 flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-border pb-5 text-[13px]">
      <span
        className={cn(
          "inline-flex h-6 items-center rounded-sm px-2 font-semibold",
          label.cls,
        )}
      >
        {label.text}
      </span>
      {since && (
        <span className="text-fg-subtle">
          since <code className="font-mono">{since}</code>
        </span>
      )}
      {figma && (
        <a
          href={figma}
          target="_blank"
          rel="noreferrer"
          className="font-medium text-accent hover:underline"
        >
          Figma에서 보기 ↗
        </a>
      )}
      {source && (
        <a
          href={source}
          target="_blank"
          rel="noreferrer"
          className="font-medium text-accent hover:underline"
        >
          소스 코드 ↗
        </a>
      )}
    </div>
  );
}
