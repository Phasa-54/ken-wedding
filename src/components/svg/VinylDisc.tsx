// Spinning vinyl record disc SVG
export function VinylDisc({
  size = 56,
  monogram = "K & F",
  className = "",
}: {
  size?: number;
  monogram?: string;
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
      <circle cx="28" cy="28" r="27" fill="#896c4a" />
      <circle cx="28" cy="28" r="25" fill="#3D3629" />
      {/* Grooves */}
      {[21, 18, 15, 12].map((r, i) => (
        <circle
          key={i}
          cx="28"
          cy="28"
          r={r}
          fill="none"
          stroke="#896c4a"
          strokeWidth="0.7"
          opacity="0.55"
        />
      ))}
      {/* Label */}
      <circle cx="28" cy="28" r="9.5" fill="#C67F85" />
      {/* Label detail */}
      <circle cx="28" cy="28" r="8" fill="none" stroke="#FAF8F5" strokeWidth="0.5" opacity="0.6" />
      <text
        x="28"
        y="30"
        textAnchor="middle"
        fill="#FAF8F5"
        fontSize="4"
        fontFamily="Georgia, serif"
        opacity="0.95"
      >
        {monogram}
      </text>
      {/* Centre hole */}
      <circle cx="28" cy="28" r="2" fill="#FAF8F5" />
      {/* Light reflection */}
      <ellipse
        cx="22"
        cy="18"
        rx="4"
        ry="2"
        fill="#FAF8F5"
        opacity="0.12"
        transform="rotate(-20 22 18)"
      />
    </svg>
  );
}
