/**
 * Stylised map of the Lavaux shore.
 *
 * The Figma export used a stock city map that had nothing to do with the
 * property, so this is drawn from scratch: the lake, the terraced vineyards,
 * the lakeside road and a single gold pin at Cully.
 */
export function LakeMap({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 800 720"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Map of the Lavaux shore on Lake Geneva, with HAVEN marked at Cully"
      className={className}
    >
      <defs>
        <linearGradient id="map-land" x1="0" y1="0" x2="0.7" y2="1">
          <stop offset="0%" stopColor="#0d1e2e" />
          <stop offset="100%" stopColor="#0a1724" />
        </linearGradient>
        <linearGradient id="map-water" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stopColor="#173d4f" />
          <stop offset="55%" stopColor="#102b3b" />
          <stop offset="100%" stopColor="#0a1c29" />
        </linearGradient>
        <linearGradient id="map-pin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e7cf8b" />
          <stop offset="100%" stopColor="#c39a3b" />
        </linearGradient>
        <radialGradient id="map-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#d4b252" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#d4b252" stopOpacity="0" />
        </radialGradient>
        <pattern id="map-grid" width="38" height="38" patternUnits="userSpaceOnUse">
          <path d="M38 0H0V38" fill="none" stroke="#f4f0e6" strokeOpacity="0.035" />
        </pattern>
      </defs>

      <rect width="800" height="720" fill="url(#map-land)" />
      <rect width="800" height="720" fill="url(#map-grid)" />

      {/* Hillside contours */}
      <g fill="none" stroke="#f4f0e6" strokeOpacity="0.05" strokeWidth="1">
        <path d="M-40 110c140 46 260 20 380-8s260-28 420 26" />
        <path d="M-40 168c150 42 270 16 390-14s270-22 440 30" />
        <path d="M-40 226c160 40 280 12 400-18s280-16 460 34" />
        <path d="M-40 288c170 36 290 8 410-20s290-10 480 38" />
        <path d="M-40 352c180 30 300 2 420-24s300-4 490 40" />
        <path d="M-40 414c190 26 310-4 430-28s300 2 490 42" />
      </g>

      {/* Vineyard rows */}
      <g stroke="#f4f0e6" strokeOpacity="0.075" strokeWidth="1">
        {Array.from({ length: 22 }, (_, i) => (
          <line
            key={i}
            x1={70 + i * 13}
            y1={300 + (i % 4) * 9}
            x2={70 + i * 13 + 26}
            y2={300 + (i % 4) * 9 + 12}
          />
        ))}
        {Array.from({ length: 18 }, (_, i) => (
          <line
            key={`b-${i}`}
            x1={470 + i * 12}
            y1={330 + (i % 3) * 8}
            x2={470 + i * 12 + 24}
            y2={330 + (i % 3) * 8 + 10}
          />
        ))}
      </g>

      {/* Roads */}
      <g fill="none" strokeLinecap="round">
        <path
          d="M-20 60C120 130 210 190 300 260s180 130 300 150 190 10 230-6"
          stroke="#f4f0e6"
          strokeOpacity="0.1"
          strokeWidth="5"
        />
        <path
          d="M-20 60C120 130 210 190 300 260s180 130 300 150 190 10 230-6"
          stroke="#d4b252"
          strokeOpacity="0.16"
          strokeWidth="1.5"
        />
        <path d="M120 720c26-120 60-170 120-210" stroke="#f4f0e6" strokeOpacity="0.09" strokeWidth="4" />
        <path d="M610 720c-10-90 2-140 44-196" stroke="#f4f0e6" strokeOpacity="0.09" strokeWidth="4" />
        <path d="M330 470c-22-70-18-140 14-210" stroke="#f4f0e6" strokeOpacity="0.07" strokeWidth="3" />
      </g>

      {/* The lake */}
      <path
        d="M0 540C110 506 210 526 300 508c100-20 178-38 268-58 96-21 174-6 232-20v290H0Z"
        fill="url(#map-water)"
      />
      <path
        d="M0 540C110 506 210 526 300 508c100-20 178-38 268-58 96-21 174-6 232-20"
        fill="none"
        stroke="#d4b252"
        strokeOpacity="0.45"
        strokeWidth="1.4"
      />
      {/* Lakeside road */}
      <path
        d="M0 566C108 532 208 552 298 534c100-20 178-38 268-58 96-21 173-6 234-20"
        fill="none"
        stroke="#d4b252"
        strokeOpacity="0.22"
        strokeWidth="1"
        strokeDasharray="5 7"
      />
      {/* Ripples */}
      <g fill="none" stroke="#9fc6d6" strokeOpacity="0.09" strokeWidth="1">
        <path d="M40 600c60-10 110 8 168 0s96-18 150-10" />
        <path d="M300 648c70-12 126 8 190 0s110-16 170-6" />
        <path d="M120 686c54-8 96 6 146 0" />
      </g>

      {/* Places */}
      <g fontFamily="var(--font-sans)" fill="#f4f0e6">
        <text x="64" y="512" fillOpacity="0.5" className="map-label">
          LAUSANNE
        </text>
        <text x="548" y="600" fillOpacity="0.5" className="map-label">
          MONTREUX
        </text>
        <text x="438" y="552" fillOpacity="0.4" className="map-label">
          VEVEY
        </text>
        <text x="150" y="408" fillOpacity="0.26" className="map-label">
          GRANDVAUX
        </text>
        <text x="470" y="536" fillOpacity="0.26" className="map-label">
          ST-SAPHORIN
        </text>
        <text x="352" y="470" fillOpacity="0.85" className="map-label">
          CULLY
        </text>
        <circle cx="332" cy="466" r="2.5" fill="#d4b252" fillOpacity="0.7" />
        <circle cx="106" cy="508" r="2" fill="#f4f0e6" fillOpacity="0.25" />
        <circle cx="590" cy="596" r="2" fill="#f4f0e6" fillOpacity="0.25" />
      </g>

      {/* Region labels */}
      <g fontFamily="var(--font-serif)" fill="#f4f0e6">
        <text x="130" y="330" fillOpacity="0.16" className="map-region" letterSpacing="10">
          LAVAUX
        </text>
        <text x="300" y="668" fillOpacity="0.34" fontStyle="italic" className="map-region" letterSpacing="8">
          Lac Léman
        </text>
      </g>

      {/* Compass */}
      <g transform="translate(678 96)" fill="none" stroke="#f4f0e6" strokeOpacity="0.3">
        <circle r="17" strokeWidth="1" />
        <path d="M0-11 4 4 0 1-4 4Z" fill="#d4b252" stroke="none" opacity="0.8" />
        <text
          x="0"
          y="-24"
          textAnchor="middle"
          fontFamily="var(--font-sans)"
          className="map-micro"
          fill="#f4f0e6"
          fillOpacity="0.4"
          stroke="none"
        >
          N
        </text>
      </g>

      {/* Pin */}
      <g transform="translate(336 456)">
        <circle r="46" fill="url(#map-glow)" />
        <circle r="18" fill="none" stroke="#d4b252" strokeOpacity="0.5" className="map-pulse" />
        <circle r="30" fill="none" stroke="#d4b252" strokeOpacity="0.2" className="map-pulse map-pulse-late" />
        <g transform="translate(0 22)">
          <path
            d="M0 0c-9.5 0-17-7.4-17-16.7C-17-27 0-44 0-44s17 17 17 27.3C17-7.4 9.5 0 0 0Z"
            fill="url(#map-pin)"
            stroke="#081522"
            strokeWidth="1.2"
          />
          <circle cy="-18" r="5" fill="#0d1b2a" />
        </g>
        <text
          y="52"
          textAnchor="middle"
          fontFamily="var(--font-sans)"
          className="map-micro"
          letterSpacing="3.4"
          fill="#d4b252"
          fillOpacity="0.85"
        >
          HAVEN
        </text>
      </g>

      {/* Coordinates */}
      <text
        x="120"
        y="700"
        fontFamily="var(--font-sans)"
        className="map-micro"
        letterSpacing="2.6"
        fill="#f4f0e6"
        fillOpacity="0.32"
      >
        46°29′N 6°40′E — LAVAUX, VAUD
      </text>
    </svg>
  )
}
