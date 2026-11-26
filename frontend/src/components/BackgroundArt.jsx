export function BackgroundArt({ variant = 'default' }) {
  return (
    <div className={`bg-art bg-art--${variant}`} aria-hidden="true">
      <svg
        className="bg-art__camcorder"
        viewBox="0 0 360 280"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g transform="rotate(-11 180 140)">
          <circle cx="118" cy="72" r="34" fill="#DCE8F7" stroke="#231F20" strokeWidth="4" />
          <circle cx="118" cy="72" r="14" fill="#688FD0" stroke="#231F20" strokeWidth="3.5" />
          <circle cx="195" cy="72" r="34" fill="#DCE8F7" stroke="#231F20" strokeWidth="4" />
          <circle cx="195" cy="72" r="14" fill="#688FD0" stroke="#231F20" strokeWidth="3.5" />
          <rect x="78" y="102" width="166" height="106" rx="18" fill="#688FD0" stroke="#231F20" strokeWidth="4" />
          <rect x="94" y="118" width="102" height="58" rx="10" fill="#DCE8F7" stroke="#231F20" strokeWidth="3" />
          <circle cx="114" cy="142" r="7" fill="#E40038" stroke="#231F20" strokeWidth="2.5" />
          <text x="128" y="148" fill="#322E33" fontFamily="Montserrat, sans-serif" fontWeight="800" fontSize="18">
            REC
          </text>
          <path d="M244 126L304 104V194L244 172V126Z" fill="#FFD96A" stroke="#231F20" strokeWidth="4" strokeLinejoin="round" />
          <line x1="274" y1="115" x2="274" y2="183" stroke="#231F20" strokeWidth="3" />
          <path d="M318 118L342 106M322 148L348 148M318 178L340 192" stroke="#231F20" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="62" cy="184" r="9" fill="#FF8AB4" stroke="#231F20" strokeWidth="3" />
          <circle cx="250" cy="68" r="11" fill="#6DB312" stroke="#231F20" strokeWidth="3" />
        </g>
      </svg>

      <svg
        className="bg-art__phone"
        viewBox="0 0 280 280"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g transform="rotate(14 140 140)">
          <rect x="65" y="42" width="136" height="202" rx="22" fill="#DCE8F7" stroke="#231F20" strokeWidth="4" />
          <rect x="81" y="66" width="104" height="148" rx="10" fill="#FEFEFF" stroke="#231F20" strokeWidth="3" />
          <circle cx="133" cy="138" r="24" fill="#FFD96A" stroke="#231F20" strokeWidth="3.5" />
          <path d="M126 126L146 138L126 150V126Z" fill="#231F20" />
          <circle cx="222" cy="96" r="14" fill="#FF8AB4" stroke="#231F20" strokeWidth="3" />
          <rect x="34" y="160" width="44" height="22" rx="11" fill="#6DB312" stroke="#231F20" strokeWidth="3" />
        </g>
      </svg>

      <svg
        className="bg-art__bottom-left"
        viewBox="0 0 420 260"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g transform="rotate(-8 210 130)">
          <rect x="20" y="70" width="320" height="130" rx="18" fill="#DCE8F7" stroke="#231F20" strokeWidth="4" />
          {[42, 86, 130, 174, 218, 262, 306].map((x) => (
            <g key={x}>
              <rect x={x} y="82" width="22" height="14" rx="4" fill="#FFFFFF" stroke="#231F20" strokeWidth="2.5" />
              <rect x={x} y="174" width="22" height="14" rx="4" fill="#FFFFFF" stroke="#231F20" strokeWidth="2.5" />
            </g>
          ))}
          <rect x="44" y="106" width="84" height="58" rx="8" fill="#FFD96A" stroke="#231F20" strokeWidth="3" />
          <rect x="142" y="106" width="84" height="58" rx="8" fill="#688FD0" stroke="#231F20" strokeWidth="3" />
          <rect x="240" y="106" width="84" height="58" rx="8" fill="#FF8AB4" stroke="#231F20" strokeWidth="3" />
          <circle cx="364" cy="92" r="24" fill="#6DB312" stroke="#231F20" strokeWidth="3.5" />
          <path d="M354 92L361 99L376 84" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>

      <svg
        className="bg-art__bottom-right"
        viewBox="0 0 340 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g transform="rotate(10 170 120)">
          <rect x="52" y="64" width="220" height="130" rx="20" fill="#FEFEFF" stroke="#231F20" strokeWidth="4" />
          <rect x="52" y="42" width="220" height="32" rx="8" fill="#322E33" stroke="#231F20" strokeWidth="4" />
          <path d="M88 42L108 74M138 42L158 74M188 42L208 74M238 42L258 74" stroke="#FFFFFF" strokeWidth="5" />
          <circle cx="162" cy="134" r="26" fill="#688FD0" stroke="#231F20" strokeWidth="3.5" />
          <path d="M154 122L176 134L154 146V122Z" fill="#FFFFFF" />
          <circle cx="30" cy="112" r="14" fill="#FFD96A" stroke="#231F20" strokeWidth="3" />
        </g>
      </svg>
    </div>
  );
}
