import * as React from "react";

export type PropRow = {
  name: string;
  type: string;
  default?: string;
  required?: boolean;
  description: string;
};

export function PropsTable({ rows }: { rows: PropRow[] }) {
  return (
    <div className="not-prose my-6 overflow-x-auto rounded-xl border border-border">
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead>
          <tr className="border-b border-border bg-bg-subtle text-[13px] text-fg-muted">
            <th className="px-4 py-2.5 font-semibold">Prop</th>
            <th className="px-4 py-2.5 font-semibold">타입</th>
            <th className="px-4 py-2.5 font-semibold">기본값</th>
            <th className="px-4 py-2.5 font-semibold">설명</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border-subtle">
          {rows.map((row) => (
            <tr key={row.name} className="align-top">
              <td className="px-4 py-3 whitespace-nowrap">
                <code className="font-mono text-[13px] font-semibold text-fg-strong">
                  {row.name}
                </code>
                {row.required && (
                  <span className="ml-1 text-danger" title="필수">
                    *
                  </span>
                )}
              </td>
              <td className="px-4 py-3">
                <code className="font-mono text-[12.5px] leading-relaxed text-accent">
                  {row.type}
                </code>
              </td>
              <td className="px-4 py-3 whitespace-nowrap">
                <code className="font-mono text-[12.5px] text-fg-subtle">
                  {row.default ?? "—"}
                </code>
              </td>
              <td className="px-4 py-3 leading-relaxed text-fg-muted">
                {row.description}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
