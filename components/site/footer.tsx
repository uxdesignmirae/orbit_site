import Link from "next/link";
import { Logo } from "./logo";
import { docsNav } from "@/lib/nav";

const external = [
  { title: "미래에셋증권", href: "https://securities.miraeasset.com/" },
  { title: "M-STOCK", href: "https://securities.miraeasset.com/" },
  { title: "Figma 라이브러리", href: "https://www.figma.com/community" },
  { title: "GitHub", href: "https://github.com/miraeasset/orbit" },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-bg-subtle">
      <div className="mx-auto max-w-[1400px] px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <Logo />
            <p className="mt-3 max-w-xs text-[13px] leading-relaxed text-fg-subtle">
              미래에셋증권 제품 전반의 방향을 잡는 디자인 시스템.
              디자인과 코드가 같은 토큰을 공유합니다.
            </p>
          </div>

          {docsNav.slice(0, 3).map((section) => (
            <div key={section.title}>
              <p className="mb-3 text-[13px] font-bold text-fg">{section.title}</p>
              <ul className="flex flex-col gap-2">
                {section.items.slice(0, 5).map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-[13px] text-fg-subtle transition-colors hover:text-accent"
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-fg-subtle">
            © {new Date().getFullYear()} Mirae Asset Securities. ORBIT Design System.
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {external.map((item) => (
              <li key={item.title}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs text-fg-subtle transition-colors hover:text-accent"
                >
                  {item.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
