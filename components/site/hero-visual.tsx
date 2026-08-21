/**
 * 히어로 배경 그래픽 — 동심원 궤도 위에 제품(점)들이 놓인 모습.
 * 시스템이 중심에 있고 제품들이 그 주위를 같은 규칙으로 돈다는 뜻.
 */
export function HeroVisual() {
  const rings = [
    { r: 86, dash: "0", opacity: 0.5 },
    { r: 132, dash: "0", opacity: 0.38 },
    { r: 178, dash: "4 6", opacity: 0.3 },
    { r: 224, dash: "4 6", opacity: 0.22 },
    { r: 270, dash: "4 6", opacity: 0.14 },
  ];

  const dots = [
    { r: 86, angle: -35, size: 7, brand: true },
    { r: 132, angle: 128, size: 5.5 },
    { r: 178, angle: 42, size: 5 },
    { r: 178, angle: 212, size: 4 },
    { r: 224, angle: -104, size: 4.5 },
    { r: 270, angle: 18, size: 3.5 },
  ];

  return (
    <svg
      viewBox="-300 -300 600 600"
      className="size-full text-accent"
      aria-hidden
      role="presentation"
    >
      <defs>
        <radialGradient id="orbit-fade" cx="50%" cy="50%" r="50%">
          <stop offset="55%" stopColor="currentColor" stopOpacity="1" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
        </radialGradient>
        <mask id="orbit-mask">
          <rect x="-300" y="-300" width="600" height="600" fill="url(#orbit-fade)" />
        </mask>
      </defs>

      <g mask="url(#orbit-mask)">
        {rings.map((ring) => (
          <circle
            key={ring.r}
            cx="0"
            cy="0"
            r={ring.r}
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray={ring.dash}
            opacity={ring.opacity}
          />
        ))}

        {dots.map((dot, i) => {
          const rad = (dot.angle * Math.PI) / 180;
          return (
            <circle
              key={i}
              cx={Math.cos(rad) * dot.r}
              cy={Math.sin(rad) * dot.r}
              r={dot.size}
              fill={dot.brand ? "var(--brand)" : "currentColor"}
              opacity={dot.brand ? 1 : 0.55}
            />
          );
        })}

        <circle cx="0" cy="0" r="18" fill="currentColor" opacity="0.1" />
        <circle cx="0" cy="0" r="7" fill="currentColor" />
      </g>
    </svg>
  );
}
