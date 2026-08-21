import { codeToHtml } from "shiki";

export const shikiThemes = {
  light: "github-light",
  dark: "github-dark",
} as const;

/**
 * 라이트/다크 두 테마를 CSS 변수로 함께 굽는다.
 * 다크 전환은 globals.css의 `.dark .shiki` 규칙이 담당하므로
 * 런타임 재하이라이팅이 필요 없다.
 */
export async function highlight(code: string, lang = "tsx") {
  return codeToHtml(code.trim(), {
    lang,
    themes: shikiThemes,
    defaultColor: "light",
  });
}
