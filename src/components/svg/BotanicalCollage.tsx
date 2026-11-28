const round = (n: number) => Math.round(n * 100) / 100;

// Botanical SVG cutouts — dahlia, calla lily, anthurium, amaranthus
export function Dahlia({
  size = 80,
  color = "#6B7028",
  className = "",
}: {
  size?: number;
  color?: string;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Petals */}
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i / 12) * Math.PI * 2;
        const x1 = round(40 + Math.cos(angle) * 8);
        const y1 = round(40 + Math.sin(angle) * 8);
        const x2 = round(40 + Math.cos(angle) * 32);
        const y2 = round(40 + Math.sin(angle) * 32);
        const cp1x = round(40 + Math.cos(angle + 0.4) * 20);
        const cp1y = round(40 + Math.sin(angle + 0.4) * 20);
        const cp2x = round(40 + Math.cos(angle - 0.4) * 20);
        const cp2y = round(40 + Math.sin(angle - 0.4) * 20);
        return (
          <path
            key={i}
            d={`M ${x1} ${y1} C ${cp1x} ${cp1y} ${x2} ${y2} ${x2} ${y2} C ${cp2x} ${cp2y} ${x1} ${y1} ${x1} ${y1}`}
            fill={color}
            opacity="0.85"
          />
        );
      })}
      {/* Inner petals */}
      {Array.from({ length: 8 }).map((_, i) => {
        const angle = (i / 8) * Math.PI * 2 + 0.2;
        const x1 = round(40 + Math.cos(angle) * 5);
        const y1 = round(40 + Math.sin(angle) * 5);
        const x2 = round(40 + Math.cos(angle) * 18);
        const y2 = round(40 + Math.sin(angle) * 18);
        const cx = round((x1 + x2) / 2);
        const cy = round((y1 + y2) / 2);
        return (
          <ellipse
            key={i}
            cx={cx}
            cy={cy}
            rx="4"
            ry="8"
            fill={color}
            opacity="0.7"
            transform={`rotate(${round((i / 8) * 360)} ${cx} ${cy})`}
          />
        );
      })}
      {/* Centre */}
      <circle cx="40" cy="40" r="7" fill="#C67F85" opacity="0.85" />
    </svg>
  );
}

export function CallaLily({
  size = 90,
  color = "#FAF8F5",
  stemColor = "#896c4a",
  className = "",
}: {
  size?: number;
  color?: string;
  stemColor?: string;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size * 1.3}
      viewBox="0 0 90 117"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Stem */}
      <path
        d="M 45 110 Q 42 90 40 70"
        stroke={stemColor}
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
      />
      {/* Leaf */}
      <path
        d="M 42 85 Q 20 70 18 55 Q 35 60 42 85"
        fill={stemColor}
        opacity="0.7"
      />
      {/* Spathe */}
      <path
        d="M 40 70 Q 15 55 20 30 Q 30 10 45 15 Q 60 10 70 30 Q 75 55 50 70 Z"
        fill={color}
        stroke={stemColor}
        strokeWidth="1"
        opacity="0.9"
      />
      {/* Spadix */}
      <path
        d="M 45 15 Q 47 35 48 60"
        stroke="#C67F85"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function HangingAmaranthus({
  height = 120,
  color = "#C67F85",
  className = "",
}: {
  height?: number;
  color?: string;
  className?: string;
}) {
  return (
    <svg
      width={30}
      height={height}
      viewBox="0 0 30 120"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Main hanging strand */}
      <path
        d="M 15 0 Q 13 30 15 60 Q 17 90 14 120"
        stroke={color}
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
      />
      {/* Small flower clusters */}
      {[10, 25, 40, 55, 70, 85, 100, 115].map((y, i) => (
        <g key={i}>
          <circle
            cx={15 + (i % 2 === 0 ? -3 : 3)}
            cy={y}
            r="4"
            fill={color}
            opacity="0.8"
          />
          <circle
            cx={15 + (i % 2 === 0 ? -3 : 3)}
            cy={y}
            r="2"
            fill="#CCDECB"
            opacity="0.75"
          />
        </g>
      ))}
    </svg>
  );
}

export function FloralSprig({
  size = 60,
  color = "#896c4a",
  className = "",
}: {
  size?: number;
  color?: string;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 60 60"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Central stem */}
      <path
        d="M 30 55 Q 28 35 30 15"
        stroke={color}
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />
      {/* Leaves */}
      <path
        d="M 29 40 Q 10 32 12 20 Q 24 28 29 40"
        fill={color}
        opacity="0.75"
      />
      <path
        d="M 31 32 Q 50 24 48 12 Q 36 20 31 32"
        fill={color}
        opacity="0.75"
      />
      <path
        d="M 28 22 Q 12 15 15 5 Q 25 12 28 22"
        fill={color}
        opacity="0.6"
      />
      {/* Tiny flower */}
      <circle cx="30" cy="13" r="4" fill="#C67F85" opacity="0.9" />
      <circle cx="30" cy="13" r="2" fill="#FAF8F5" opacity="0.85" />
    </svg>
  );
}
