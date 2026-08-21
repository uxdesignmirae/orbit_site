export type NavItem = {
  title: string;
  href: string;
  badge?: "New" | "Updated" | "WIP";
};

export type NavSection = {
  title: string;
  items: NavItem[];
};

/** 상단 GNB */
export const topNav = [
  { title: "시작하기", href: "/docs/get-started/overview" },
  { title: "파운데이션", href: "/docs/foundations/color" },
  { title: "컴포넌트", href: "/docs/components/button" },
  { title: "패턴", href: "/docs/patterns/numeric" },
  { title: "블로그", href: "/blog" },
];

/** 좌측 사이드바 — 문서 전체 트리 */
export const docsNav: NavSection[] = [
  {
    title: "시작하기",
    items: [
      { title: "ORBIT이란", href: "/docs/get-started/overview" },
      { title: "설치하기", href: "/docs/get-started/installation" },
      { title: "디자이너를 위한 가이드", href: "/docs/get-started/for-designers" },
      { title: "기여하기", href: "/docs/get-started/contributing" },
    ],
  },
  {
    title: "파운데이션",
    items: [
      { title: "컬러", href: "/docs/foundations/color" },
      { title: "타이포그래피", href: "/docs/foundations/typography" },
      { title: "스페이싱", href: "/docs/foundations/spacing" },
      { title: "라운드 & 엘리베이션", href: "/docs/foundations/shape" },
      { title: "모션", href: "/docs/foundations/motion" },
      { title: "접근성", href: "/docs/foundations/accessibility" },
    ],
  },
  {
    title: "컴포넌트",
    items: [
      { title: "Button", href: "/docs/components/button" },
      { title: "Badge", href: "/docs/components/badge" },
      { title: "TextField", href: "/docs/components/text-field" },
      { title: "Select", href: "/docs/components/select" },
      { title: "Checkbox", href: "/docs/components/checkbox" },
      { title: "Radio", href: "/docs/components/radio" },
      { title: "Switch", href: "/docs/components/switch" },
      { title: "SegmentedControl", href: "/docs/components/segmented-control" },
      { title: "Tabs", href: "/docs/components/tabs" },
      { title: "Callout", href: "/docs/components/callout" },
      { title: "Dialog", href: "/docs/components/dialog" },
      { title: "Progress", href: "/docs/components/progress" },
      { title: "Skeleton", href: "/docs/components/skeleton" },
      { title: "PriceChange", href: "/docs/components/price-change", badge: "New" },
    ],
  },
  {
    title: "패턴",
    items: [
      { title: "숫자와 금액 표기", href: "/docs/patterns/numeric" },
      { title: "등락 표현", href: "/docs/patterns/price-movement" },
      { title: "폼과 검증", href: "/docs/patterns/forms" },
      { title: "빈 상태와 로딩", href: "/docs/patterns/empty-loading" },
    ],
  },
];

export const flatDocs = docsNav.flatMap((s) =>
  s.items.map((i) => ({ ...i, section: s.title })),
);

export function getAdjacentDocs(href: string) {
  const index = flatDocs.findIndex((d) => d.href === href);
  if (index === -1) return { prev: null, next: null };
  return {
    prev: index > 0 ? flatDocs[index - 1] : null,
    next: index < flatDocs.length - 1 ? flatDocs[index + 1] : null,
  };
}
