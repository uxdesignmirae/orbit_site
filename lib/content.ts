import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const CONTENT_ROOT = path.join(process.cwd(), "content");

export type DocFrontmatter = {
  title: string;
  description?: string;
  status?: "stable" | "beta" | "deprecated" | "planned";
  since?: string;
  figma?: string;
  source?: string;
};

export type BlogFrontmatter = {
  title: string;
  description?: string;
  date: string;
  author?: string;
  role?: string;
  tags?: string[];
  category?: "엔지니어링" | "디자인" | "디자인 시스템" | "리서치";
  cover?: string;
};

export type Doc = {
  slug: string[];
  href: string;
  frontmatter: DocFrontmatter;
  content: string;
};

export type Post = {
  slug: string;
  href: string;
  frontmatter: BlogFrontmatter;
  content: string;
  readingTime: number;
};

function walk(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return walk(full);
    return entry.isFile() && /\.mdx?$/.test(entry.name) ? [full] : [];
  });
}

/** 한글은 분당 500자, 영문 단어는 분당 220단어로 환산 */
function estimateReadingTime(text: string) {
  const korean = (text.match(/[ㄱ-힝]/g) ?? []).length;
  const words = text.replace(/[ㄱ-힝]/g, " ").trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(korean / 500 + words / 220));
}

/* ── Docs ─────────────────────────────────────────────────────────── */

export function getAllDocs(): Doc[] {
  const base = path.join(CONTENT_ROOT, "docs");
  return walk(base).map((file) => {
    const slug = path
      .relative(base, file)
      .replace(/\.mdx?$/, "")
      .split(path.sep);
    const { data, content } = matter(fs.readFileSync(file, "utf8"));
    return {
      slug,
      href: `/docs/${slug.join("/")}`,
      frontmatter: data as DocFrontmatter,
      content,
    };
  });
}

export function getDoc(slug: string[]): Doc | null {
  const base = path.join(CONTENT_ROOT, "docs");
  const candidates = [
    path.join(base, ...slug) + ".mdx",
    path.join(base, ...slug) + ".md",
    path.join(base, ...slug, "index.mdx"),
  ];
  const file = candidates.find((c) => fs.existsSync(c));
  if (!file) return null;
  const { data, content } = matter(fs.readFileSync(file, "utf8"));
  return {
    slug,
    href: `/docs/${slug.join("/")}`,
    frontmatter: data as DocFrontmatter,
    content,
  };
}

/* ── Blog ─────────────────────────────────────────────────────────── */

export function getAllPosts(): Post[] {
  const base = path.join(CONTENT_ROOT, "blog");
  return walk(base)
    .map((file) => {
      const slug = path.basename(file).replace(/\.mdx?$/, "");
      const { data, content } = matter(fs.readFileSync(file, "utf8"));
      return {
        slug,
        href: `/blog/${slug}`,
        frontmatter: data as BlogFrontmatter,
        content,
        readingTime: estimateReadingTime(content),
      };
    })
    .sort((a, b) => (a.frontmatter.date < b.frontmatter.date ? 1 : -1));
}

export function getPost(slug: string): Post | null {
  return getAllPosts().find((p) => p.slug === slug) ?? null;
}

export function getAllTags(): { tag: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const post of getAllPosts()) {
    for (const tag of post.frontmatter.tags ?? []) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }
  return [...counts.entries()]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || (a.tag < b.tag ? -1 : a.tag > b.tag ? 1 : 0));
}

/* ── 목차(TOC) 추출 ────────────────────────────────────────────────── */

export type TocEntry = { id: string; text: string; level: 2 | 3 };

export function slugify(text: string) {
  return text
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .replace(/\s+/g, "-");
}

export function extractToc(markdown: string): TocEntry[] {
  const withoutCode = markdown.replace(/```[\s\S]*?```/g, "");
  const entries: TocEntry[] = [];
  const seen = new Map<string, number>();
  const re = /^(#{2,3})\s+(.+?)\s*$/gm;

  let match: RegExpExecArray | null;
  while ((match = re.exec(withoutCode)) !== null) {
    const level = match[1].length as 2 | 3;
    const text = match[2].replace(/`/g, "").replace(/\[(.+?)\]\(.*?\)/g, "$1");
    const base = slugify(text);

    // 같은 제목이 두 번 나오면 앵커가 충돌한다. 여기서는 키만 유일하게 만들고,
    // 실제 문서에서는 제목을 다르게 짓는 것이 원칙이다.
    const count = seen.get(base) ?? 0;
    seen.set(base, count + 1);

    entries.push({ id: count === 0 ? base : `${base}-${count + 1}`, text, level });
  }
  return entries;
}
