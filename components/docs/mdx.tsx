import * as React from "react";
import Link from "next/link";
import * as jsxRuntime from "react/jsx-runtime";
import { compile, run } from "@mdx-js/mdx";
import remarkGfm from "remark-gfm";
import rehypePrettyCode from "rehype-pretty-code";
import { cn } from "@/lib/utils";
import { slugify } from "@/lib/content";
import { shikiThemes } from "@/lib/highlight";

import { Preview } from "./preview";
import { PropsTable } from "./props-table";
import { DoDont, Do, Dont, DocMeta } from "./guidance";
import {
  ColorScales,
  SemanticTokens,
  TypeScale,
  SpacingScale,
  RadiusScale,
  ShadowScale,
  MotionScale,
} from "./tokens";
import { Callout } from "@/components/ui/callout";
import { Badge } from "@/components/ui/badge";

/** 제목 텍스트에서 앵커 id를 만든다. lib/content.ts 의 extractToc 와 같은 규칙. */
function textOf(node: React.ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (React.isValidElement<{ children?: React.ReactNode }>(node)) {
    return textOf(node.props.children);
  }
  return "";
}

function Heading({
  level,
  children,
  className,
}: {
  level: 2 | 3 | 4;
  children?: React.ReactNode;
  className?: string;
}) {
  const id = slugify(textOf(children));
  const Tag = `h${level}` as "h2" | "h3" | "h4";

  return (
    <Tag
      id={id}
      className={cn(
        "group scroll-mt-24 font-bold text-fg-strong",
        level === 2 && "mt-12 mb-3 text-[22px]",
        level === 3 && "mt-8 mb-2 text-[17px]",
        level === 4 && "mt-6 mb-2 text-[15px]",
        className,
      )}
    >
      <a href={`#${id}`} className="no-underline">
        {children}
        <span
          aria-hidden
          className="ml-2 text-fg-subtle opacity-0 transition-opacity group-hover:opacity-100"
        >
          #
        </span>
      </a>
    </Tag>
  );
}

const components = {
  h2: (p: React.ComponentProps<"h2">) => <Heading level={2} {...p} />,
  h3: (p: React.ComponentProps<"h3">) => <Heading level={3} {...p} />,
  h4: (p: React.ComponentProps<"h4">) => <Heading level={4} {...p} />,

  p: (p: React.ComponentProps<"p">) => (
    <p className="my-4 leading-[1.75] text-fg-muted" {...p} />
  ),

  a: ({ href = "", ...p }: React.ComponentProps<"a">) => {
    const external = href.startsWith("http");
    const className =
      "font-medium text-accent underline decoration-accent/30 underline-offset-[3px] hover:decoration-accent";
    return external ? (
      <a href={href} target="_blank" rel="noreferrer" className={className} {...p} />
    ) : (
      <Link href={href} className={className} {...p} />
    );
  },

  ul: (p: React.ComponentProps<"ul">) => (
    <ul className="my-4 flex list-disc flex-col gap-1.5 pl-5 leading-[1.75] text-fg-muted marker:text-fg-subtle" {...p} />
  ),
  ol: (p: React.ComponentProps<"ol">) => (
    <ol className="my-4 flex list-decimal flex-col gap-1.5 pl-5 leading-[1.75] text-fg-muted marker:text-fg-subtle" {...p} />
  ),
  li: (p: React.ComponentProps<"li">) => <li className="pl-1" {...p} />,

  strong: (p: React.ComponentProps<"strong">) => (
    <strong className="font-bold text-fg-strong" {...p} />
  ),

  blockquote: (p: React.ComponentProps<"blockquote">) => (
    <blockquote
      className="my-5 border-l-2 border-accent-border pl-4 text-fg-muted italic"
      {...p}
    />
  ),

  hr: () => <hr className="my-10 border-border" />,

  table: (p: React.ComponentProps<"table">) => (
    <div className="my-6 overflow-x-auto rounded-xl border border-border">
      <table className="w-full min-w-[520px] text-left text-sm" {...p} />
    </div>
  ),
  thead: (p: React.ComponentProps<"thead">) => (
    <thead className="border-b border-border bg-bg-subtle text-[13px] text-fg-muted" {...p} />
  ),
  th: (p: React.ComponentProps<"th">) => (
    <th className="px-4 py-2.5 font-semibold" {...p} />
  ),
  td: (p: React.ComponentProps<"td">) => (
    <td className="border-t border-border-subtle px-4 py-3 align-top leading-relaxed text-fg-muted" {...p} />
  ),

  img: (p: React.ComponentProps<"img">) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img className="my-6 w-full rounded-xl border border-border" alt="" {...p} />
  ),

  // 문서 전용 컴포넌트
  Preview,
  PropsTable,
  DoDont,
  Do,
  Dont,
  DocMeta,
  Callout,
  Badge,
  ColorScales,
  SemanticTokens,
  TypeScale,
  SpacingScale,
  RadiusScale,
  ShadowScale,
  MotionScale,
};

/**
 * MDX를 직접 컴파일해서 실행한다.
 * next-mdx-remote v6는 Next 16 + Turbopack 조합에서 MDX 안 컴포넌트의 props를
 * 통째로 날려버려서(`<PropsTable rows={...} />` 의 rows가 undefined가 된다)
 * @mdx-js/mdx 의 compile/run 을 그대로 쓴다.
 */
async function renderMdx(source: string) {
  const compiled = await compile(source, {
    outputFormat: "function-body",
    development: false,
    remarkPlugins: [remarkGfm],
    rehypePlugins: [
      [
        rehypePrettyCode,
        {
          theme: shikiThemes,
          defaultLang: "tsx",
          keepBackground: false,
        },
      ],
    ],
  });

  const { default: Content } = await run(compiled, {
    ...jsxRuntime,
    baseUrl: import.meta.url,
  });

  return Content as React.ComponentType<{ components?: unknown }>;
}

export async function Mdx({ source }: { source: string }) {
  const Content = await renderMdx(source);

  return (
    <div className="prose-orbit text-[15px]">
      <Content components={components} />
    </div>
  );
}
