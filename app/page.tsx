import Link from "next/link";
import {
  ArrowRight,
  Blocks,
  Palette,
  Layers,
  PenLine,
} from "lucide-react";
import { GithubIcon, FigmaIcon } from "@/components/site/brand-icons";
import { getAllPosts } from "@/lib/content";
import { formatDateShort } from "@/lib/utils";
import { HeroVisual } from "@/components/site/hero-visual";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Demo } from "@/components/docs/demos";

const pillars = [
  {
    icon: Palette,
    title: "파운데이션",
    description:
      "컬러·타이포·간격·모션. 브랜드를 코드가 읽을 수 있는 값으로 바꿔 놓았습니다.",
    href: "/docs/foundations/color",
    meta: "6개 문서",
  },
  {
    icon: Blocks,
    title: "컴포넌트",
    description:
      "접근성과 상태 처리가 이미 들어 있는 UI 조각. 복사해서 바로 쓸 수 있습니다.",
    href: "/docs/components/button",
    meta: "14개 컴포넌트",
  },
  {
    icon: Layers,
    title: "패턴",
    description:
      "금액 표기, 등락 표현, 주문 폼처럼 증권 서비스에서 반복되는 문제의 정답지.",
    href: "/docs/patterns/numeric",
    meta: "4개 패턴",
  },
  {
    icon: PenLine,
    title: "블로그",
    description:
      "시스템을 만들며 내린 결정과 그 이유. 우리가 배운 것을 밖으로도 꺼내 놓습니다.",
    href: "/blog",
    meta: "기술 · 디자인",
  },
];

const stats = [
  { value: "14", label: "컴포넌트" },
  { value: "180+", label: "디자인 토큰" },
  { value: "2", label: "테마 (Light · Dark)" },
  { value: "WCAG AA", label: "대비 기준" },
];

const showcase = [
  { name: "Button", demo: "button-variants" },
  { name: "PriceChange", demo: "price-change-table" },
  { name: "SegmentedControl", demo: "segmented-basic" },
  { name: "Callout", demo: "callout-tones" },
];

export default function HomePage() {
  const posts = getAllPosts().slice(0, 3);

  return (
    <>
      {/* ── Hero ────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-b border-border">
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 hidden size-[720px] -translate-y-1/2 translate-x-[6%] opacity-[0.55] lg:block"
          aria-hidden
        >
          <HeroVisual />
        </div>

        <div className="relative mx-auto max-w-[1400px] px-4 py-24 sm:px-6 lg:py-32">
          <div className="max-w-2xl">
            <Badge tone="accent" variant="soft" className="mb-6">
              v0.1.0 · 공개 준비 중
            </Badge>

            <h1 className="text-[40px] font-bold leading-[1.15] tracking-[-0.035em] text-fg-strong sm:text-[56px]">
              미래에셋증권의
              <br />
              디자인 시스템, ORBIT
            </h1>

            <p className="mt-6 max-w-xl text-[17px] leading-[1.75] text-fg-muted">
              ORBIT은 미래에셋증권 제품들이 같은 궤도를 돌게 하는 디자인
              시스템입니다. 컴포넌트·토큰·패턴을 한곳에 모아, 디자이너와
              개발자가 같은 언어로 더 빠르고 일관된 경험을 만듭니다.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link href="/docs/get-started/overview">
                <Button size="lg" suffixIcon={<ArrowRight className="size-4" />}>
                  시작하기
                </Button>
              </Link>
              <Link href="/docs/components/button">
                <Button size="lg" variant="outline">
                  컴포넌트 둘러보기
                </Button>
              </Link>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-fg-subtle">
              <a
                href="https://github.com/miraeasset/orbit"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-accent"
              >
                <GithubIcon className="size-4" /> GitHub
              </a>
              <a
                href="https://www.figma.com/community"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-accent"
              >
                <FigmaIcon className="size-4" /> Figma 라이브러리
              </a>
              <span className="font-mono">npm i @miraeasset/orbit</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats ───────────────────────────────────────────────── */}
      <section className="border-b border-border bg-bg-subtle">
        <div className="mx-auto grid max-w-[1400px] grid-cols-2 px-4 sm:px-6 lg:grid-cols-4 lg:divide-x lg:divide-border">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="py-8 lg:py-10 lg:pl-8 lg:first:pl-0"
            >
              <p className="font-display text-[28px] font-bold tracking-tight text-fg-strong tabular-nums">
                {stat.value}
              </p>
              <p className="mt-1 text-[13px] text-fg-subtle">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Pillars ─────────────────────────────────────────────── */}
      <section className="mx-auto max-w-[1400px] px-4 py-20 sm:px-6 lg:py-24">
        <h2 className="text-[28px] font-bold tracking-[-0.03em] text-fg-strong">
          어디서부터 볼까요
        </h2>
        <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-fg-muted">
          디자이너는 파운데이션부터, 개발자는 컴포넌트부터 보는 걸 권합니다.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pillar) => (
            <Link
              key={pillar.href}
              href={pillar.href}
              className="group flex flex-col rounded-xl border border-border bg-bg p-6 transition-all duration-200 hover:border-accent-border hover:shadow-md"
            >
              <pillar.icon
                className="size-6 text-accent transition-transform duration-200 group-hover:-translate-y-0.5"
                strokeWidth={1.6}
              />
              <h3 className="mt-4 text-[17px] font-bold text-fg-strong">
                {pillar.title}
              </h3>
              <p className="mt-2 flex-1 text-[13.5px] leading-relaxed text-fg-muted">
                {pillar.description}
              </p>
              <p className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-fg-subtle transition-colors group-hover:text-accent">
                {pillar.meta}
                <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Showcase ────────────────────────────────────────────── */}
      <section className="border-y border-border bg-bg-subtle">
        <div className="mx-auto max-w-[1400px] px-4 py-20 sm:px-6 lg:py-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-[28px] font-bold tracking-[-0.03em] text-fg-strong">
                살아있는 컴포넌트
              </h2>
              <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-fg-muted">
                문서에 있는 예제는 스크린샷이 아니라 실제로 동작하는 컴포넌트입니다.
                눌러보고, 입력해보고, 다크 모드로 바꿔보세요.
              </p>
            </div>
            <Link href="/docs/components/button">
              <Button variant="outline" suffixIcon={<ArrowRight className="size-4" />}>
                전체 보기
              </Button>
            </Link>
          </div>

          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            {showcase.map((item) => (
              <div
                key={item.name}
                className="overflow-hidden rounded-xl border border-border bg-bg"
              >
                <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
                  <span className="font-mono text-[12.5px] font-semibold text-fg-muted">
                    {"<"}
                    {item.name}
                    {" />"}
                  </span>
                  <Link
                    href={`/docs/components/${item.demo.split("-").slice(0, -1).join("-")}`}
                    className="text-xs font-semibold text-fg-subtle transition-colors hover:text-accent"
                  >
                    문서 →
                  </Link>
                </div>
                <div className="p-6">
                  <Demo name={item.demo} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Latest posts ────────────────────────────────────────── */}
      {posts.length > 0 && (
        <section className="mx-auto max-w-[1400px] px-4 py-20 sm:px-6 lg:py-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-[28px] font-bold tracking-[-0.03em] text-fg-strong">
                최근 글
              </h2>
              <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-fg-muted">
                시스템을 만들며 내린 결정과 그 근거를 기록합니다.
              </p>
            </div>
            <Link href="/blog">
              <Button variant="outline" suffixIcon={<ArrowRight className="size-4" />}>
                블로그
              </Button>
            </Link>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={post.href}
                className="group flex flex-col rounded-xl border border-border p-6 transition-all duration-200 hover:border-accent-border hover:shadow-md"
              >
                {post.frontmatter.category && (
                  <Badge tone="accent" size="sm" className="self-start">
                    {post.frontmatter.category}
                  </Badge>
                )}
                <h3 className="mt-3 text-[17px] font-bold leading-snug text-fg-strong group-hover:text-accent">
                  {post.frontmatter.title}
                </h3>
                <p className="mt-2 line-clamp-2 flex-1 text-[13.5px] leading-relaxed text-fg-muted">
                  {post.frontmatter.description}
                </p>
                <p className="mt-4 text-xs text-fg-subtle tabular-nums">
                  {formatDateShort(post.frontmatter.date)} · {post.readingTime}분
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* ── CTA ─────────────────────────────────────────────────── */}
      <section className="border-t border-border bg-bg-subtle">
        <div className="mx-auto max-w-[1400px] px-4 py-20 text-center sm:px-6">
          <h2 className="text-[28px] font-bold tracking-[-0.03em] text-fg-strong">
            함께 만들어요
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-[15px] leading-relaxed text-fg-muted">
            ORBIT은 완성된 규칙집이 아니라 계속 자라는 시스템입니다.
            빠진 컴포넌트, 어색한 토큰, 더 나은 패턴이 있다면 알려주세요.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/docs/get-started/contributing">
              <Button size="lg">기여 가이드 보기</Button>
            </Link>
            <a
              href="https://github.com/miraeasset/orbit/issues"
              target="_blank"
              rel="noreferrer"
            >
              <Button size="lg" variant="outline" prefixIcon={<GithubIcon className="size-4" />}>
                이슈 남기기
              </Button>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
