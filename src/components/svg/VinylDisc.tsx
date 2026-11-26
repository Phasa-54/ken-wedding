// Spinning vinyl record disc SVG
export function VinylDisc({
  size = 56,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 56 56"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Outer disc */}
      <circle cx="28" cy="28" r="27" fill="#1a1a1a" />
      {/* Grooves */}
      {[20, 17, 14, 11].map((r, i) => (
        <circle
          key={i}
          cx="28"
          cy="28"
          r={r}
          fill="none"
          stroke="#2a2a2a"
          strokeWidth="1"
        />
      ))}
      {/* Label */}
      <circle cx="28" cy="28" r="9" fill="#5E1924" />
      {/* Label detail */}
      <circle cx="28" cy="28" r="8" fill="none" stroke="#D4AF37" strokeWidth="0.5" opacity="0.5" />
      <text
        x="28"
        y="30"
        textAnchor="middle"
        fill="#D4AF37"
        fontSize="4"
        fontFamily="Georgia, serif"
        opacity="0.8"
      >
        K&L
      </text>
      {/* Centre hole */}
      <circle cx="28" cy="28" r="2" fill="#111" />
      {/* Light reflection */}
      <ellipse
        cx="22"
        cy="18"
        rx="4"
        ry="2"
        fill="white"
        opacity="0.08"
        transform="rotate(-20 22 18)"
      />
    </svg>
  );
}
