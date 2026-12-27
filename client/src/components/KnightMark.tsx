/** A chess knight sitting in a swim ring. Used as the board piece and the site mark. */
export default function KnightMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <circle cx="50" cy="50" r="38" fill="none" stroke="#fff" strokeWidth="19" />
      <circle
        cx="50"
        cy="50"
        r="38"
        fill="none"
        stroke="#e93325"
        strokeWidth="19"
        strokeDasharray="29.85 29.85"
        transform="rotate(-22 50 50)"
      />
      <circle cx="50" cy="50" r="47.5" fill="none" stroke="#082e40" strokeWidth="3" />
      <g transform="translate(25.5 14) scale(0.128)">
        <path
          d="M19 272.47l40.63 18.06a32 32 0 0 0 24.88.47l12.78-5.12a32 32 0 0 0 18.76-20.5l9.22-30.65a24 24 0 0 1 12.55-15.65L159.94 208v50.33a48 48 0 0 1-26.53 42.94l-57.22 28.65A80 80 0 0 0 32 401.48V416h319.86V224c0-106-85.92-192-191.92-192H12A12 12 0 0 0 0 44a16.9 16.9 0 0 0 1.79 7.58L16 80l-9 9a24 24 0 0 0-7 17v137.21a32 32 0 0 0 19 29.26zM368 448H16a16 16 0 0 0-16 16v32a16 16 0 0 0 16 16h352a16 16 0 0 0 16-16v-32a16 16 0 0 0-16-16z"
          fill="#fff"
          stroke="#082e40"
          strokeWidth="44"
          strokeLinejoin="round"
          paintOrder="stroke"
        />
        <circle cx="56" cy="148" r="24" fill="#082e40" />
      </g>
    </svg>
  );
}
