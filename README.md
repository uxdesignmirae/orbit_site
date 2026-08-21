# ORBIT

미래에셋증권 디자인 시스템 문서 사이트. 컴포넌트 라이브러리와 기술·디자인 블로그를 함께 담습니다.

## 실행

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # 정적 페이지 프리렌더
npm run lint
```

## 구조

```
orbit/
├─ app/
│  ├─ page.tsx                 랜딩
│  ├─ globals.css              ★ 토큰 레이어 (컬러·라운드·모션)
│  ├─ docs/[...slug]/page.tsx  문서 라우트 (content/docs 를 그대로 매핑)
│  └─ blog/                    블로그 목록·상세
├─ content/                    ★ 글은 전부 여기 (.mdx)
│  ├─ docs/{get-started,foundations,components,patterns}/
│  └─ blog/
├─ components/
│  ├─ ui/                      ORBIT 컴포넌트 라이브러리 (14개)
│  ├─ docs/                    Preview·PropsTable·토큰 표 등 문서 전용
│  │  └─ demos.tsx             ★ 모든 살아있는 예제
│  └─ site/                    헤더·사이드바·TOC·푸터
└─ lib/
   ├─ nav.ts                   ★ 사이드바 구조
   ├─ tokens.ts                문서에 노출되는 토큰 목록
   ├─ content.ts               파일시스템 기반 콘텐츠 로딩 + TOC 추출
   └─ demo-source.ts           demos.tsx 에서 #region 구간을 읽어옴
```

## 글 쓰기

`content/blog/`에 `.mdx` 파일을 하나 만들면 목록에 자동으로 뜹니다.

```mdx
---
title: "제목"
description: "목록과 검색에 노출되는 한 줄 요약"
date: "2026-08-21"
author: "이름"
role: "Product Designer"
category: "디자인"        # 엔지니어링 | 디자인 | 디자인 시스템 | 리서치
tags: ["토큰", "컬러"]
---

본문. `<Callout>`, `<DoDont>`, `<Preview name="..." />` 를 그대로 쓸 수 있습니다.
```

문서(`content/docs/`)도 같은 방식이지만, 사이드바에 노출하려면 `lib/nav.ts`에 항목을 추가해야 합니다. 순서가 의미를 갖는 영역이라 일부러 수동으로 관리합니다.

## 컴포넌트 추가

1. `components/ui/<name>.tsx` — 컴포넌트 구현
2. `components/docs/demos.tsx` — `// #region <이름>` ~ `// #endregion` 으로 데모 작성 후 `registry`에 등록
3. `content/docs/components/<name>.mdx` — 문서에서 `<Preview name="<이름>" />` 호출
4. `lib/nav.ts` — 사이드바에 추가

문서에 표시되는 코드는 `demos.tsx`의 해당 구간을 **파일에서 직접 읽어** 보여줍니다. 예제 코드를 MDX에 복사할 필요가 없고, 그래서 문서와 실제 동작이 어긋나지 않습니다.

## 토큰 수정

`app/globals.css`가 단일 소스입니다.

- `:root` 첫 블록 — 원시 팔레트 (`--orbit-blue-600` 등)
- `:root` 두 번째 블록 — 라이트 모드 시맨틱 토큰 (`--accent`, `--fg` 등)
- `.dark` — 다크 모드 시맨틱 토큰
- `@theme inline` — Tailwind 유틸리티 매핑 (`bg-bg-subtle`, `text-fg-muted` …)

문서의 토큰 표에 노출되는 값은 `lib/tokens.ts`에 따로 적혀 있습니다. 값을 바꿀 때는 두 곳을 함께 고치세요.

## 기술 선택 메모

- **MDX는 `@mdx-js/mdx`의 `compile`/`run`을 직접 사용합니다.** `next-mdx-remote@6`은 Next 16 + Turbopack 조합에서 MDX 안 컴포넌트의 props를 통째로 날려버립니다 (`<PropsTable rows={...} />`의 `rows`가 `undefined`로 도착). 관련 코드는 `components/docs/mdx.tsx`.
- **다크 모드의 진짜 저장소는 `<html>`의 `dark` 클래스입니다.** React state로 복제하지 않고 `useSyncExternalStore`로 DOM을 구독합니다 (`components/site/theme-toggle.tsx`).
- **한글 정렬은 서버에서 끝냅니다.** `localeCompare`의 한글 정렬 결과가 Node와 브라우저에서 달라 하이드레이션이 깨집니다. 블로그 태그 목록은 서버에서 계산해 내려보냅니다.
- **문서 제목은 파일 안에서 유일해야 합니다.** 같은 제목이 두 번 나오면 앵커 id가 충돌합니다.

## 스택

Next.js 16 (App Router, Turbopack) · React 19 · Tailwind CSS 4 · MDX · shiki
