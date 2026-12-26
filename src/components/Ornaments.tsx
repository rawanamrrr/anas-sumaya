import type { CSSProperties } from "react";

/**
 * Oval ceiling medallion + fine two-tier crystal & candle chandelier
 * inspired by the relief chandelier in the reference card.
 */
export const ChandelierOrnament = ({
  lit = true,
  className = "",
}: {
  lit?: boolean;
  className?: string;
}) => {
  const flames: Array<[number, number, number]> = [
    [94, 146, 100],
    [130, 137, 240],
    [166, 130, 60],
    [234, 130, 140],
    [270, 137, 280],
    [306, 146, 80],
    [152, 88, 180],
    [248, 88, 220],
  ];

  return (
    <div className={`relative select-none ${className}`} aria-hidden="true">
      {/* Ambient soft candlelight spill */}
      <div
        className="pointer-events-none absolute left-1/2 top-[56%] h-[130%] w-[130%] -translate-x-1/2 -translate-y-1/2 transition-opacity duration-1000"
        style={{
          opacity: lit ? 0.9 : 0,
          background:
            "radial-gradient(closest-side, rgba(255,240,210,0.68), rgba(244,222,190,0.22) 50%, transparent 78%)",
        }}
      />

      <svg viewBox="0 0 400 245" className="relative block w-full overflow-visible" fill="none">
        <defs>
          <linearGradient id="gold-stroke" gradientUnits="userSpaceOnUse" x1="80" y1="0" x2="320" y2="245">
            <stop offset="0%" stopColor="#d7bd9a" />
            <stop offset="50%" stopColor="#b08e67" />
            <stop offset="100%" stopColor="#d7bd9a" />
          </linearGradient>
          <linearGradient id="medallion-fill" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#efe3d4" stopOpacity="0.7" />
          </linearGradient>
          <radialGradient id="pearl-drop" cx="40%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="65%" stopColor="#f2e6d8" />
            <stop offset="100%" stopColor="#cbb08f" />
          </radialGradient>
        </defs>

        {/* Ceiling oval medallion */}
        <ellipse
          cx="200"
          cy="22"
          rx="118"
          ry="17"
          fill="url(#medallion-fill)"
          stroke="url(#gold-stroke)"
          strokeWidth="1.2"
        />
        <ellipse
          cx="200"
          cy="22"
          rx="105"
          ry="12.5"
          stroke="url(#gold-stroke)"
          strokeOpacity="0.55"
          strokeWidth="0.9"
        />
        <ellipse
          cx="200"
          cy="22"
          rx="26"
          ry="5.5"
          fill="#faf5ee"
          stroke="url(#gold-stroke)"
          strokeWidth="1"
        />

        {/* Suspension chain & central crystal column */}
        <path
          d="M200 22 V64"
          stroke="url(#gold-stroke)"
          strokeWidth="1.4"
          strokeDasharray="3 2.5"
        />
        {/* Top crown */}
        <path
          d="M188 64 C192 54, 208 54, 212 64 C206 68, 194 68, 188 64 Z"
          fill="#fbf7f1"
          stroke="url(#gold-stroke)"
          strokeWidth="1.2"
        />
        {/* Central baluster stem */}
        <path
          d="M200 66 V188"
          stroke="url(#gold-stroke)"
          strokeWidth="1.8"
        />
        <ellipse cx="200" cy="86" rx="8" ry="5" fill="#fffaf3" stroke="url(#gold-stroke)" strokeWidth="1.1" />
        <ellipse cx="200" cy="112" rx="11" ry="6.5" fill="#fffaf3" stroke="url(#gold-stroke)" strokeWidth="1.1" />
        <ellipse cx="200" cy="144" rx="15" ry="7" fill="#fffaf3" stroke="url(#gold-stroke)" strokeWidth="1.2" />
        <ellipse cx="200" cy="172" rx="10" ry="5.5" fill="#fffaf3" stroke="url(#gold-stroke)" strokeWidth="1.1" />

        {/* Upper tier curved arms */}
        <path
          d="M196 108 C178 115, 162 111, 152 100"
          stroke="url(#gold-stroke)"
          strokeWidth="1.2"
        />
        <path
          d="M204 108 C222 115, 238 111, 248 100"
          stroke="url(#gold-stroke)"
          strokeWidth="1.2"
        />
        {/* Upper bobeches & candles */}
        {[152, 248].map((x) => (
          <g key={`up-${x}`}>
            <path d={`M${x - 7} 100 Q${x} 105 ${x + 7} 100`} stroke="url(#gold-stroke)" strokeWidth="1.2" fill="#fffdf9" />
            <rect x={x - 2} y="92" width="4" height="8" rx="1" fill="#fffdf9" stroke="url(#gold-stroke)" strokeWidth="0.7" />
          </g>
        ))}

        {/* Lower tier main scrolling arms (6 outer candles) */}
        {[
          { x: 94, y: 158, ctrl1: "172 178", ctrl2: "118 182" },
          { x: 130, y: 149, ctrl1: "180 170", ctrl2: "145 170" },
          { x: 166, y: 142, ctrl1: "186 160", ctrl2: "174 156" },
          { x: 234, y: 142, ctrl1: "214 160", ctrl2: "226 156" },
          { x: 270, y: 149, ctrl1: "220 170", ctrl2: "255 170" },
          { x: 306, y: 158, ctrl1: "228 178", ctrl2: "282 182" },
        ].map((arm) => (
          <g key={`arm-${arm.x}`}>
            <path
              d={`M200 156 C${arm.ctrl1}, ${arm.ctrl2}, ${arm.x} ${arm.y}`}
              stroke="url(#gold-stroke)"
              strokeWidth="1.25"
            />
            <path
              d={`M${arm.x - 9} ${arm.y} Q${arm.x} ${arm.y + 6} ${arm.x + 9} ${arm.y}`}
              fill="#fffdf9"
              stroke="url(#gold-stroke)"
              strokeWidth="1.15"
            />
            <rect
              x={arm.x - 2.2}
              y={arm.y - 8}
              width="4.4"
              height="8.5"
              rx="1"
              fill="#fffdf9"
              stroke="url(#gold-stroke)"
              strokeWidth="0.7"
            />
          </g>
        ))}

        {/* Draped crystal garlands */}
        <path
          d="M94 161 Q147 195 200 176 Q253 195 306 161"
          stroke="url(#gold-stroke)"
          strokeOpacity="0.6"
          strokeWidth="0.9"
          strokeDasharray="2 3"
        />
        <path
          d="M152 103 Q176 132 200 118 Q224 132 248 103"
          stroke="url(#gold-stroke)"
          strokeOpacity="0.55"
          strokeWidth="0.85"
          strokeDasharray="2 3"
        />

        {/* Hanging crystal drops */}
        {[
          [94, 184],
          [114, 194],
          [130, 183],
          [148, 202],
          [166, 188],
          [182, 208],
          [200, 224],
          [218, 208],
          [234, 188],
          [252, 202],
          [270, 183],
          [286, 194],
          [306, 184],
        ].map(([cx, cy], idx) => (
          <g key={`drop-${idx}`}>
            <line
              x1={cx}
              y1={cy - 22}
              x2={cx}
              y2={cy - 5}
              stroke="url(#gold-stroke)"
              strokeOpacity="0.65"
              strokeWidth="0.8"
            />
            <path
              d={`M${cx} ${cy - 6} C${cx + 3.2} ${cy - 1}, ${cx + 2.8} ${cy + 4}, ${cx} ${cy + 6} C${cx - 2.8} ${cy + 4}, ${cx - 3.2} ${cy - 1}, ${cx} ${cy - 6} Z`}
              fill="url(#pearl-drop)"
              stroke="url(#gold-stroke)"
              strokeWidth="0.7"
            />
          </g>
        ))}

        {/* Warm flickering candle flames */}
        {lit &&
          flames.map(([fx, fy, delay], idx) => (
            <g key={`flame-${idx}`} transform={`translate(${fx}, ${fy})`}>
              <g
                className="chandelier-flame"
                style={
                  {
                    transformOrigin: "0px 0px",
                    "--delay": `${delay}ms`,
                  } as CSSProperties
                }
              >
                <circle cx="0" cy="0" r="10" fill="rgba(255, 214, 145, 0.36)" />
                <path
                  d="M0 -6.5 C2.8 -1.5, 2.4 2.5, 0 3.5 C-2.4 2.5, -2.8 -1.5, 0 -6.5 Z"
                  fill="#ffe5a3"
                />
                <circle cx="0" cy="0" r="1.4" fill="#fffdf6" />
              </g>
            </g>
          ))}
      </svg>
    </div>
  );
};

/**
 * Ornate ivory-and-nude relief arch inspired by the bottom arch in the reference card,
 * framing the closing invitation line inside the doorway.
 */
export const ArchPortalOrnament = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <div className={`relative mx-auto w-full max-w-[390px] select-none ${className}`}>
    <svg viewBox="0 0 420 430" className="block w-full" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="arch-stone" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.96" />
          <stop offset="65%" stopColor="#f6eee4" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#ecdfd0" stopOpacity="0.82" />
        </linearGradient>
        <linearGradient id="arch-doorway" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#f2e6d8" stopOpacity="0.7" />
          <stop offset="55%" stopColor="#faf6f0" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.45" />
        </linearGradient>
        <linearGradient id="arch-gold" gradientUnits="userSpaceOnUse" x1="78" y1="18" x2="342" y2="418">
          <stop offset="0%" stopColor="#d7bd9a" />
          <stop offset="50%" stopColor="#b08e67" />
          <stop offset="100%" stopColor="#d7bd9a" />
        </linearGradient>
      </defs>

      {/* Outer carved floral crown crest */}
      <path
        d="M210 18 C220 34, 244 46, 260 66 C284 74, 306 94, 316 122 C336 132, 344 156, 342 182 V418 H78 V182 C76 156, 84 132, 104 122 C114 94, 136 74, 160 66 C176 46, 200 34, 210 18 Z"
        fill="url(#arch-stone)"
        stroke="url(#arch-gold)"
        strokeOpacity="0.55"
        strokeWidth="1.2"
      />

      {/* Crown rosette */}
      <circle cx="210" cy="52" r="14" fill="#fffdf9" stroke="url(#arch-gold)" strokeWidth="1.1" />
      <circle cx="210" cy="52" r="6" fill="#f3e7d9" stroke="url(#arch-gold)" strokeWidth="0.9" />
      <path
        d="M174 64 C188 52, 198 44, 210 30 C222 44, 232 52, 246 64"
        stroke="url(#arch-gold)"
        strokeOpacity="0.65"
        strokeWidth="1"
      />

      {/* Left & Right floral urn reliefs at pilaster bases */}
      {[103, 317].map((cx) => (
        <g key={`urn-${cx}`}>
          <rect
            x={cx - 18}
            y="168"
            width="36"
            height="248"
            fill="#faf4ec"
            stroke="url(#arch-gold)"
            strokeOpacity="0.4"
            strokeWidth="1"
          />
          {/* Fluted column lines */}
          <line x1={cx - 8} y1="184" x2={cx - 8} y2="392" stroke="url(#arch-gold)" strokeOpacity="0.28" strokeWidth="0.9" />
          <line x1={cx} y1="184" x2={cx} y2="392" stroke="url(#arch-gold)" strokeOpacity="0.28" strokeWidth="0.9" />
          <line x1={cx + 8} y1="184" x2={cx + 8} y2="392" stroke="url(#arch-gold)" strokeOpacity="0.28" strokeWidth="0.9" />
          {/* Column capital */}
          <path
            d={`M${cx - 22} 168 H${cx + 22} L${cx + 18} 182 H${cx - 18} Z`}
            fill="#fffdf9"
            stroke="url(#arch-gold)"
            strokeOpacity="0.55"
            strokeWidth="1"
          />
          {/* Column base */}
          <rect
            x={cx - 22}
            y="394"
            width="44"
            height="22"
            rx="1"
            fill="#fffdf9"
            stroke="url(#arch-gold)"
            strokeOpacity="0.5"
            strokeWidth="1"
          />
        </g>
      ))}

      {/* Inner scalloped Gulf doorway */}
      <path
        d="M126 418 V188 C126 144, 160 112, 210 88 C260 112, 294 144, 294 188 V418 Z"
        fill="url(#arch-doorway)"
        stroke="url(#arch-gold)"
        strokeWidth="1.4"
      />
      <path
        d="M137 418 V190 C137 152, 167 124, 210 102 C253 124, 283 152, 283 190 V418"
        stroke="url(#arch-gold)"
        strokeOpacity="0.48"
        strokeWidth="0.95"
      />

      {/* Delicate scalloped inner arch trim */}
      <path
        d="M145 190 C150 164, 174 134, 210 116 C246 134, 270 164, 275 190"
        stroke="url(#arch-gold)"
        strokeOpacity="0.35"
        strokeDasharray="4 4"
        strokeWidth="1"
      />
    </svg>

    <div className="absolute inset-x-[22%] bottom-[8%] top-[34%] flex flex-col items-center justify-center text-center">
      {children}
    </div>
  </div>
);

/**
 * Custom Gulf calligraphic monogram crest ("أ | س") in a double champagne ring.
 */
export const CoupleMonogram = ({ className = "" }: { className?: string }) => (
  <div className={`mx-auto inline-flex items-center justify-center ${className}`} aria-hidden="true">
    <svg viewBox="0 0 110 110" className="h-20 w-20 md:h-24 md:w-24" fill="none">
      <defs>
        <linearGradient id="crest-gold" gradientUnits="userSpaceOnUse" x1="7" y1="7" x2="103" y2="103">
          <stop offset="0%" stopColor="#d9c1a1" />
          <stop offset="50%" stopColor="#a78560" />
          <stop offset="100%" stopColor="#d9c1a1" />
        </linearGradient>
      </defs>
      <circle cx="55" cy="55" r="48" stroke="url(#crest-gold)" strokeOpacity="0.55" strokeWidth="1" />
      <circle cx="55" cy="55" r="42" stroke="url(#crest-gold)" strokeOpacity="0.85" strokeWidth="1.2" />
      {/* 8-point subtle top & bottom diamonds */}
      <path d="M55 4 L58 10 L55 16 L52 10 Z" fill="#bfa07a" fillOpacity="0.65" />
      <path d="M55 94 L58 100 L55 106 L52 100 Z" fill="#bfa07a" fillOpacity="0.65" />
      <text
        x="70"
        y="65"
        textAnchor="middle"
        fill="#5c4738"
        fontFamily="Amiri, serif"
        fontSize="31"
        fontWeight="700"
      >
        أ
      </text>
      <line x1="55" y1="34" x2="55" y2="76" stroke="url(#crest-gold)" strokeOpacity="0.92" strokeWidth="1.5" />
      <text
        x="39"
        y="64"
        textAnchor="middle"
        fill="#8e7052"
        fontFamily="Amiri, serif"
        fontSize="28"
        fontWeight="400"
      >
        س
      </text>
    </svg>
  </div>
);

/**
 * Delicate white & nude botanical floral corner spray (vector relief, zero blurry edges).
 */
export const FloralCorner = ({
  position,
  className = "",
}: {
  position: "top-right" | "top-left" | "bottom-right" | "bottom-left";
  className?: string;
}) => {
  const flip =
    position === "top-left"
      ? "scale(-1, 1)"
      : position === "bottom-right"
        ? "scale(1, -1)"
        : position === "bottom-left"
          ? "scale(-1, -1)"
          : undefined;

  return (
    <svg
      viewBox="0 0 220 220"
      className={`pointer-events-none select-none ${className}`}
      fill="none"
      aria-hidden="true"
      style={flip ? { transform: flip } : undefined}
    >
      <g opacity="0.88">
        {/* Soft ivory-nude rose petals */}
        <path
          d="M220 0 H102 C118 24, 134 42, 162 46 C152 68, 168 88, 192 92 C194 114, 206 130, 220 142 Z"
          fill="#f4ebe0"
          fillOpacity="0.72"
        />
        {/* Main sculpted rose */}
        <circle cx="176" cy="46" r="34" fill="#ffffff" fillOpacity="0.85" stroke="#d5bfa6" strokeWidth="0.9" />
        <circle cx="176" cy="46" r="23" fill="#faf3ea" stroke="#cbb195" strokeWidth="0.85" />
        <circle cx="176" cy="46" r="12" fill="#f2e4d4" stroke="#bfa07a" strokeWidth="0.85" />
        <path
          d="M168 44 C172 37, 182 38, 183 47 C184 54, 173 57, 169 51"
          stroke="#b08f6a"
          strokeWidth="0.9"
        />

        {/* Secondary rose */}
        <circle cx="122" cy="30" r="22" fill="#ffffff" fillOpacity="0.8" stroke="#d5bfa6" strokeWidth="0.85" />
        <circle cx="122" cy="30" r="12" fill="#f5eae0" stroke="#cbb195" strokeWidth="0.8" />

        {/* Lower side rose */}
        <circle cx="192" cy="108" r="21" fill="#ffffff" fillOpacity="0.8" stroke="#d5bfa6" strokeWidth="0.85" />
        <circle cx="192" cy="108" r="11" fill="#f5eae0" stroke="#cbb195" strokeWidth="0.8" />

        {/* Delicate eucalyptus & rose leaves */}
        <path
          d="M148 56 C128 72, 108 76, 86 68 C104 54, 126 48, 148 56 Z"
          fill="#ffffff"
          fillOpacity="0.75"
          stroke="#cdb59a"
          strokeWidth="0.85"
        />
        <path
          d="M164 78 C154 102, 138 118, 114 126 C126 102, 142 86, 164 78 Z"
          fill="#f7efe6"
          fillOpacity="0.85"
          stroke="#cdb59a"
          strokeWidth="0.85"
        />
        <path
          d="M180 130 C168 156, 170 176, 184 196 C198 176, 200 152, 180 130 Z"
          fill="#ffffff"
          fillOpacity="0.72"
          stroke="#cdb59a"
          strokeWidth="0.85"
        />
        <path
          d="M96 18 C74 30, 56 30, 38 18 C58 8, 78 8, 96 18 Z"
          fill="#f8f1e8"
          stroke="#cdb59a"
          strokeWidth="0.8"
        />
      </g>
    </svg>
  );
};

/**
 * Hairline Gulf geometric divider with an 8-point star center.
 */
export const GulfDivider = ({ className = "" }: { className?: string }) => (
  <div className={`mx-auto flex w-full max-w-[260px] items-center gap-3 ${className}`} aria-hidden="true">
    <span className="h-px flex-1 bg-gradient-to-l from-champagne/60 to-transparent" />
    <svg viewBox="0 0 24 24" className="h-4 w-4 text-champagne" fill="none" stroke="currentColor" strokeWidth="1.2">
      <path d="M12 2 L14.5 9.5 L22 12 L14.5 14.5 L12 22 L9.5 14.5 L2 12 L9.5 9.5 Z" />
      <circle cx="12" cy="12" r="2" fill="currentColor" />
    </svg>
    <span className="h-px flex-1 bg-gradient-to-r from-champagne/60 to-transparent" />
  </div>
);
