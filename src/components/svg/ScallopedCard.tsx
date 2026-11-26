// ScallopedCard SVG border overlay
export function ScallopedBorder({
  width = 320,
  height = 420,
  color = "#FAF7F2",
}: {
  width?: number;
  height?: number;
  color?: string;
}) {
  const r = 10; // scallop radius
  const topScallops = Math.floor(width / (r * 2));
  const sideScallops = Math.floor(height / (r * 2));

  // Build scalloped path
  const buildTop = () => {
    let d = `M ${r} 0`;
    for (let i = 0; i < topScallops; i++) {
      const cx = r + i * r * 2 + r;
      d += ` A ${r} ${r} 0 0 0 ${cx + r} 0`;
    }
    return d;
  };

  const buildRight = () => {
    let d = `L ${width} ${r}`;
    for (let i = 0; i < sideScallops; i++) {
      const cy = r + i * r * 2 + r;
      d += ` A ${r} ${r} 0 0 0 ${width} ${cy + r}`;
    }
    return d;
  };

  const buildBottom = () => {
    let d = `L ${width - r} ${height}`;
    for (let i = topScallops - 1; i >= 0; i--) {
      const cx = r + i * r * 2;
      d += ` A ${r} ${r} 0 0 0 ${cx - r} ${height}`;
    }
    return d;
  };

  const buildLeft = () => {
    let d = `L 0 ${height - r}`;
    for (let i = sideScallops - 1; i >= 0; i--) {
      const cy = r + i * r * 2;
      d += ` A ${r} ${r} 0 0 0 0 ${cy - r}`;
    }
    return d + " Z";
  };

  const path =
    buildTop() + buildRight() + buildBottom() + buildLeft();

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className="absolute inset-0 pointer-events-none"
      style={{ filter: "drop-shadow(0 2px 8px rgba(0,0,0,0.18))" }}
    >
      <path d={path} fill={color} />
    </svg>
  );
}

// Simple scalloped border path as a stroke (for card outlines)
export function ScallopedCardOutline({
  className = "",
  color = "#D4AF37",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 320 420"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`absolute inset-0 w-full h-full pointer-events-none ${className}`}
      preserveAspectRatio="none"
    >
      {/* Top scallops */}
      {Array.from({ length: 16 }).map((_, i) => (
        <path
          key={`t${i}`}
          d={`M ${i * 20} 10 Q ${i * 20 + 10} 0 ${i * 20 + 20} 10`}
          stroke={color}
          strokeWidth="1.5"
          fill="none"
          opacity="0.5"
        />
      ))}
      {/* Bottom scallops */}
      {Array.from({ length: 16 }).map((_, i) => (
        <path
          key={`b${i}`}
          d={`M ${i * 20} 410 Q ${i * 20 + 10} 420 ${i * 20 + 20} 410`}
          stroke={color}
          strokeWidth="1.5"
          fill="none"
          opacity="0.5"
        />
      ))}
      {/* Left scallops */}
      {Array.from({ length: 21 }).map((_, i) => (
        <path
          key={`l${i}`}
          d={`M 10 ${i * 20} Q 0 ${i * 20 + 10} 10 ${i * 20 + 20}`}
          stroke={color}
          strokeWidth="1.5"
          fill="none"
          opacity="0.5"
        />
      ))}
      {/* Right scallops */}
      {Array.from({ length: 21 }).map((_, i) => (
        <path
          key={`r${i}`}
          d={`M 310 ${i * 20} Q 320 ${i * 20 + 10} 310 ${i * 20 + 20}`}
          stroke={color}
          strokeWidth="1.5"
          fill="none"
          opacity="0.5"
        />
      ))}
      {/* Corner dots */}
      <circle cx="10" cy="10" r="3" fill={color} opacity="0.6" />
      <circle cx="310" cy="10" r="3" fill={color} opacity="0.6" />
      <circle cx="10" cy="410" r="3" fill={color} opacity="0.6" />
      <circle cx="310" cy="410" r="3" fill={color} opacity="0.6" />
    </svg>
  );
}
