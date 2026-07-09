function SideCards() {
  // Left half — concave curve arrives at notch bottom (148,72) with horizontal tangent
  const leftPath =
    "M 40,480 C 18,480 6,466 6,442 L 6,50 C 6,26 18,14 40,14 L 115,14 C 145,14 168,72 148,72 L 148,436 C 148,462 130,480 106,480 Z";

  // Right half — mirror; concave arrives at (152,72) horizontally from left
  const rightPath =
    "M 260,480 C 282,480 294,466 294,442 L 294,50 C 294,26 282,14 260,14 L 185,14 C 155,14 132,72 152,72 L 152,436 C 152,462 170,480 194,480 Z";

  return (
    <svg
      className="hero__side-svg"
      viewBox="0 0 300 490"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Back card — offset, dim orange */}
      <g transform="translate(7, 11)">
        <path d={leftPath}  fill="#141414" stroke="rgba(245,138,31,0.28)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d={rightPath} fill="#141414" stroke="rgba(245,138,31,0.28)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* Front card — orange outline */}
      <path d={leftPath}  fill="#1b1b1b" stroke="#f58a1f" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d={rightPath} fill="#1b1b1b" stroke="#f58a1f" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default SideCards;
