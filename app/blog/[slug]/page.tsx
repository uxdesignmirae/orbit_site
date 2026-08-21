import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getAllPosts, getPost, extractToc } from "@/lib/content";
import { formatDate } from "@/lib/utils";
import { Mdx } from "@/components/docs/mdx";
import { Toc } from "@/components/site/toc";
import { Badge } from "@/components/ui/badge";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.frontmatter.title,
    description: post.frontmatter.description,
    openGraph: {
      type: "article",
      publishedTime: post.frontmatter.date,
      authors: post.frontmatter.author ? [post.frontmatter.author] : undefined,
    },
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const toc = extractToc(post.content);
  const others = getAllPosts()
    .filter((p) => p.slug !== post.slug)
    .slice(0, 2);

  return (
    <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
      <div className="flex justify-center gap-10">
        <article className="min-w-0 max-w-3xl flex-1 py-12 lg:py-16">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-fg-subtle transition-colors hover:text-accent"
          >
            <ArrowLeft className="size-3.5" /> 블로그
          </Link>

          <header className="mt-6 border-b border-border pb-8">
            <div className="flex flex-wrap items-center gap-2">
              {post.frontmatter.category && (
                <Badge tone="accent">{post.frontmatter.category}</Badge>
              )}
              {(post.frontmatter.tags ?? []).map((tag) => (
                <span key={tag} className="text-[13px] text-fg-subtle">
                  #{tag}
                </span>
              ))}
            </div>

            <h1 className="mt-4 text-[34px] font-bold leading-[1.25] tracking-[-0.035em] text-fg-strong">
              {post.frontmatter.title}
            </h1>

            {post.frontmatter.description && (
              <p className="mt-4 text-[17px] leading-relaxed text-fg-muted">
                {post.frontmatter.description}
              </p>
            )}

            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-fg-subtle">
              {post.frontmatter.author && (
                <span className="font-semibold text-fg-muted">
                  {post.frontmatter.author}
                </span>
              )}
              {post.frontmatter.role && <span>{post.frontmatter.role}</span>}
              <span aria-hidden>·</span>
              <time dateTime={post.frontmatter.date}>
                {formatDate(post.frontmatter.date)}
              </time>
              <span aria-hidden>·</span>
              <span>{post.readingTime}분 분량</span>
            </div>
          </header>

          <div className="mt-8">
            <Mdx source={post.content} />
          </div>

          {others.length > 0 && (
            <section className="mt-16 border-t border-border pt-8">
              <h2 className="text-[13px] font-bold uppercase tracking-[0.08em] text-fg-subtle">
                다른 글
              </h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {others.map((other) => (
                  <Link
                    key={other.slug}
                    href={other.href}
                    className="group rounded-xl border border-border p-4 transition-colors hover:border-accent-border hover:bg-accent-subtle"
                  >
                    <p className="text-sm font-semibold leading-snug text-fg group-hover:text-accent">
                      {other.frontmatter.title}
                    </p>
                    <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-fg-subtle">
                      {other.frontmatter.description}
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </article>

        <aside className="sticky top-16 hidden h-[calc(100dvh-4rem)] w-[200px] shrink-0 overflow-y-auto py-16 xl:block">
          <Toc entries={toc} />
        </aside>
      </div>
    </div>
  );
}
