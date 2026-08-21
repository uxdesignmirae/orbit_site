import * as React from "react";
import { cn } from "@/lib/utils";
import { highlight } from "@/lib/highlight";
import { getDemoSource } from "@/lib/demo-source";
import { Demo } from "./demos";
import { PreviewShell } from "./preview-shell";

export interface PreviewProps {
  /** components/docs/demos.tsx 의 #region 이름 */
  name: string;
  /** 미리보기 영역 정렬 */
  align?: "start" | "center";
  /** 배경을 subtle 대신 캔버스 격자로 */
  grid?: boolean;
  className?: string;
}

/** 살아있는 예제 + 그 예제의 실제 소스를 함께 보여준다. */
export async function Preview({
  name,
  align = "start",
  grid,
  className,
}: PreviewProps) {
  const code = getDemoSource(name);
  const html = await highlight(code, "tsx");

  return (
    <PreviewShell code={code} html={html} className={className}>
      <div
        className={cn(
          "flex min-h-[92px] flex-wrap gap-4 p-6",
          align === "center" ? "items-center justify-center" : "items-start",
          grid && "grid-bg",
        )}
      >
        <Demo name={name} />
      </div>
    </PreviewShell>
  );
}
