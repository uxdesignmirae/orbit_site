import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getAllDocs, getDoc, extractToc } from "@/lib/content";
import { getAdjacentDocs, flatDocs } from "@/lib/nav";
import { Mdx } from "@/components/docs/mdx";
import { Toc } from "@/components/site/toc";

type Params = { slug: string[] };

export function generateStaticParams(): Params[] {
  return getAllDocs().map((doc) => ({ slug: doc.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const doc = getDoc(slug);
  if (!doc) return {};
  return {
    title: doc.frontmatter.title,
    description: doc.frontmatter.description,
  };
}

export default async function DocPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const doc = getDoc(slug);
  if (!doc) notFound();

  const toc = extractToc(doc.content);
  const { prev, next } = getAdjacentDocs(doc.href);
  const section = flatDocs.find((d) => d.href === doc.href)?.section;

  return (
    <div className="flex gap-10">
      <article className="min-w-0 flex-1 py-10 xl:max-w-3xl">
        <header className="mb-8">
          {section && (
            <p className="mb-2 text-[13px] font-semibold text-accent">
              {section}
            </p>
          )}
          <h1 className="text-[32px] font-bold leading-tight tracking-[-0.03em] text-fg-strong">
            {doc.frontmatter.title}
          </h1>
          {doc.frontmatter.description && (
            <p className="mt-3 text-[17px] leading-relaxed text-fg-muted">
              {doc.frontmatter.description}
            </p>
          )}
        </header>

        <Mdx source={doc.content} />

        <nav className="mt-16 grid gap-3 border-t border-border pt-8 sm:grid-cols-2">
          {prev ? (
            <Link
              href={prev.href}
              className="group flex flex-col gap-1 rounded-xl border border-border p-4 transition-colors hover:border-accent-border hover:bg-accent-subtle"
            >
              <span className="flex items-center gap-1 text-xs text-fg-subtle">
                <ArrowLeft className="size-3.5" /> 이전
              </span>
              <span className="text-sm font-semibold text-fg group-hover:text-accent">
                {prev.title}
              </span>
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link
              href={next.href}
              className="group flex flex-col items-end gap-1 rounded-xl border border-border p-4 text-right transition-colors hover:border-accent-border hover:bg-accent-subtle sm:col-start-2"
            >
              <span className="flex items-center gap-1 text-xs text-fg-subtle">
                다음 <ArrowRight className="size-3.5" />
              </span>
              <span className="text-sm font-semibold text-fg group-hover:text-accent">
                {next.title}
              </span>
            </Link>
          )}
        </nav>
      </article>

      <aside className="sticky top-16 hidden h-[calc(100dvh-4rem)] w-[200px] shrink-0 overflow-y-auto py-10 xl:block">
        <Toc entries={toc} />
      </aside>
    </div>
  );
}
