"use client";

import * as React from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  colorScales,
  semanticGroups,
  typeScale,
  spacingScale,
  radiusScale,
  shadowScale,
  motionScale,
} from "@/lib/tokens";

/** 값을 클릭하면 클립보드로 복사된다. 디자이너가 문서에서 바로 집어가라고 만든 장치. */
function useCopy() {
  const [copied, setCopied] = React.useState<string | null>(null);
  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(text);
      setTimeout(() => setCopied(null), 1400);
    } catch {
      /* 무시 */
    }
  };
  return { copied, copy };
}

/* ── 원시 팔레트 ─────────────────────────────────────────────────── */

export function ColorScales() {
  const { copied, copy } = useCopy();

  return (
    <div className="not-prose my-8 flex flex-col gap-10">
      {colorScales.map((scale) => (
        <section key={scale.name}>
          <h3 className="text-base font-bold text-fg-strong">{scale.name}</h3>
          <p className="mt-1 max-w-2xl text-[13.5px] leading-relaxed text-fg-muted">
            {scale.description}
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
            {scale.swatches.map((sw) => (
              <button
                key={sw.varName}
                type="button"
                onClick={() => copy(sw.hex)}
                title={`${sw.varName} — 클릭하면 복사`}
                className="group overflow-hidden rounded-lg border border-border text-left transition-shadow hover:shadow-md"
              >
                <div
                  className="h-14 w-full border-b border-border/60"
                  style={{ background: sw.hex }}
                />
                <div className="px-2.5 py-2">
                  <p className="font-mono text-[11px] font-semibold text-fg">
                    {sw.step}
                  </p>
                  <p className="flex items-center gap-1 font-mono text-[11px] uppercase text-fg-subtle">
                    {copied === sw.hex ? (
                      <>
                        <Check className="size-3 text-success" /> 복사됨
                      </>
                    ) : (
                      sw.hex
                    )}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

/* ── 시맨틱 토큰 ─────────────────────────────────────────────────── */

export function SemanticTokens() {
  return (
    <div className="not-prose my-8 flex flex-col gap-8">
      {semanticGroups.map((group) => (
        <section key={group.title}>
          <h3 className="text-base font-bold text-fg-strong">{group.title}</h3>
          <p className="mt-1 max-w-2xl text-[13.5px] leading-relaxed text-fg-muted">
            {group.description}
          </p>
          <div className="mt-3 overflow-hidden rounded-xl border border-border">
            <table className="w-full text-left text-sm">
              <tbody className="divide-y divide-border-subtle">
                {group.tokens.map((t) => (
                  <tr key={t.name}>
                    <td className="w-14 py-2.5 pl-4">
                      <span
                        className="block size-7 rounded-md border border-border"
                        style={{
                          background: `var(${t.name})`,
                          ...(t.name.startsWith("--fg") ||
                          t.name.startsWith("--border") ||
                          t.name === "--accent" ||
                          t.name === "--success" ||
                          t.name === "--warning" ||
                          t.name === "--danger" ||
                          t.name === "--brand" ||
                          t.name.startsWith("--market")
                            ? { background: `var(${t.name})` }
                            : {}),
                        }}
                      />
                    </td>
                    <td className="py-2.5 pr-4">
                      <code className="font-mono text-[12.5px] font-semibold text-fg-strong">
                        {t.name}
                      </code>
                    </td>
                    <td className="py-2.5 pr-4 text-[13.5px] text-fg-muted">
                      {t.usage}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ))}
    </div>
  );
}

/* ── 타이포 스케일 ───────────────────────────────────────────────── */

export function TypeScale() {
  return (
    <div className="not-prose my-8 overflow-hidden rounded-xl border border-border">
      {typeScale.map((t, i) => (
        <div
          key={t.name}
          className={cn(
            "flex flex-wrap items-baseline gap-x-6 gap-y-2 px-5 py-4",
            i > 0 && "border-t border-border-subtle",
          )}
        >
          <p
            className="min-w-0 flex-1 truncate text-fg-strong"
            style={{
              fontSize: t.size,
              fontWeight: Number(t.weight),
              lineHeight: t.height,
              fontFamily: "var(--font-display)",
              letterSpacing: "-0.025em",
            }}
          >
            투자의 시작, 미래에셋
          </p>
          <div className="flex shrink-0 flex-col items-end">
            <span className="text-[13px] font-semibold text-fg">{t.name}</span>
            <span className="font-mono text-[11.5px] text-fg-subtle">
              {t.size} / {t.weight} / {t.height}
            </span>
            <span className="text-[11.5px] text-fg-subtle">{t.usage}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ── 스페이싱 ────────────────────────────────────────────────────── */

export function SpacingScale() {
  return (
    <div className="not-prose my-8 overflow-hidden rounded-xl border border-border">
      {spacingScale.map((s, i) => (
        <div
          key={s.token}
          className={cn(
            "flex items-center gap-4 px-5 py-2.5",
            i > 0 && "border-t border-border-subtle",
          )}
        >
          <code className="w-12 shrink-0 font-mono text-[12.5px] font-semibold text-fg-strong">
            {s.token}
          </code>
          <code className="w-14 shrink-0 font-mono text-[12.5px] text-fg-subtle">
            {s.px}
          </code>
          <div className="w-28 shrink-0">
            <div className="h-4 rounded-xs bg-accent" style={{ width: s.px }} />
          </div>
          <span className="text-[13.5px] text-fg-muted">{s.usage}</span>
        </div>
      ))}
    </div>
  );
}

/* ── 라운드 ──────────────────────────────────────────────────────── */

export function RadiusScale() {
  return (
    <div className="not-prose my-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
      {radiusScale.map((r) => (
        <div
          key={r.token}
          className="flex flex-col gap-2 rounded-lg border border-border p-4"
        >
          <div
            className="h-14 w-full border-2 border-accent bg-accent-subtle"
            style={{ borderRadius: `var(${r.token})` }}
          />
          <div>
            <p className="font-mono text-[11.5px] font-semibold text-fg-strong">
              {r.px}
            </p>
            <p className="font-mono text-[10.5px] text-fg-subtle">
              {r.token.replace("--orbit-radius-", "radius.")}
            </p>
            <p className="mt-1 text-[12px] leading-snug text-fg-muted">{r.usage}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ── 그림자 ──────────────────────────────────────────────────────── */

export function ShadowScale() {
  return (
    <div className="not-prose my-8 grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-5">
      {shadowScale.map((s) => (
        <div key={s.token} className="flex flex-col gap-2">
          <div
            className="flex h-20 items-center justify-center rounded-lg border border-border bg-bg-elevated"
            style={{ boxShadow: `var(${s.token})` }}
          >
            <span className="font-mono text-[11px] text-fg-subtle">
              {s.token.replace("--shadow-", "")}
            </span>
          </div>
          <p className="text-[12px] leading-snug text-fg-muted">{s.usage}</p>
        </div>
      ))}
    </div>
  );
}

/* ── 모션 ────────────────────────────────────────────────────────── */

export function MotionScale() {
  const [playing, setPlaying] = React.useState(false);

  return (
    <div className="not-prose my-8">
      <div className="overflow-hidden rounded-xl border border-border">
        <table className="w-full text-left text-sm">
          <tbody className="divide-y divide-border-subtle">
            {motionScale.map((m) => (
              <tr key={m.token}>
                <td className="py-2.5 pl-4 pr-4 align-top">
                  <code className="font-mono text-[12.5px] font-semibold text-fg-strong">
                    {m.token.replace("--orbit-", "")}
                  </code>
                </td>
                <td className="py-2.5 pr-4 align-top">
                  <code className="font-mono text-[12px] text-accent">{m.value}</code>
                </td>
                <td className="py-2.5 pr-4 text-[13.5px] text-fg-muted">{m.usage}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4 rounded-xl border border-border p-5">
        <div className="flex items-center justify-between gap-4">
          <p className="text-[13px] font-semibold text-fg-muted">이징 비교</p>
          <button
            type="button"
            onClick={() => setPlaying((v) => !v)}
            className="rounded-md border border-border-strong px-3 py-1 text-[13px] font-semibold text-fg-muted hover:bg-bg-subtle"
          >
            {playing ? "되돌리기" : "재생"}
          </button>
        </div>
        <div className="mt-4 flex flex-col gap-3">
          {[
            { label: "standard", ease: "var(--orbit-ease-standard)" },
            { label: "enter", ease: "var(--orbit-ease-enter)" },
            { label: "exit", ease: "var(--orbit-ease-exit)" },
            { label: "linear (쓰지 않음)", ease: "linear" },
          ].map((row) => (
            <div key={row.label} className="flex items-center gap-3">
              <span className="w-32 shrink-0 font-mono text-[11.5px] text-fg-subtle">
                {row.label}
              </span>
              <div className="relative h-6 flex-1 rounded-full bg-bg-muted">
                <div
                  className="absolute top-1 size-4 rounded-full bg-accent"
                  style={{
                    left: playing ? "calc(100% - 1.25rem)" : "0.25rem",
                    transition: `left 600ms ${row.ease}`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
