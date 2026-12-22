export type JourneyStepId = 'measure' | 'draft' | 'fit' | 'stitch';

/**
 * Refined Antique Gold hairline rule with centered diamond ornament.
 */
export function HeritageRule({ className = '' }: { className?: string }) {
  return (
    <span className={`heritage-rule ${className}`} aria-hidden="true">
      <span className="heritage-rule-diamond" />
    </span>
  );
}

/**
 * Subtle architectural kurti bodice block & sleeve drafting watermark for the Royal Burgundy Hero.
 * Strictly uses Antique Couture Gold (#DEA144) strokes at low opacity.
 */
export function BodiceDraftWatermark() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Left drafting block margin schematic */}
      <svg
        viewBox="0 0 280 560"
        fill="none"
        className="absolute top-6 -left-16 hidden h-[520px] w-[260px] text-gold/[0.16] lg:block xl:-left-8"
      >
        <rect
          x="28"
          y="36"
          width="176"
          height="468"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        <path d="M 28 112 C 62 112, 82 88, 86 58" stroke="currentColor" strokeWidth="1.6" />
        <line x1="86" y1="58" x2="178" y2="74" stroke="currentColor" strokeWidth="1.6" />
        <path d="M 178 74 C 160 118, 152 162, 198 184" stroke="currentColor" strokeWidth="1.8" />
        <line
          x1="20"
          y1="184"
          x2="220"
          y2="184"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="3 5"
        />
        <line
          x1="20"
          y1="292"
          x2="212"
          y2="292"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="3 5"
        />
        <line
          x1="20"
          y1="406"
          x2="228"
          y2="406"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="3 5"
        />
        <path
          d="M 198 184 C 186 226, 178 262, 184 292 C 190 328, 206 368, 208 406 L 214 504"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <line x1="28" y1="504" x2="214" y2="504" stroke="currentColor" strokeWidth="1.6" />
        <path
          d="M 110 210 L 122 292 L 110 368 L 98 292 Z"
          stroke="currentColor"
          strokeWidth="1.3"
        />
        <line
          x1="56"
          y1="158"
          x2="56"
          y2="462"
          stroke="currentColor"
          strokeWidth="1.1"
          strokeDasharray="8 5"
        />
        <path d="M 51 168 L 56 156 L 61 168" stroke="currentColor" strokeWidth="1.1" />
        <path d="M 51 452 L 56 464 L 61 452" stroke="currentColor" strokeWidth="1.1" />
        <line x1="194" y1="184" x2="205" y2="184" stroke="currentColor" strokeWidth="2" />
        <line x1="178" y1="292" x2="190" y2="292" stroke="currentColor" strokeWidth="2" />
        <circle cx="178" cy="74" r="3" fill="currentColor" />
        <circle cx="86" cy="58" r="3" fill="currentColor" />
        <circle cx="198" cy="184" r="3" fill="currentColor" />
        <text
          x="64"
          y="250"
          fill="currentColor"
          fontSize="9"
          letterSpacing="2"
          fontFamily="Poppins, sans-serif"
          transform="rotate(-90 64 250)"
        >
          ON FOLD • GRAINLINE
        </text>
      </svg>

      {/* Right sleeve cap & French curve arc */}
      <svg
        viewBox="0 0 260 440"
        fill="none"
        className="absolute -right-12 bottom-6 hidden h-[390px] w-[240px] text-gold/[0.14] lg:block xl:-right-4"
      >
        <path
          d="M 30 140 C 78 136, 98 56, 146 56 C 194 56, 214 136, 250 140"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <line
          x1="146"
          y1="40"
          x2="146"
          y2="395"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="6 6"
        />
        <path d="M 30 140 L 66 378 L 226 378 L 250 140" stroke="currentColor" strokeWidth="1.5" />
        <line
          x1="18"
          y1="140"
          x2="255"
          y2="140"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="3 5"
        />
        <path
          d="M 48 250 Q 112 195 162 292 T 236 270"
          stroke="currentColor"
          strokeOpacity="0.65"
          strokeWidth="1.3"
          strokeDasharray="4 4"
        />
        <circle cx="146" cy="56" r="3.5" fill="currentColor" />
        <circle cx="30" cy="140" r="3" fill="currentColor" />
        <circle cx="250" cy="140" r="3" fill="currentColor" />
      </svg>
    </div>
  );
}

/**
 * Minimal tailor's measuring-tape tick ruler seam in Antique Gold (#DEA144).
 */
export function MeasuringTapeDivider({ opacity = 'high' }: { opacity?: 'high' | 'subtle' }) {
  const tickCount = 64;
  const majorOp = opacity === 'high' ? 0.72 : 0.45;
  const midOp = opacity === 'high' ? 0.45 : 0.28;
  const minorOp = opacity === 'high' ? 0.25 : 0.16;

  return (
    <div
      className="relative w-full overflow-hidden select-none"
      style={{ height: '14px' }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 1280 14" preserveAspectRatio="none" className="h-full w-full" fill="none">
        {Array.from({ length: tickCount }).map((_, idx) => {
          const x = idx * 20 + 10;
          const isMajor = idx % 4 === 0;
          const isMid = idx % 2 === 0;
          const y1 = isMajor ? 2 : isMid ? 5 : 8;
          return (
            <line
              key={idx}
              x1={x}
              y1={y1}
              x2={x}
              y2={14}
              stroke="#DEA144"
              strokeOpacity={isMajor ? majorOp : isMid ? midOp : minorOp}
              strokeWidth={isMajor ? 1.5 : 1}
            />
          );
        })}
      </svg>
    </div>
  );
}

/**
 * Compact bespoke pattern-drafting schematic rendered per journey step.
 * Uses strictly the 4-color heritage palette (#FAF5EE, #F2E9DC, #4D112A, #DEA144, #FFFFFF).
 */
export function StepDraftingDiagram({ step }: { step: JourneyStepId }) {
  if (step === 'measure') {
    return (
      <svg viewBox="0 0 180 130" fill="none" className="h-full w-full" aria-hidden="true">
        <rect
          x="10"
          y="10"
          width="160"
          height="110"
          rx="14"
          fill="#FAF5EE"
          stroke="#DEA144"
          strokeOpacity="0.65"
          strokeWidth="1.2"
        />
        <path
          d="M 90 22 C 81 22 76 28 76 35 C 62 39 54 44 50 56 C 58 63 60 76 58 92 L 54 108 L 126 108 L 122 92 C 120 76 122 63 130 56 C 126 44 118 39 104 35 C 104 28 99 22 90 22 Z"
          stroke="#4D112A"
          strokeWidth="1.6"
          fill="#FFFFFF"
        />
        <path d="M 55 58 Q 90 66 125 58" stroke="#DEA144" strokeWidth="2.1" strokeDasharray="4 3" />
        <path d="M 59 78 Q 90 85 121 78" stroke="#4D112A" strokeWidth="1.8" strokeDasharray="4 3" />
        <path
          d="M 55 96 Q 90 103 125 96"
          stroke="#DEA144"
          strokeWidth="1.6"
          strokeDasharray="3 3"
        />
        <line x1="34" y1="58" x2="48" y2="58" stroke="#DEA144" strokeWidth="1.5" />
        <circle cx="55" cy="58" r="2.8" fill="#DEA144" />
        <circle cx="125" cy="58" r="2.8" fill="#DEA144" />
        <circle cx="59" cy="78" r="2.8" fill="#4D112A" />
        <circle cx="121" cy="78" r="2.8" fill="#4D112A" />
        <text
          x="19"
          y="61"
          fill="#4D112A"
          fontSize="8"
          fontWeight="700"
          fontFamily="Poppins, sans-serif"
        >
          B
        </text>
        <text
          x="148"
          y="81"
          fill="#4D112A"
          fontSize="8"
          fontWeight="700"
          fontFamily="Poppins, sans-serif"
        >
          W
        </text>
        <line x1="128" y1="78" x2="144" y2="78" stroke="#4D112A" strokeWidth="1.4" />
      </svg>
    );
  }

  if (step === 'draft') {
    return (
      <svg viewBox="0 0 180 130" fill="none" className="h-full w-full" aria-hidden="true">
        <rect
          x="10"
          y="10"
          width="160"
          height="110"
          rx="14"
          fill="#FAF5EE"
          stroke="#DEA144"
          strokeOpacity="0.65"
          strokeWidth="1.2"
        />
        {[34, 58, 82, 106, 130, 154].map((x) => (
          <line
            key={x}
            x1={x}
            y1="18"
            x2={x}
            y2="112"
            stroke="#DEA144"
            strokeOpacity="0.28"
            strokeWidth="0.7"
          />
        ))}
        {[30, 50, 70, 90].map((y) => (
          <line
            key={y}
            x1="18"
            y1={y}
            x2="162"
            y2={y}
            stroke="#DEA144"
            strokeOpacity="0.28"
            strokeWidth="0.7"
          />
        ))}
        <path
          d="M 46 30 L 66 26 L 106 32 C 98 46 98 58 118 64 C 112 78 109 86 112 96 L 118 110 L 46 110 Z"
          fill="#FFFFFF"
          stroke="#4D112A"
          strokeWidth="1.8"
        />
        <path d="M 78 72 L 83 89 L 78 103 L 73 89 Z" stroke="#DEA144" strokeWidth="1.4" />
        <path
          d="M 106 32 C 94 48 102 60 124 62"
          stroke="#DEA144"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <circle cx="66" cy="26" r="2.6" fill="#4D112A" />
        <circle cx="106" cy="32" r="2.6" fill="#4D112A" />
        <circle cx="118" cy="64" r="2.6" fill="#DEA144" />
        <line
          x1="36"
          y1="32"
          x2="36"
          y2="108"
          stroke="#4D112A"
          strokeOpacity="0.55"
          strokeWidth="1"
          strokeDasharray="3 3"
        />
        <text
          x="126"
          y="47"
          fill="#4D112A"
          fontSize="7.5"
          fontWeight="700"
          fontFamily="Poppins, sans-serif"
        >
          ARMHOLE
        </text>
        <text
          x="126"
          y="57"
          fill="#5E504B"
          fontSize="7"
          fontWeight="600"
          fontFamily="Montserrat, sans-serif"
        >
          CURVE
        </text>
      </svg>
    );
  }

  if (step === 'fit') {
    return (
      <svg viewBox="0 0 180 130" fill="none" className="h-full w-full" aria-hidden="true">
        <rect
          x="10"
          y="10"
          width="160"
          height="110"
          rx="14"
          fill="#FAF5EE"
          stroke="#DEA144"
          strokeOpacity="0.65"
          strokeWidth="1.2"
        />
        <path
          d="M 52 26 L 84 26 L 116 32 C 106 46 108 58 124 64 L 118 96 L 122 108 L 52 108 Z"
          stroke="#5E504B"
          strokeOpacity="0.6"
          strokeWidth="1.3"
          strokeDasharray="4 3"
          fill="#FFFFFF"
        />
        <path
          d="M 52 38 C 66 38 74 31 76 26 L 112 33 C 101 46 104 59 120 65 L 114 96 L 118 108 L 52 108 Z"
          stroke="#4D112A"
          strokeWidth="1.8"
          fill="#F2E9DC"
          fillOpacity="0.65"
        />
        <circle cx="132" cy="40" r="11" fill="#4D112A" stroke="#DEA144" strokeWidth="1.6" />
        <path
          d="M 127 40 L 131 44 L 138 36"
          stroke="#DEA144"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line x1="115" y1="64" x2="128" y2="64" stroke="#DEA144" strokeWidth="1.6" />
        <text
          x="130"
          y="67"
          fill="#4D112A"
          fontSize="7"
          fontWeight="700"
          fontFamily="Poppins, sans-serif"
        >
          EASE
        </text>
        <text
          x="57"
          y="88"
          fill="#4D112A"
          fontSize="7.2"
          fontWeight="700"
          fontFamily="Poppins, sans-serif"
        >
          SEAM ALLOW.
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 180 130" fill="none" className="h-full w-full" aria-hidden="true">
      <rect
        x="10"
        y="10"
        width="160"
        height="110"
        rx="14"
        fill="#FAF5EE"
        stroke="#DEA144"
        strokeOpacity="0.65"
        strokeWidth="1.2"
      />
      <path
        d="M 74 24 C 82 32 98 32 106 24 L 124 30 L 138 66 L 122 72 L 114 48 L 116 108 L 64 108 L 66 48 L 58 72 L 42 66 L 56 30 Z"
        fill="#FFFFFF"
        stroke="#4D112A"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <line
        x1="90"
        y1="30"
        x2="90"
        y2="54"
        stroke="#DEA144"
        strokeWidth="1.8"
        strokeDasharray="3 2"
      />
      <line
        x1="67"
        y1="101"
        x2="113"
        y2="101"
        stroke="#DEA144"
        strokeWidth="1.8"
        strokeDasharray="4 3"
      />
      <line x1="65" y1="88" x2="65" y2="108" stroke="#4D112A" strokeWidth="2.4" />
      <line x1="115" y1="88" x2="115" y2="108" stroke="#4D112A" strokeWidth="2.4" />
      <circle cx="144" cy="28" r="10" fill="#4D112A" stroke="#DEA144" strokeWidth="1.5" />
      <path
        d="M 144 22 L 145.6 26.2 L 150 26.4 L 146.6 29.1 L 147.8 33.4 L 144 30.8 L 140.2 33.4 L 141.4 29.1 L 138 26.4 L 142.4 26.2 Z"
        fill="#DEA144"
      />
    </svg>
  );
}
