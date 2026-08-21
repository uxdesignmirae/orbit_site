"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { GithubIcon, FigmaIcon } from "./brand-icons";
import { cn } from "@/lib/utils";
import { topNav, docsNav } from "@/lib/nav";
import { Logo } from "./logo";
import { ThemeToggle } from "./theme-toggle";
import { IconButton } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export const GITHUB_URL = "https://github.com/miraeasset/orbit";
export const FIGMA_URL = "https://www.figma.com/community";

function IconLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      title={label}
      className="inline-flex size-8 items-center justify-center rounded-md text-fg-subtle transition-colors duration-150 hover:bg-bg-muted hover:text-fg"
    >
      {children}
    </a>
  );
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);
  const closeMenu = () => setOpen(false);

  const isActive = (href: string) => {
    const root = href.split("/").slice(0, 3).join("/");
    return pathname === href || pathname.startsWith(root);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1400px] items-center gap-6 px-4 sm:px-6">
        <Link href="/" className="shrink-0 rounded-sm" aria-label="ORBIT 홈">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="주요 메뉴">
          {topNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-md px-3 py-1.5 text-sm font-semibold transition-colors duration-150",
                isActive(item.href)
                  ? "text-fg-strong"
                  : "text-fg-subtle hover:bg-bg-muted hover:text-fg",
              )}
            >
              {item.title}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-1">
          <Badge tone="neutral" size="sm" className="mr-1.5 hidden font-mono sm:inline-flex">
            v0.1.0
          </Badge>
          <IconLink href={FIGMA_URL} label="Figma 라이브러리">
            <FigmaIcon className="size-[17px]" />
          </IconLink>
          <IconLink href={GITHUB_URL} label="GitHub 저장소">
            <GithubIcon className="size-[17px]" />
          </IconLink>
          <ThemeToggle />
          <IconButton
            label={open ? "메뉴 닫기" : "메뉴 열기"}
            size="sm"
            className="md:hidden"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </IconButton>
        </div>
      </div>

      {open && (
        <div className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border bg-bg px-4 py-4 md:hidden">
          <nav aria-label="모바일 메뉴" className="flex flex-col gap-6">
            <div className="flex flex-col gap-0.5">
              {topNav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  className="rounded-md px-3 py-2 text-sm font-semibold text-fg"
                >
                  {item.title}
                </Link>
              ))}
            </div>
            {docsNav.map((section) => (
              <div key={section.title}>
                <p className="px-3 pb-1.5 text-xs font-bold text-fg-subtle">
                  {section.title}
                </p>
                <div className="flex flex-col">
                  {section.items.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={closeMenu}
                      className={cn(
                        "rounded-md px-3 py-1.5 text-[13px]",
                        pathname === item.href
                          ? "font-semibold text-accent"
                          : "text-fg-muted",
                      )}
                    >
                      {item.title}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
