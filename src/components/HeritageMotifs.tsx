/**
 * Authentic Indian silk-saree / temple-border zari motifs.
 * Strictly styled with the restrained 4-color heritage palette (#DEA144 Antique Gold, #4D112A Royal Burgundy, #FAF5EE Cream).
 */

/**
 * Stylized Kanjeevaram royal elephant silhouette facing right (flip with `flip` prop).
 */
export function RoyalElephantMotif({
  className = 'h-14 w-auto',
  flip = false,
  color = 'currentColor',
}: {
  className?: string;
  flip?: boolean;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 120 88"
      fill="none"
      className={className}
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
      aria-hidden="true"
    >
      {/* Subtle lotus pedestal base line */}
      <line
        x1="8"
        y1="82"
        x2="112"
        y2="82"
        stroke={color}
        strokeWidth="1.2"
        strokeOpacity="0.5"
        strokeDasharray="3 3"
      />

      {/* Tail with tassel */}
      <path
        d="M 20 38 C 12 41, 10 51, 14 60"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="14" cy="61" r="2.2" fill={color} />

      {/* Main elephant body, back, raised trunk, head & legs */}
      <path
        d="
          M 22 44
          C 22 25, 39 17, 57 18
          C 68 18, 76 22, 82 26
          C 88 22, 96 22, 100 28
          C 103 33, 101 41, 104 45
          C 108 49, 114 45, 113 38
          C 113 34, 109 33, 108 36
          C 107 39, 109 41, 109 42
          C 109 45, 106 47, 103 44
          C 98 40, 96 36, 93 40
          C 91 43, 92 49, 91 56
          L 91 74
          C 91 77, 89 79, 86 79
          L 81 79
          C 78 79, 77 77, 77 74
          L 77 60
          C 73 61, 69 61, 65 60
          L 65 74
          C 65 77, 63 79, 60 79
          L 55 79
          C 52 79, 51 77, 51 74
          L 51 60
          L 46 60
          L 46 74
          C 46 77, 44 79, 41 79
          L 36 79
          C 33 79, 32 77, 32 74
          L 32 60
          L 28 60
          L 28 74
          C 28 77, 26 79, 23 79
          L 20 79
          C 18 79, 17 77, 17 74
          L 17 55
          C 17 50, 19 47, 22 44 Z
        "
        fill={color}
        fillOpacity="0.14"
        stroke={color}
        strokeWidth="1.9"
        strokeLinejoin="round"
      />

      {/* Curved tusk */}
      <path
        d="M 96 42 C 102 45, 107 43, 110 38"
        stroke={color}
        strokeWidth="2.1"
        strokeLinecap="round"
      />

      {/* Ornamental ear flap */}
      <path
        d="M 80 28 C 72 28, 69 36, 72 44 C 75 49, 81 49, 84 44"
        stroke={color}
        strokeWidth="1.6"
        strokeLinecap="round"
      />

      {/* Eye */}
      <circle cx="91" cy="31" r="1.5" fill={color} />

      {/* Royal caparison / saddlecloth (jhool) */}
      <path
        d="M 33 25 C 43 21, 59 21, 68 25 L 68 47 C 59 52, 43 52, 33 47 Z"
        fill={color}
        fillOpacity="0.18"
        stroke={color}
        strokeWidth="1.5"
      />
      {/* Diamond filigree inside saddlecloth */}
      <path d="M 50.5 27 L 59 36.5 L 50.5 46 L 42 36.5 Z" stroke={color} strokeWidth="1.2" />
      <circle cx="50.5" cy="36.5" r="2.1" fill={color} />
      {/* Scalloped hem dots */}
      <circle cx="38" cy="46.5" r="1.2" fill={color} />
      <circle cx="63" cy="46.5" r="1.2" fill={color} />

      {/* Forehead lotus tilak / crown dot */}
      <circle cx="88" cy="24" r="1.4" fill={color} />
      <circle cx="84" cy="22" r="1" fill={color} />

      {/* Tiny ankle bands */}
      <line x1="33" y1="73" x2="45" y2="73" stroke={color} strokeWidth="1.3" />
      <line x1="52" y1="73" x2="64" y2="73" stroke={color} strokeWidth="1.3" />
      <line x1="78" y1="73" x2="90" y2="73" stroke={color} strokeWidth="1.3" />
    </svg>
  );
}

/**
 * Royal Burgundy saluting Indian temple elephant (Gaja Vandana) with trunk raised high.
 * Designed to span full navbar height at both left and right edges, facing inward.
 */
export function SalutingElephantMotif({
  className = 'h-full w-auto',
  flip = false,
}: {
  className?: string;
  flip?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 88 72"
      fill="none"
      className={className}
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
      aria-hidden="true"
    >
      {/* Tail with golden tassel */}
      <path
        d="M 13 38 C 7 41, 6 49, 9 56"
        stroke="#4D112A"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="9" cy="57.5" r="2" fill="#DEA144" />

      {/* Main elephant silhouette in Royal Burgundy with high saluting trunk */}
      <path
        d="
          M 14 43
          C 14 27, 27 20, 42 21
          C 51 21, 58 24, 63 27
          C 67 22, 74 19, 77 12
          C 79 8, 76 4, 72 5
          C 68 6, 68 11, 71 12
          C 73 12, 74 10, 74 9
          C 75 11, 73 15, 70 18
          C 67 21, 68 26, 72 29
          C 75 32, 74 37, 70 40
          C 67 42, 66 47, 67 53
          L 68 66
          C 68 68, 66 70, 63 70
          L 58 70
          C 56 70, 55 68, 55 66
          L 55 54
          C 51 55, 47 55, 44 54
          L 44 66
          C 44 68, 42 70, 40 70
          L 35 70
          C 33 70, 32 68, 32 66
          L 32 54
          L 28 54
          L 28 66
          C 28 68, 26 70, 24 70
          L 19 70
          C 17 70, 16 68, 16 66
          L 16 54
          L 14 54
          L 14 66
          C 14 68, 12 70, 10 70
          L 8 70
          C 7 70, 6 68, 6 66
          L 7 50
          C 7 46, 10 44, 14 43 Z
        "
        fill="#4D112A"
      />

      {/* Forehead royal crown / nettipattam */}
      <path
        d="M 59 24 C 63 21, 67 21, 69 24"
        stroke="#DEA144"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="64" cy="24.5" r="1.3" fill="#DEA144" />

      {/* Trunk celebratory gold bands */}
      <path d="M 71 19 L 75 21" stroke="#DEA144" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M 73 14 L 77 16" stroke="#DEA144" strokeWidth="1.3" strokeLinecap="round" />

      {/* Graceful upward ivory/gold tusk */}
      <path
        d="M 65 36 C 72 37, 78 33, 81 27"
        stroke="#DEA144"
        strokeWidth="2.1"
        strokeLinecap="round"
      />

      {/* Eye & ear flap highlight */}
      <circle cx="63" cy="29" r="1.4" fill="#FAF5EE" />
      <path
        d="M 55 27 C 49 27, 47 34, 49 40 C 51 44, 56 44, 58 40"
        stroke="#DEA144"
        strokeWidth="1.4"
        strokeLinecap="round"
      />

      {/* Ornate royal saddlecloth (jhool) */}
      <path
        d="M 23 26 C 31 23, 42 23, 48 26 L 48 44 C 42 48, 31 48, 23 44 Z"
        fill="#4D112A"
        stroke="#DEA144"
        strokeWidth="1.3"
      />
      <path
        d="M 35.5 28.5 L 41.5 35.5 L 35.5 42.5 L 29.5 35.5 Z"
        stroke="#DEA144"
        strokeWidth="1.1"
      />
      <circle cx="35.5" cy="35.5" r="1.7" fill="#DEA144" />

      {/* Golden anklets */}
      <line x1="17" y1="65" x2="27" y2="65" stroke="#DEA144" strokeWidth="1.3" />
      <line x1="33" y1="65" x2="43" y2="65" stroke="#DEA144" strokeWidth="1.3" />
      <line x1="56" y1="65" x2="67" y2="65" stroke="#DEA144" strokeWidth="1.3" />
    </svg>
  );
}

/**
 * Graceful symmetrical Indian peacock zari crest with fanned feather plumage.
 */
export function PeacockFlourishMotif({
  className = 'h-12 w-auto',
  color = 'currentColor',
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg viewBox="0 0 180 76" fill="none" className={className} aria-hidden="true">
      {/* Left & right delicate vine arcs */}
      <path
        d="M 8 56 C 28 56, 36 42, 48 44"
        stroke={color}
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeOpacity="0.65"
      />
      <path
        d="M 172 56 C 152 56, 144 42, 132 44"
        stroke={color}
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeOpacity="0.65"
      />

      {/* Fanned plumage outer arch (7 sculpted feathers) */}
      <path
        d="M 52 52 C 42 28, 62 10, 90 10 C 118 10, 138 28, 128 52"
        stroke={color}
        strokeWidth="1.5"
        strokeOpacity="0.55"
        strokeDasharray="3 3"
      />

      {/* Individual feather eye-spots */}
      {[
        { x: 56, y: 40, a: -58 },
        { x: 64, y: 27, a: -38 },
        { x: 76, y: 18, a: -18 },
        { x: 90, y: 14, a: 0 },
        { x: 104, y: 18, a: 18 },
        { x: 116, y: 27, a: 38 },
        { x: 124, y: 40, a: 58 },
      ].map((f) => (
        <g key={`${f.x}-${f.y}`} transform={`translate(${f.x} ${f.y}) rotate(${f.a})`}>
          <line x1="0" y1="7" x2="0" y2="29" stroke={color} strokeWidth="1" strokeOpacity="0.5" />
          <ellipse
            cx="0"
            cy="0"
            rx="4.6"
            ry="6.6"
            fill={color}
            fillOpacity="0.16"
            stroke={color}
            strokeWidth="1.25"
          />
          <circle cx="0" cy="0.5" r="1.9" fill={color} />
        </g>
      ))}

      {/* Stylized lotus/peacock body & arched neck facing right */}
      <path
        d="
          M 72 62
          C 72 52, 79 44, 88 44
          C 93 44, 96 40, 95 34
          C 94 29, 98 25, 102 27
          C 104 28, 105 30, 108 30
          C 105 32, 103 33, 102 35
          C 100 41, 103 48, 104 54
          C 104 61, 98 66, 88 66
          C 79 66, 72 65, 72 62 Z
        "
        fill={color}
        fillOpacity="0.22"
        stroke={color}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Wing detail */}
      <path
        d="M 80 57 C 84 51, 92 51, 97 56"
        stroke={color}
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {/* Peacock head crest (kalgi) */}
      <line x1="99" y1="26" x2="96" y2="20" stroke={color} strokeWidth="1.1" />
      <circle cx="95.5" cy="19.5" r="1.3" fill={color} />
      <line x1="101" y1="26" x2="100" y2="19.5" stroke={color} strokeWidth="1.1" />
      <circle cx="100" cy="19" r="1.3" fill={color} />
      {/* Base flourish */}
      <line x1="46" y1="70" x2="134" y2="70" stroke={color} strokeWidth="1.2" strokeOpacity="0.6" />
      <path d="M 90 66 L 94 70 L 90 74 L 86 70 Z" fill={color} />
    </svg>
  );
}

/**
 * Symmetrical lotus medallion flanked by fine Antique Gold zari hairlines.
 */
export function LotusMedallionDivider({
  className = '',
  color = 'currentColor',
}: {
  className?: string;
  color?: string;
}) {
  return (
    <div
      className={`mx-auto flex w-full max-w-4xl items-center gap-4 px-5 ${className}`}
      aria-hidden="true"
    >
      <div className="h-px flex-1 bg-current opacity-35" />
      <svg viewBox="0 0 96 34" fill="none" className="h-7 w-20 shrink-0">
        {/* Left & right curling paisley leaves */}
        <path
          d="M 28 22 C 20 22, 16 14, 22 10 C 18 15, 22 18, 28 18"
          stroke={color}
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        <path
          d="M 68 22 C 76 22, 80 14, 74 10 C 78 15, 74 18, 68 18"
          stroke={color}
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        {/* Central lotus petals */}
        <path
          d="M 48 4 C 53 11, 53 19, 48 25 C 43 19, 43 11, 48 4 Z"
          fill={color}
          fillOpacity="0.22"
          stroke={color}
          strokeWidth="1.4"
        />
        <path
          d="M 48 25 C 41 23, 36 17, 36 10 C 42 12, 46 17, 48 25 Z"
          fill={color}
          fillOpacity="0.14"
          stroke={color}
          strokeWidth="1.3"
        />
        <path
          d="M 48 25 C 55 23, 60 17, 60 10 C 54 12, 50 17, 48 25 Z"
          fill={color}
          fillOpacity="0.14"
          stroke={color}
          strokeWidth="1.3"
        />
        <path
          d="M 48 25 C 39 26, 31 23, 27 17 C 34 17, 42 20, 48 25 Z"
          stroke={color}
          strokeWidth="1.15"
        />
        <path
          d="M 48 25 C 57 26, 65 23, 69 17 C 62 17, 54 20, 48 25 Z"
          stroke={color}
          strokeWidth="1.15"
        />
        <circle cx="48" cy="29.5" r="2" fill={color} />
      </svg>
      <div className="h-px flex-1 bg-current opacity-35" />
    </div>
  );
}

/**
 * Mirrored Royal Elephant Procession divider flanking a lotus medallion.
 * Ideal for crowning high-importance sections (Learning Platform, Value Equation, Footer).
 */
export function ElephantProcessionBand({
  tone = 'gold',
  className = '',
}: {
  tone?: 'gold' | 'burgundy';
  className?: string;
}) {
  const colorClass = tone === 'gold' ? 'text-gold' : 'text-burgundy';
  return (
    <div
      className={`mx-auto flex w-full max-w-5xl items-center justify-center gap-4 px-5 sm:gap-6 ${colorClass} ${className}`}
      aria-hidden="true"
    >
      <div className="hidden h-px flex-1 bg-current opacity-30 sm:block" />
      <RoyalElephantMotif className="h-11 w-auto opacity-85 sm:h-13" />
      <div className="flex flex-col items-center">
        <svg viewBox="0 0 40 40" fill="none" className="h-8 w-8">
          <path
            d="M 20 5 L 24 14 L 34 16 L 26 22 L 28 32 L 20 27 L 12 32 L 14 22 L 6 16 L 16 14 Z"
            fill="currentColor"
            fillOpacity="0.2"
            stroke="currentColor"
            strokeWidth="1.3"
          />
          <circle cx="20" cy="20" r="3.2" fill="currentColor" />
        </svg>
      </div>
      <RoyalElephantMotif flip className="h-11 w-auto opacity-85 sm:h-13" />
      <div className="hidden h-px flex-1 bg-current opacity-30 sm:block" />
    </div>
  );
}

/**
 * Delicate Indian paisley / temple-border corner accent for focal heritage cards.
 */
export function PaisleyCorner({
  position = 'top-right',
  className = 'h-16 w-16',
}: {
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  className?: string;
}) {
  const posClass = {
    'top-left': 'top-2 left-2',
    'top-right': 'top-2 right-2 -scale-x-100',
    'bottom-left': 'bottom-2 left-2 -scale-y-100',
    'bottom-right': 'bottom-2 right-2 -scale-x-100 -scale-y-100',
  }[position];

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={`pointer-events-none absolute ${posClass} ${className}`}
      aria-hidden="true"
    >
      {/* Ornate border bracket */}
      <path
        d="M 6 58 L 6 16 Q 6 6 16 6 L 58 6"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeOpacity="0.55"
      />
      {/* Paisley mango (butta) droplet */}
      <path
        d="M 16 16 C 28 14, 34 22, 28 30 C 23 36, 15 32, 16 24 C 16 20, 18 18, 22 19 C 24 20, 24 23, 21 24"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeOpacity="0.6"
        strokeLinecap="round"
      />
      <circle cx="14" cy="14" r="2.2" fill="currentColor" fillOpacity="0.7" />
      <circle cx="38" cy="12" r="1.4" fill="currentColor" fillOpacity="0.5" />
      <circle cx="12" cy="38" r="1.4" fill="currentColor" fillOpacity="0.5" />
    </svg>
  );
}
