import fs from "node:fs";
import path from "node:path";

const DEMO_FILE = path.join(process.cwd(), "components/docs/demos.tsx");

let cache: Map<string, string> | null = null;

/**
 * demos.tsx의 `// #region <name>` ~ `// #endregion` 구간을 그대로 읽어온다.
 * 문서에 보이는 코드와 실제로 렌더되는 코드가 같은 파일에서 나오므로
 * 예제와 설명이 어긋날 일이 없다.
 */
function loadRegions(): Map<string, string> {
  if (cache && process.env.NODE_ENV === "production") return cache;

  const source = fs.readFileSync(DEMO_FILE, "utf8");
  const map = new Map<string, string>();
  const re = /\/\/ #region (\S+)\n([\s\S]*?)\n\/\/ #endregion/g;

  let match: RegExpExecArray | null;
  while ((match = re.exec(source)) !== null) {
    map.set(match[1], match[2]);
  }

  cache = map;
  return map;
}

export function getDemoSource(name: string): string {
  const region = loadRegions().get(name);
  if (!region) {
    return `// '${name}' 데모를 components/docs/demos.tsx 에서 찾지 못했습니다.`;
  }
  return region;
}
