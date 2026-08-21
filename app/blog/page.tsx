import type { Metadata } from "next";
import { getAllPosts, getAllTags } from "@/lib/content";
import { BlogList, type PostCard } from "@/components/site/blog-list";

export const metadata: Metadata = {
  title: "블로그",
  description:
    "미래에셋증권 프로덕트 조직이 디자인 시스템을 만들며 내린 결정과 그 근거를 기록합니다.",
};

export default function BlogPage() {
  const posts: PostCard[] = getAllPosts().map((post) => ({
    slug: post.slug,
    href: post.href,
    title: post.frontmatter.title,
    description: post.frontmatter.description,
    date: post.frontmatter.date,
    author: post.frontmatter.author,
    role: post.frontmatter.role,
    category: post.frontmatter.category,
    tags: post.frontmatter.tags ?? [],
    readingTime: post.readingTime,
  }));

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:py-20">
      <header>
        <h1 className="text-[36px] font-bold leading-tight tracking-[-0.035em] text-fg-strong">
          블로그
        </h1>
        <p className="mt-3 text-[17px] leading-relaxed text-fg-muted">
          시스템을 만들며 부딪힌 문제, 내린 결정, 그리고 그 이유.
          잘된 것뿐 아니라 되돌린 것도 함께 적습니다.
        </p>
      </header>

      <BlogList posts={posts} tags={getAllTags().map((t) => t.tag)} />
    </div>
  );
}
