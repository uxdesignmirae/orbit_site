import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import { themeScript } from "@/components/site/theme-toggle";

export const metadata: Metadata = {
  title: {
    default: "ORBIT — 미래에셋증권 디자인 시스템",
    template: "%s · ORBIT",
  },
  description:
    "미래에셋증권 제품 전반의 방향을 잡는 디자인 시스템. 컬러·타이포·컴포넌트부터 금융 도메인 패턴까지, 디자인과 코드가 같은 토큰을 공유합니다.",
  metadataBase: new URL("https://orbit.miraeasset.design"),
  openGraph: {
    type: "website",
    locale: "ko_KR",
    siteName: "ORBIT Design System",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/spoqa/spoqa-han-sans@latest/css/SpoqaHanSansNeo.css"
        />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-dvh antialiased">
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-accent-fg"
        >
          본문으로 건너뛰기
        </a>
        <Header />
        <main id="content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
