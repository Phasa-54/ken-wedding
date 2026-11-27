const round = (n: number) => Math.round(n * 100) / 100;

// Pearl chain / strand SVG divider
export function PearlChain({
  width = 280,
  pearlCount = 18,
  pearlColor = "#F3EFEA",
  stringColor = "#C9A49A",
  className = "",
}: {
  width?: number;
  pearlCount?: number;
  pearlColor?: string;
  stringColor?: string;
  className?: string;
}) {
  const spacing = width / (pearlCount + 1);

  return (
    <svg
      width={width}
      height={24}
      viewBox={`0 0 ${width} 24`}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* String */}
      <line
        x1="0"
        y1="12"
        x2={width}
        y2="12"
        stroke={stringColor}
        strokeWidth="0.8"
        opacity="0.5"
      />
      {/* Pearls */}
      {Array.from({ length: pearlCount }).map((_, i) => {
        const cx = round(spacing * (i + 1));
        const r = i % 3 === 1 ? 5 : 4;
        return (
          <g key={i}>
            <circle cx={cx} cy="12" r={r} fill={pearlColor} opacity="0.9" />
            {/* Pearl highlight */}
            <circle
              cx={round(cx - r * 0.3)}
              cy={round(12 - r * 0.3)}
              r={round(r * 0.3)}
              fill="white"
              opacity="0.7"
            />
          </g>
        );
      })}
    </svg>
  );
}

// Vertical pearl strand for decorative sidebar use
export function PearlStrand({
  height = 200,
  pearlCount = 12,
  className = "",
}: {
  height?: number;
  pearlCount?: number;
  className?: string;
}) {
  const spacing = height / (pearlCount + 1);
  return (
    <svg
      width={16}
      height={height}
      viewBox={`0 0 16 ${height}`}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <line
        x1="8"
        y1="0"
        x2="8"
        y2={height}
        stroke="#C9A49A"
        strokeWidth="0.8"
        opacity="0.4"
      />
      {Array.from({ length: pearlCount }).map((_, i) => {
        const cy = spacing * (i + 1);
        return (
          <g key={i}>
            <circle cx="8" cy={cy} r="4" fill="#F3EFEA" opacity="0.9" />
            <circle cx="6.5" cy={cy - 1.5} r="1.2" fill="white" opacity="0.7" />
          </g>
        );
      })}
    </svg>
  );
}
