import * as React from "react";
import {
  Info,
  CheckCircle2,
  AlertTriangle,
  AlertOctagon,
  Lightbulb,
} from "lucide-react";
import { cn } from "@/lib/utils";

export type CalloutTone = "info" | "success" | "warning" | "danger" | "tip";

const tones: Record<
  CalloutTone,
  { wrap: string; icon: React.ElementType; iconClass: string }
> = {
  info: {
    wrap: "bg-accent-subtle border-accent-border",
    icon: Info,
    iconClass: "text-accent",
  },
  success: {
    wrap: "bg-success-subtle border-success/25",
    icon: CheckCircle2,
    iconClass: "text-success",
  },
  warning: {
    wrap: "bg-warning-subtle border-warning/30",
    icon: AlertTriangle,
    iconClass: "text-warning",
  },
  danger: {
    wrap: "bg-danger-subtle border-danger/25",
    icon: AlertOctagon,
    iconClass: "text-danger",
  },
  tip: {
    wrap: "bg-brand-subtle border-brand/25",
    icon: Lightbulb,
    iconClass: "text-brand",
  },
};

export interface CalloutProps extends React.HTMLAttributes<HTMLDivElement> {
  tone?: CalloutTone;
  title?: string;
}

export function Callout({
  className,
  tone = "info",
  title,
  children,
  ...props
}: CalloutProps) {
  const { wrap, icon: Icon, iconClass } = tones[tone];

  return (
    <div
      className={cn(
        "flex gap-3 rounded-lg border px-4 py-3.5 text-sm leading-relaxed",
        wrap,
        className,
      )}
      {...props}
    >
      <Icon className={cn("mt-0.5 size-[18px] shrink-0", iconClass)} aria-hidden />
      <div className="min-w-0 flex-1 [&>:first-child]:mt-0 [&>:last-child]:mb-0">
        {title && (
          <p className="mb-1 font-semibold text-fg-strong">{title}</p>
        )}
        <div className="text-fg-muted [&_a]:font-medium [&_a]:text-accent [&_a]:underline [&_a]:underline-offset-2">
          {children}
        </div>
      </div>
    </div>
  );
}
