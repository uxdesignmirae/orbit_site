"use client";

import * as React from "react";
import Link from "next/link";
import { Chip } from "@/components/ui/badge";
import { Badge } from "@/components/ui/badge";
import { formatDateShort } from "@/lib/utils";

export type PostCard = {
  slug: string;
  href: string;
  title: string;
  description?: string;
  date: string;
  author?: string;
  role?: string;
  category?: string;
  tags: string[];
  readingTime: number;
};

/**
 * 태그 목록은 서버에서 계산해 내려받는다. 클라이언트에서 localeCompare로
 * 정렬하면 한글 정렬 결과가 Node와 브라우저에서 달라 하이드레이션이 깨진다.
 */
export function BlogList({
  posts,
  tags,
}: {
  posts: PostCard[];
  tags: string[];
}) {
  const [tag, setTag] = React.useState<string>("전체");

  const visible =
    tag === "전체" ? posts : posts.filter((p) => p.tags.includes(tag));

  return (
    <>
      <div className="mt-8 flex flex-wrap gap-2">
        {["전체", ...tags].map((t) => (
          <Chip key={t} selected={tag === t} onClick={() => setTag(t)}>
            {t}
          </Chip>
        ))}
      </div>

      <div className="mt-8 grid gap-px overflow-hidden rounded-xl border border-border bg-border">
        {visible.map((post) => (
          <Link
            key={post.slug}
            href={post.href}
            className="group flex flex-col gap-3 bg-bg p-6 transition-colors hover:bg-bg-subtle sm:flex-row sm:items-start sm:gap-8"
          >
            <div className="shrink-0 sm:w-28">
              <time
                dateTime={post.date}
                className="text-[13px] tabular-nums text-fg-subtle"
              >
                {formatDateShort(post.date)}
              </time>
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                {post.category && (
                  <Badge tone="accent" size="sm">
                    {post.category}
                  </Badge>
                )}
                {post.tags.slice(0, 3).map((t) => (
                  <span key={t} className="text-xs text-fg-subtle">
                    #{t}
                  </span>
                ))}
              </div>

              <h2 className="mt-2 text-[18px] font-bold leading-snug text-fg-strong group-hover:text-accent">
                {post.title}
              </h2>

              {post.description && (
                <p className="mt-1.5 text-[14px] leading-relaxed text-fg-muted">
                  {post.description}
                </p>
              )}

              <p className="mt-3 text-xs text-fg-subtle">
                {post.author}
                {post.role && ` · ${post.role}`}
                {` · ${post.readingTime}분 분량`}
              </p>
            </div>
          </Link>
        ))}

        {visible.length === 0 && (
          <p className="bg-bg p-12 text-center text-sm text-fg-subtle">
            &lsquo;{tag}&rsquo; 태그의 글이 아직 없습니다.
          </p>
        )}
      </div>
    </>
  );
}
