interface SchoolCrestProps {
  className?: string;
}

export function SchoolCrest({className = 'w-14 h-14'}: SchoolCrestProps) {
  return (
    <svg
      viewBox="0 0 120 132"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Double AA City Nursery and Primary School Crest — With God We Can"
    >
      {/* Outer shield border */}
      <path
        d="M60 6L104 20V64C104 92 84 109 60 118C36 109 16 92 16 64V20L60 6Z"
        fill="#FFFFFF"
        stroke="#14532D"
        strokeWidth="3.5"
      />
      <path
        d="M60 12L98 24V63C98 87 80 102 60 110C40 102 22 87 22 63V24L60 12Z"
        fill="#F8FAF8"
        stroke="#14532D"
        strokeWidth="1.5"
      />

      {/* Top crest header */}
      <text
        x="60"
        y="29"
        textAnchor="middle"
        fill="#14532D"
        fontSize="8.5"
        fontWeight="700"
        fontFamily="Plus Jakarta Sans, sans-serif"
        letterSpacing="0.5"
      >
        DOUBLE AA CITY
      </text>

      {/* Inner tripartite shield */}
      <path
        d="M34 36H86V64C86 79 74 90 60 96C46 90 34 79 34 64V36Z"
        fill="#FFFFFF"
        stroke="#14532D"
        strokeWidth="2"
      />
      {/* Vertical divider top half */}
      <line x1="60" y1="36" x2="60" y2="66" stroke="#14532D" strokeWidth="1.8" />
      {/* Chevron divider bottom */}
      <path d="M34 69L60 64L86 69" stroke="#14532D" strokeWidth="1.8" fill="none" />

      {/* Left quadrant: Tree of Growth */}
      <line x1="47" y1="62" x2="47" y2="50" stroke="#78350F" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="47" cy="46" r="6" fill="#15803D" />
      <circle cx="43" cy="49" r="4" fill="#166534" />
      <circle cx="51" cy="49" r="4" fill="#166534" />

      {/* Right quadrant: Pen / Torch of Knowledge */}
      <line x1="68" y1="59" x2="77" y2="44" stroke="#1E3A8A" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M76 42L80 41L78 46Z" fill="#CA8A04" />

      {/* Bottom quadrant: Open Book */}
      <path
        d="M44 76C48 74 55 75 60 78C65 75 72 74 76 76V87C72 85 65 86 60 89C55 86 48 85 44 87V76Z"
        fill="#FEF9C3"
        stroke="#14532D"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <line x1="60" y1="78" x2="60" y2="89" stroke="#14532D" strokeWidth="1.4" />

      {/* Motto ribbon */}
      <path
        d="M12 106L26 102V114L12 117V106Z"
        fill="#14532D"
      />
      <path
        d="M108 106L94 102V114L108 117V106Z"
        fill="#14532D"
      />
      <path
        d="M22 104C40 112 80 112 98 104V119C80 127 40 127 22 119V104Z"
        fill="#FFFFFF"
        stroke="#14532D"
        strokeWidth="2"
      />
      <text
        x="60"
        y="117"
        textAnchor="middle"
        fill="#14532D"
        fontSize="6.8"
        fontWeight="700"
        fontFamily="Plus Jakarta Sans, sans-serif"
        letterSpacing="0.4"
      >
        WITH GOD WE CAN
      </text>
    </svg>
  );
}
