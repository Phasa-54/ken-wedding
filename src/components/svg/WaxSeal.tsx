const round = (n: number) => Math.round(n * 100) / 100;

// WaxSeal SVG — embossed monogram stamp
export function WaxSeal({
  monogram = "K & F",
  size = 120,
  color = "#C9A49A",
  accentColor = "#FAF8F5",
}: {
  monogram?: string;
  size?: number;
  color?: string;
  accentColor?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Outer starburst */}
      {Array.from({ length: 24 }).map((_, i) => {
        const angle = (i / 24) * Math.PI * 2;
        const innerR = 52;
        const outerR = i % 2 === 0 ? 58 : 55;
        const x1 = round(60 + Math.cos(angle) * innerR);
        const y1 = round(60 + Math.sin(angle) * innerR);
        const x2 = round(60 + Math.cos(angle) * outerR);
        const y2 = round(60 + Math.sin(angle) * outerR);
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke={accentColor}
            strokeWidth="1.5"
          />
        );
      })}
      {/* Main circle */}
      <circle cx="60" cy="60" r="50" fill={color} />
      <circle
        cx="60"
        cy="60"
        r="50"
        fill="none"
        stroke={accentColor}
        strokeWidth="1.5"
        opacity="0.65"
      />
      {/* Inner ring */}
      <circle
        cx="60"
        cy="60"
        r="42"
        fill="none"
        stroke={accentColor}
        strokeWidth="0.8"
        opacity="0.45"
      />
      {/* Monogram text */}
      <text
        x="60"
        y="66"
        textAnchor="middle"
        fill={accentColor}
        fontSize="14"
        fontFamily="Georgia, serif"
        fontStyle="italic"
        fontWeight="600"
        letterSpacing="1"
      >
        {monogram}
      </text>
      {/* Decorative dots */}
      {[0, 60, 120, 180, 240, 300].map((deg, i) => {
        const rad = (deg * Math.PI) / 180;
        return (
          <circle
            key={i}
            cx={round(60 + Math.cos(rad) * 44)}
            cy={round(60 + Math.sin(rad) * 44)}
            r="1.5"
            fill={accentColor}
            opacity="0.75"
          />
        );
      })}
    </svg>
  );
}
