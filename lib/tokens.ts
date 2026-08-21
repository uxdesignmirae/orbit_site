/**
 * 문서에 노출되는 토큰 목록.
 * app/globals.css 의 정의와 짝을 이룬다 — 값을 바꿀 때는 두 곳을 함께 고친다.
 */

export type Swatch = { step: string; varName: string; hex: string };
export type Scale = { name: string; description: string; swatches: Swatch[] };

export const colorScales: Scale[] = [
  {
    name: "Blue",
    description:
      "미래에셋증권 코퍼레이트 블루. 600이 브랜드 기준값이며 링크·선택·포커스 등 상호작용 전반을 담당한다.",
    swatches: [
      { step: "50", varName: "--orbit-blue-50", hex: "#EDF5FC" },
      { step: "100", varName: "--orbit-blue-100", hex: "#D3E6F7" },
      { step: "200", varName: "--orbit-blue-200", hex: "#A8CDEF" },
      { step: "300", varName: "--orbit-blue-300", hex: "#74AFE3" },
      { step: "400", varName: "--orbit-blue-400", hex: "#3D8FD9" },
      { step: "500", varName: "--orbit-blue-500", hex: "#0F72C6" },
      { step: "600", varName: "--orbit-blue-600", hex: "#0059A6" },
      { step: "700", varName: "--orbit-blue-700", hex: "#095196" },
      { step: "800", varName: "--orbit-blue-800", hex: "#04437C" },
      { step: "900", varName: "--orbit-blue-900", hex: "#043B72" },
    ],
  },
  {
    name: "Orange",
    description:
      "미래에셋 CI 오렌지. 브랜드를 환기해야 하는 자리에만 쓴다. 정보 위계를 만드는 색이 아니다.",
    swatches: [
      { step: "50", varName: "--orbit-orange-50", hex: "#FEF4EA" },
      { step: "100", varName: "--orbit-orange-100", hex: "#FDE4CB" },
      { step: "200", varName: "--orbit-orange-200", hex: "#FBC796" },
      { step: "300", varName: "--orbit-orange-300", hex: "#F9A85F" },
      { step: "400", varName: "--orbit-orange-400", hex: "#F7913A" },
      { step: "500", varName: "--orbit-orange-500", hex: "#F58220" },
      { step: "600", varName: "--orbit-orange-600", hex: "#F36910" },
      { step: "700", varName: "--orbit-orange-700", hex: "#D95F0B" },
      { step: "800", varName: "--orbit-orange-800", hex: "#B34C09" },
      { step: "900", varName: "--orbit-orange-900", hex: "#8A3B07" },
    ],
  },
  {
    name: "Gray",
    description:
      "화면의 90% 이상을 차지하는 뉴트럴. 파랑 쪽으로 아주 살짝 기울여 브랜드 블루와 같이 놓아도 탁해 보이지 않는다.",
    swatches: [
      { step: "0", varName: "--orbit-gray-0", hex: "#FFFFFF" },
      { step: "50", varName: "--orbit-gray-50", hex: "#F9FAFB" },
      { step: "100", varName: "--orbit-gray-100", hex: "#F2F4F6" },
      { step: "200", varName: "--orbit-gray-200", hex: "#E5E8EB" },
      { step: "300", varName: "--orbit-gray-300", hex: "#D1D6DB" },
      { step: "400", varName: "--orbit-gray-400", hex: "#B0B8C1" },
      { step: "500", varName: "--orbit-gray-500", hex: "#8B95A1" },
      { step: "600", varName: "--orbit-gray-600", hex: "#6B7684" },
      { step: "700", varName: "--orbit-gray-700", hex: "#4E5968" },
      { step: "800", varName: "--orbit-gray-800", hex: "#333D4B" },
      { step: "900", varName: "--orbit-gray-900", hex: "#191F28" },
      { step: "950", varName: "--orbit-gray-950", hex: "#0F1319" },
    ],
  },
  {
    name: "Red",
    description: "상승·위험. 국내 증시 관행에 따라 상승을 빨강으로 표기한다.",
    swatches: [
      { step: "50", varName: "--orbit-red-50", hex: "#FDEDED" },
      { step: "100", varName: "--orbit-red-100", hex: "#FAD4D4" },
      { step: "300", varName: "--orbit-red-300", hex: "#EF8A8A" },
      { step: "500", varName: "--orbit-red-500", hex: "#E12D2D" },
      { step: "600", varName: "--orbit-red-600", hex: "#D61919" },
      { step: "700", varName: "--orbit-red-700", hex: "#B31414" },
    ],
  },
  {
    name: "Cobalt",
    description:
      "하락. 브랜드 블루(#0059A6)와 명확히 구분되도록 채도를 높이고 보라 쪽으로 밀었다.",
    swatches: [
      { step: "50", varName: "--orbit-cobalt-50", hex: "#EEF1FD" },
      { step: "100", varName: "--orbit-cobalt-100", hex: "#D6DDFA" },
      { step: "300", varName: "--orbit-cobalt-300", hex: "#7F97EC" },
      { step: "500", varName: "--orbit-cobalt-500", hex: "#2F57DC" },
      { step: "600", varName: "--orbit-cobalt-600", hex: "#1B47D5" },
      { step: "700", varName: "--orbit-cobalt-700", hex: "#1639AB" },
    ],
  },
  {
    name: "Green / Amber",
    description: "성공과 주의. 상태 전달에만 쓰고 등락 표현에는 쓰지 않는다.",
    swatches: [
      { step: "green-50", varName: "--orbit-green-50", hex: "#EAF6EA" },
      { step: "green-500", varName: "--orbit-green-500", hex: "#0F9F19" },
      { step: "green-600", varName: "--orbit-green-600", hex: "#0A8C13" },
      { step: "green-700", varName: "--orbit-green-700", hex: "#08710F" },
      { step: "amber-50", varName: "--orbit-amber-50", hex: "#FDF6E3" },
      { step: "amber-500", varName: "--orbit-amber-500", hex: "#D9A406" },
      { step: "amber-600", varName: "--orbit-amber-600", hex: "#B4910A" },
    ],
  },
];

export type SemanticGroup = {
  title: string;
  description: string;
  tokens: { name: string; usage: string }[];
};

export const semanticGroups: SemanticGroup[] = [
  {
    title: "Surface",
    description: "배경 레이어. 위로 갈수록 밝아진다(다크 모드에서는 반대).",
    tokens: [
      { name: "--bg", usage: "페이지 기본 배경" },
      { name: "--bg-subtle", usage: "섹션 구분, 코드 블록, 테이블 헤더" },
      { name: "--bg-muted", usage: "비활성 입력, secondary 버튼, 트랙" },
      { name: "--bg-elevated", usage: "다이얼로그·팝오버 등 떠 있는 표면" },
      { name: "--bg-inverse", usage: "툴팁처럼 대비를 뒤집는 표면" },
    ],
  },
  {
    title: "Content",
    description: "텍스트와 아이콘. 위계는 색이 아니라 이 4단계로 만든다.",
    tokens: [
      { name: "--fg-strong", usage: "제목, 금액 등 가장 중요한 값" },
      { name: "--fg", usage: "본문 기본" },
      { name: "--fg-muted", usage: "보조 설명, 라벨" },
      { name: "--fg-subtle", usage: "플레이스홀더, 캡션, 메타 정보" },
      { name: "--fg-disabled", usage: "비활성 텍스트" },
    ],
  },
  {
    title: "Border",
    description: "선. 대부분은 --border 하나로 충분하다.",
    tokens: [
      { name: "--border-subtle", usage: "테이블 행 구분처럼 존재감이 없어야 할 선" },
      { name: "--border", usage: "카드·섹션 기본 테두리" },
      { name: "--border-strong", usage: "입력 필드처럼 조작 가능함을 알려야 하는 선" },
    ],
  },
  {
    title: "Accent",
    description: "상호작용의 단일 주조색. 클릭·선택 가능함을 뜻한다.",
    tokens: [
      { name: "--accent", usage: "primary 버튼, 링크, 선택 상태" },
      { name: "--accent-hover", usage: "호버" },
      { name: "--accent-active", usage: "누르는 중" },
      { name: "--accent-subtle", usage: "선택된 행, 정보 콜아웃 배경" },
      { name: "--accent-fg", usage: "accent 배경 위의 글자색" },
    ],
  },
  {
    title: "Market",
    description:
      "등락 전용. 성공/실패를 뜻하는 --success, --danger 와 절대 섞어 쓰지 않는다.",
    tokens: [
      { name: "--market-up", usage: "상승 (빨강)" },
      { name: "--market-down", usage: "하락 (코발트)" },
      { name: "--market-flat", usage: "보합 (회색)" },
    ],
  },
  {
    title: "Status",
    description: "동작의 결과를 알린다.",
    tokens: [
      { name: "--success", usage: "완료·체결" },
      { name: "--warning", usage: "주의·확인 필요" },
      { name: "--danger", usage: "오류·파괴적 동작" },
      { name: "--brand", usage: "미래에셋 CI 오렌지. 브랜드 환기용" },
    ],
  },
];

export const typeScale = [
  { name: "Display", size: "40px", weight: "700", height: "1.2", usage: "랜딩 히어로" },
  { name: "Title 1", size: "28px", weight: "700", height: "1.3", usage: "페이지 제목" },
  { name: "Title 2", size: "22px", weight: "700", height: "1.35", usage: "섹션 제목" },
  { name: "Title 3", size: "18px", weight: "600", height: "1.4", usage: "카드 제목" },
  { name: "Body Large", size: "16px", weight: "400", height: "1.7", usage: "본문 긴 글" },
  { name: "Body", size: "14px", weight: "400", height: "1.6", usage: "UI 기본" },
  { name: "Label", size: "13px", weight: "600", height: "1.5", usage: "폼 라벨, 버튼" },
  { name: "Caption", size: "12px", weight: "400", height: "1.5", usage: "보조 설명" },
];

export const spacingScale = [
  { token: "0.5", px: "2px", usage: "아이콘 미세 조정" },
  { token: "1", px: "4px", usage: "인접 요소 간 최소 간격" },
  { token: "2", px: "8px", usage: "아이콘과 라벨" },
  { token: "3", px: "12px", usage: "폼 요소 내부 여백" },
  { token: "4", px: "16px", usage: "카드 내부 기본 여백" },
  { token: "5", px: "20px", usage: "카드 내부 넉넉한 여백" },
  { token: "6", px: "24px", usage: "블록 사이" },
  { token: "8", px: "32px", usage: "섹션 사이 (모바일)" },
  { token: "12", px: "48px", usage: "섹션 사이 (데스크톱)" },
  { token: "16", px: "64px", usage: "큰 구역 구분" },
  { token: "24", px: "96px", usage: "랜딩 섹션 사이" },
];

export const radiusScale = [
  { token: "--orbit-radius-xs", px: "2px", usage: "체크박스, 작은 뱃지" },
  { token: "--orbit-radius-sm", px: "4px", usage: "뱃지, 태그" },
  { token: "--orbit-radius-md", px: "6px", usage: "small 버튼·입력" },
  { token: "--orbit-radius-lg", px: "10px", usage: "기본 버튼·입력·카드" },
  { token: "--orbit-radius-xl", px: "14px", usage: "큰 카드, 다이얼로그" },
  { token: "--orbit-radius-2xl", px: "20px", usage: "바텀시트, 히어로 카드" },
  { token: "--orbit-radius-full", px: "9999px", usage: "칩, 아바타, 프로그레스" },
];

export const shadowScale = [
  { token: "--shadow-xs", usage: "선택된 세그먼트처럼 살짝 떠 있는 요소" },
  { token: "--shadow-sm", usage: "카드 호버" },
  { token: "--shadow-md", usage: "드롭다운, 팝오버" },
  { token: "--shadow-lg", usage: "다이얼로그" },
  { token: "--shadow-xl", usage: "모달, 바텀시트" },
];

export const motionScale = [
  {
    token: "--orbit-duration-fast",
    value: "120ms",
    usage: "색 변화, 호버 — 눈치채지 못할 만큼 빨라야 한다",
  },
  {
    token: "--orbit-duration-base",
    value: "180ms",
    usage: "토글, 아코디언 펼침",
  },
  {
    token: "--orbit-duration-slow",
    value: "280ms",
    usage: "다이얼로그·바텀시트 등장",
  },
  {
    token: "--orbit-ease-standard",
    value: "cubic-bezier(0.2, 0, 0.15, 1)",
    usage: "화면 안에서 움직이는 대부분",
  },
  {
    token: "--orbit-ease-enter",
    value: "cubic-bezier(0.05, 0.7, 0.1, 1)",
    usage: "밖에서 들어오는 요소",
  },
  {
    token: "--orbit-ease-exit",
    value: "cubic-bezier(0.3, 0, 0.8, 0.15)",
    usage: "밖으로 나가는 요소",
  },
];
