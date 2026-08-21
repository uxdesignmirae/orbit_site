"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { docsNav } from "@/lib/nav";
import { Badge } from "@/components/ui/badge";

export function Sidebar() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="문서 목차"
      className="flex flex-col gap-7 pb-16 pr-4 text-sm"
    >
      {docsNav.map((section) => (
        <div key={section.title}>
          <p className="mb-2 px-3 text-[11px] font-bold uppercase tracking-[0.08em] text-fg-subtle">
            {section.title}
          </p>
          <ul className="flex flex-col gap-px border-l border-border">
            {section.items.map((item) => {
              const active = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "-ml-px flex items-center gap-2 border-l py-1.5 pl-3 pr-2 text-[13.5px] transition-colors duration-150",
                      active
                        ? "border-accent font-semibold text-accent"
                        : "border-transparent text-fg-muted hover:border-border-strong hover:text-fg",
                    )}
                  >
                    <span className="truncate">{item.title}</span>
                    {item.badge && (
                      <Badge
                        tone={item.badge === "New" ? "brand" : "neutral"}
                        size="sm"
                      >
                        {item.badge}
                      </Badge>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}
