export function HeroCapsuleIllustration() {
  return (
    <div className="relative mx-auto w-full max-w-[460px] select-none py-2">
      {/* Soft ambient night-lab teal glow behind capsule */}
      <div
        aria-hidden="true"
        className="animate-lab-glow pointer-events-none absolute inset-x-10 top-6 bottom-12 rounded-full bg-[#2EC4B6]/15 blur-3xl"
      />

      <svg
        viewBox="0 0 460 430"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Illustration of a glowing glass laboratory capsule surrounded by thin molecule network lines"
        className="relative z-10 h-auto w-full"
      >
        <defs>
          <linearGradient
            id="capsuleGlassFill"
            x1="215"
            y1="78"
            x2="215"
            y2="318"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#2EC4B6" stopOpacity="0.22" />
            <stop offset="48%" stopColor="#133145" stopOpacity="0.34" />
            <stop offset="52%" stopColor="#2EC4B6" stopOpacity="0.10" />
            <stop offset="100%" stopColor="#2EC4B6" stopOpacity="0.24" />
          </linearGradient>

          <linearGradient
            id="capsuleRimStroke"
            x1="164"
            y1="78"
            x2="266"
            y2="318"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#9DF0E7" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#2EC4B6" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#72E2D6" stopOpacity="0.85" />
          </linearGradient>

          <linearGradient
            id="pedestalGrad"
            x1="140"
            y1="322"
            x2="290"
            y2="375"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#183448" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#0C1B28" stopOpacity="0.95" />
          </linearGradient>

          <radialGradient
            id="coreTealGlow"
            cx="50%"
            cy="50%"
            r="50%"
          >
            <stop offset="0%" stopColor="#5ED8CD" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#2EC4B6" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#2EC4B6" stopOpacity="0" />
          </radialGradient>

          <filter
            id="softCyanGlow"
            x="-30%"
            y="-30%"
            width="160%"
            height="160%"
          >
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Subtle ECG waveform running across the lower background */}
        <path
          d="M 16 346 H 98 L 112 346 L 122 332 L 132 362 L 143 314 L 154 366 L 164 342 L 176 346 H 444"
          stroke="#2EC4B6"
          strokeOpacity="0.22"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Delicate orbiting trajectory ellipses */}
        <ellipse
          cx="215"
          cy="202"
          rx="158"
          ry="74"
          transform="rotate(-18 215 202)"
          stroke="#2EC4B6"
          strokeOpacity="0.18"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        <ellipse
          cx="215"
          cy="202"
          rx="132"
          ry="104"
          transform="rotate(24 215 202)"
          stroke="#72E2D6"
          strokeOpacity="0.12"
          strokeWidth="1"
        />

        {/* Orbiting hexagon molecule network — top left */}
        <g className="animate-lab-float" filter="url(#softCyanGlow)">
          <polygon
            points="66,96 92,81 118,96 118,126 92,141 66,126"
            stroke="#2EC4B6"
            strokeOpacity="0.7"
            strokeWidth="1.2"
            fill="#2EC4B6"
            fillOpacity="0.04"
          />
          <line
            x1="92"
            y1="81"
            x2="92"
            y2="141"
            stroke="#2EC4B6"
            strokeOpacity="0.28"
            strokeWidth="1"
          />
          <line
            x1="66"
            y1="96"
            x2="118"
            y2="126"
            stroke="#2EC4B6"
            strokeOpacity="0.28"
            strokeWidth="1"
          />
          <line
            x1="118"
            y1="96"
            x2="146"
            y2="112"
            stroke="#2EC4B6"
            strokeOpacity="0.45"
            strokeWidth="1"
            strokeDasharray="3 3"
          />
          <circle cx="66" cy="96" r="3.2" fill="#72E2D6" />
          <circle cx="92" cy="81" r="3.8" fill="#2EC4B6" />
          <circle cx="118" cy="96" r="3.2" fill="#72E2D6" />
          <circle cx="118" cy="126" r="2.8" fill="#2EC4B6" />
          <circle cx="92" cy="141" r="3.2" fill="#72E2D6" />
          <circle cx="66" cy="126" r="2.6" fill="#2EC4B6" />
        </g>

        {/* Orbiting hexagon molecule network — top right */}
        <g className="animate-lab-float-reverse" filter="url(#softCyanGlow)">
          <polygon
            points="342,68 366,54 390,68 390,96 366,110 342,96"
            stroke="#2EC4B6"
            strokeOpacity="0.72"
            strokeWidth="1.2"
            fill="#2EC4B6"
            fillOpacity="0.05"
          />
          <polygon
            points="390,96 410,85 430,96 430,119 410,130 390,119"
            stroke="#72E2D6"
            strokeOpacity="0.45"
            strokeWidth="1"
            fill="none"
          />
          <line
            x1="342"
            y1="96"
            x2="306"
            y2="118"
            stroke="#2EC4B6"
            strokeOpacity="0.4"
            strokeWidth="1"
            strokeDasharray="3 3"
          />
          <circle cx="342" cy="68" r="3" fill="#72E2D6" />
          <circle cx="366" cy="54" r="3.6" fill="#2EC4B6" />
          <circle cx="390" cy="68" r="3" fill="#72E2D6" />
          <circle cx="390" cy="96" r="3.6" fill="#9DF0E7" />
          <circle cx="366" cy="110" r="2.8" fill="#2EC4B6" />
          <circle cx="430" cy="96" r="2.6" fill="#72E2D6" />
          <circle cx="410" cy="130" r="2.6" fill="#2EC4B6" />
        </g>

        {/* Small molecule triad — lower left */}
        <g className="animate-lab-float-reverse">
          <line
            x1="54"
            y1="258"
            x2="82"
            y2="244"
            stroke="#2EC4B6"
            strokeOpacity="0.5"
            strokeWidth="1.1"
          />
          <line
            x1="82"
            y1="244"
            x2="104"
            y2="266"
            stroke="#2EC4B6"
            strokeOpacity="0.5"
            strokeWidth="1.1"
          />
          <line
            x1="54"
            y1="258"
            x2="104"
            y2="266"
            stroke="#2EC4B6"
            strokeOpacity="0.28"
            strokeWidth="1"
          />
          <circle cx="54" cy="258" r="3" fill="#2EC4B6" />
          <circle cx="82" cy="244" r="3.5" fill="#9DF0E7" />
          <circle cx="104" cy="266" r="2.6" fill="#2EC4B6" />
        </g>

        {/* Precision pedestal base */}
        <path
          d="M 142 332 L 215 316 L 288 332 L 288 366 L 215 382 L 142 366 Z"
          fill="url(#pedestalGrad)"
          stroke="#2EC4B6"
          strokeOpacity="0.28"
          strokeWidth="1"
        />
        <path
          d="M 142 332 L 215 348 L 288 332"
          stroke="#72E2D6"
          strokeOpacity="0.32"
          strokeWidth="1"
        />
        <ellipse
          cx="215"
          cy="331"
          rx="42"
          ry="8"
          fill="#2EC4B6"
          fillOpacity="0.22"
          filter="url(#softCyanGlow)"
        />

        {/* Central Glowing Glass Capsule */}
        <g>
          {/* Capsule outer body */}
          <rect
            x="162"
            y="74"
            width="106"
            height="248"
            rx="53"
            fill="url(#capsuleGlassFill)"
            stroke="url(#capsuleRimStroke)"
            strokeWidth="1.6"
          />

          {/* Inner refractive wall highlight */}
          <rect
            x="170"
            y="82"
            width="90"
            height="232"
            rx="45"
            stroke="#9DF0E7"
            strokeOpacity="0.22"
            strokeWidth="1"
          />

          {/* Vertical specular glass reflection on left & right */}
          <path
            d="M 178 124 C 178 100 190 90 202 88"
            stroke="#E0FBF8"
            strokeOpacity="0.65"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <line
            x1="178"
            y1="142"
            x2="178"
            y2="256"
            stroke="#9DF0E7"
            strokeOpacity="0.3"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <line
            x1="252"
            y1="132"
            x2="252"
            y2="246"
            stroke="#2EC4B6"
            strokeOpacity="0.25"
            strokeWidth="1.2"
            strokeLinecap="round"
          />

          {/* Capsule horizontal seal ring */}
          <ellipse
            cx="215"
            cy="198"
            rx="53"
            ry="6.5"
            stroke="#9DF0E7"
            strokeOpacity="0.68"
            strokeWidth="1.3"
            fill="#2EC4B6"
            fillOpacity="0.08"
          />

          {/* Inner suspended luminous teal core & microspheres (strictly cyan/teal, no decorative red/amber) */}
          <circle cx="215" cy="242" r="34" fill="url(#coreTealGlow)" />
          <circle
            cx="215"
            cy="242"
            r="16"
            stroke="#9DF0E7"
            strokeOpacity="0.85"
            strokeWidth="1.4"
            fill="#2EC4B6"
            fillOpacity="0.22"
          />
          <polygon
            points="215,230 225,236 225,248 215,254 205,248 205,236"
            stroke="#E0FBF8"
            strokeOpacity="0.85"
            strokeWidth="1.1"
            fill="none"
          />

          {/* Fine suspended luminous droplets inside upper & lower chamber */}
          <circle cx="215" cy="138" r="2.2" fill="#9DF0E7" fillOpacity="0.85" />
          <circle cx="204" cy="154" r="1.5" fill="#72E2D6" fillOpacity="0.7" />
          <circle cx="226" cy="162" r="1.8" fill="#9DF0E7" fillOpacity="0.75" />
          <circle cx="212" cy="176" r="1.4" fill="#2EC4B6" fillOpacity="0.8" />
          <circle cx="198" cy="128" r="1.3" fill="#9DF0E7" fillOpacity="0.55" />
          <circle cx="231" cy="144" r="1.2" fill="#72E2D6" fillOpacity="0.6" />
          <circle cx="202" cy="276" r="1.6" fill="#9DF0E7" fillOpacity="0.7" />
          <circle cx="228" cy="284" r="1.4" fill="#72E2D6" fillOpacity="0.65" />
          <circle cx="215" cy="296" r="1.8" fill="#2EC4B6" fillOpacity="0.75" />
        </g>
      </svg>

      {/* Floating glass sample result card */}
      <HeroSampleResultCard className="relative z-20 -mt-12 ml-auto mr-1 sm:-mt-24 sm:mr-0" />
    </div>
  );
}

export function HeroSampleResultCard({
  className = '',
}: {
  className?: string;
}) {
  return (
    <div
      className={`lab-glass w-full max-w-[300px] rounded-xl p-4 shadow-2xl shadow-black/50 ${className}`}
    >
      <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
        <span className="font-mono text-xs font-medium text-[#9BB0C4]">
          Sample R05 · Checked
        </span>
        <span className="font-mono text-xs text-[#2EC4B6]">3 markers</span>
      </div>

      <ul className="mt-3 space-y-2.5 text-sm">
        <li className="flex items-center justify-between gap-3">
          <span className="font-medium text-[#EFF5FA]">Potassium</span>
          <span className="flex items-center gap-2 whitespace-nowrap">
            <span className="font-mono font-semibold text-white tabular-nums">
              6.4
            </span>
            <span className="rounded border border-red-400/50 bg-red-500/20 px-2 py-0.5 font-mono text-xs font-semibold text-red-200">
              Critical
            </span>
          </span>
        </li>

        <li className="flex items-center justify-between gap-3">
          <span className="font-medium text-[#EFF5FA]">Creatinine</span>
          <span className="flex items-center gap-2 whitespace-nowrap">
            <span className="font-mono font-semibold text-white tabular-nums">
              2.1
            </span>
            <span className="rounded border border-amber-400/50 bg-amber-500/20 px-2 py-0.5 font-mono text-xs font-semibold text-amber-200">
              High
            </span>
          </span>
        </li>

        <li className="flex items-center justify-between gap-3">
          <span className="font-medium text-[#EFF5FA]">Urea</span>
          <span className="flex items-center gap-2 whitespace-nowrap">
            <span className="font-mono font-semibold text-white tabular-nums">
              68
            </span>
            <span className="rounded border border-amber-400/50 bg-amber-500/20 px-2 py-0.5 font-mono text-xs font-semibold text-amber-200">
              High
            </span>
          </span>
        </li>
      </ul>
    </div>
  );
}

export function HeroFloatingMoleculesOverlay() {
  return (
    <svg
      viewBox="0 0 1120 560"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 z-10 h-full w-full"
    >
      <defs>
        <filter
          id="heroMolGlow"
          x="-30%"
          y="-30%"
          width="160%"
          height="160%"
        >
          <feGaussianBlur stdDeviation="3.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Subtle orbiting dashed trajectory arcs framing the capsule region */}
      <ellipse
        cx="690"
        cy="275"
        rx="250"
        ry="112"
        transform="rotate(-14 690 275)"
        stroke="#2EC4B6"
        strokeOpacity="0.16"
        strokeWidth="1"
        strokeDasharray="4 7"
      />
      <ellipse
        cx="690"
        cy="275"
        rx="195"
        ry="148"
        transform="rotate(20 690 275)"
        stroke="#72E2D6"
        strokeOpacity="0.11"
        strokeWidth="1"
      />

      {/* Top-right floating hexagon network */}
      <g className="animate-lab-float" filter="url(#heroMolGlow)">
        <polygon
          points="874,78 902,62 930,78 930,110 902,126 874,110"
          stroke="#2EC4B6"
          strokeOpacity="0.72"
          strokeWidth="1.25"
          fill="#2EC4B6"
          fillOpacity="0.05"
        />
        <polygon
          points="930,110 952,97 974,110 974,136 952,149 930,136"
          stroke="#72E2D6"
          strokeOpacity="0.45"
          strokeWidth="1.05"
          fill="none"
        />
        <line
          x1="874"
          y1="110"
          x2="836"
          y2="132"
          stroke="#2EC4B6"
          strokeOpacity="0.4"
          strokeWidth="1"
          strokeDasharray="3 3"
        />
        <circle cx="874" cy="78" r="3.2" fill="#72E2D6" />
        <circle cx="902" cy="62" r="3.8" fill="#2EC4B6" />
        <circle cx="930" cy="78" r="3.2" fill="#72E2D6" />
        <circle cx="930" cy="110" r="3.8" fill="#9DF0E7" />
        <circle cx="902" cy="126" r="2.8" fill="#2EC4B6" />
        <circle cx="974" cy="110" r="2.6" fill="#72E2D6" />
        <circle cx="952" cy="149" r="2.6" fill="#2EC4B6" />
      </g>

      {/* Center-top floating hexagon cluster */}
      <g className="animate-lab-float-reverse" filter="url(#heroMolGlow)">
        <polygon
          points="534,82 558,68 582,82 582,110 558,124 534,110"
          stroke="#2EC4B6"
          strokeOpacity="0.62"
          strokeWidth="1.15"
          fill="#2EC4B6"
          fillOpacity="0.04"
        />
        <line
          x1="558"
          y1="68"
          x2="558"
          y2="124"
          stroke="#2EC4B6"
          strokeOpacity="0.25"
          strokeWidth="1"
        />
        <line
          x1="582"
          y1="82"
          x2="612"
          y2="98"
          stroke="#2EC4B6"
          strokeOpacity="0.38"
          strokeWidth="1"
          strokeDasharray="3 3"
        />
        <circle cx="534" cy="82" r="2.8" fill="#72E2D6" />
        <circle cx="558" cy="68" r="3.4" fill="#2EC4B6" />
        <circle cx="582" cy="82" r="2.8" fill="#72E2D6" />
        <circle cx="558" cy="124" r="2.8" fill="#9DF0E7" />
      </g>

      {/* Lower-center floating molecule triad */}
      <g className="animate-lab-float">
        <line
          x1="496"
          y1="442"
          x2="528"
          y2="424"
          stroke="#2EC4B6"
          strokeOpacity="0.52"
          strokeWidth="1.15"
        />
        <line
          x1="528"
          y1="424"
          x2="554"
          y2="448"
          stroke="#2EC4B6"
          strokeOpacity="0.52"
          strokeWidth="1.15"
        />
        <line
          x1="496"
          y1="442"
          x2="554"
          y2="448"
          stroke="#2EC4B6"
          strokeOpacity="0.26"
          strokeWidth="1"
        />
        <circle cx="496" cy="442" r="3" fill="#2EC4B6" />
        <circle cx="528" cy="424" r="3.6" fill="#9DF0E7" />
        <circle cx="554" cy="448" r="2.6" fill="#2EC4B6" />
      </g>

      {/* Subtle ambient molecule accent on far left top */}
      <g className="animate-lab-float-reverse" opacity="0.5">
        <polygon
          points="56,56 76,44 96,56 96,79 76,91 56,79"
          stroke="#2EC4B6"
          strokeOpacity="0.42"
          strokeWidth="1"
          fill="none"
        />
        <circle cx="76" cy="44" r="2.4" fill="#72E2D6" />
        <circle cx="96" cy="79" r="2.4" fill="#2EC4B6" />
      </g>
    </svg>
  );
}

export function EcgLineSvg({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 800 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M 0 24 H 318 L 330 24 L 339 14 L 348 34 L 358 4 L 368 40 L 377 20 L 387 24 H 800"
        stroke="#2EC4B6"
        strokeOpacity="0.35"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function TestTubesSvg({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 112"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Rack rails */}
      <line
        x1="12"
        y1="38"
        x2="108"
        y2="38"
        stroke="#2EC4B6"
        strokeOpacity="0.35"
        strokeWidth="1.2"
      />
      <line
        x1="12"
        y1="96"
        x2="108"
        y2="96"
        stroke="#2EC4B6"
        strokeOpacity="0.45"
        strokeWidth="1.4"
      />
      {/* Tube 1 */}
      <rect
        x="24"
        y="16"
        width="16"
        height="72"
        rx="8"
        stroke="#72E2D6"
        strokeOpacity="0.7"
        strokeWidth="1.25"
      />
      <path
        d="M 25 54 H 39 V 80 C 39 84 36 87 32 87 C 28 87 25 84 25 80 Z"
        fill="#2EC4B6"
        fillOpacity="0.22"
      />
      <line
        x1="21"
        y1="16"
        x2="43"
        y2="16"
        stroke="#9DF0E7"
        strokeOpacity="0.8"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {/* Tube 2 */}
      <rect
        x="52"
        y="10"
        width="16"
        height="78"
        rx="8"
        stroke="#72E2D6"
        strokeOpacity="0.85"
        strokeWidth="1.25"
      />
      <path
        d="M 53 44 H 67 V 80 C 67 84 64 87 60 87 C 56 87 53 84 53 80 Z"
        fill="#2EC4B6"
        fillOpacity="0.3"
      />
      <line
        x1="49"
        y1="10"
        x2="71"
        y2="10"
        stroke="#9DF0E7"
        strokeOpacity="0.85"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {/* Tube 3 */}
      <rect
        x="80"
        y="22"
        width="16"
        height="66"
        rx="8"
        stroke="#72E2D6"
        strokeOpacity="0.65"
        strokeWidth="1.25"
      />
      <path
        d="M 81 62 H 95 V 80 C 95 84 92 87 88 87 C 84 87 81 84 81 80 Z"
        fill="#2EC4B6"
        fillOpacity="0.18"
      />
      <line
        x1="77"
        y1="22"
        x2="99"
        y2="22"
        stroke="#9DF0E7"
        strokeOpacity="0.75"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function PetriDishSvg({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 112"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <circle
        cx="60"
        cy="56"
        r="44"
        stroke="#2EC4B6"
        strokeOpacity="0.6"
        strokeWidth="1.3"
        fill="#2EC4B6"
        fillOpacity="0.04"
      />
      <circle
        cx="60"
        cy="56"
        r="36"
        stroke="#72E2D6"
        strokeOpacity="0.32"
        strokeWidth="1"
        strokeDasharray="4 4"
      />
      {/* Colony ring lines */}
      <circle
        cx="48"
        cy="47"
        r="7"
        stroke="#9DF0E7"
        strokeOpacity="0.75"
        strokeWidth="1.1"
        fill="#2EC4B6"
        fillOpacity="0.16"
      />
      <circle
        cx="72"
        cy="51"
        r="5"
        stroke="#72E2D6"
        strokeOpacity="0.7"
        strokeWidth="1.1"
        fill="#2EC4B6"
        fillOpacity="0.14"
      />
      <circle
        cx="58"
        cy="69"
        r="8.5"
        stroke="#2EC4B6"
        strokeOpacity="0.7"
        strokeWidth="1.1"
        fill="#2EC4B6"
        fillOpacity="0.12"
      />
      <circle cx="75" cy="68" r="2.5" fill="#9DF0E7" fillOpacity="0.75" />
      <circle cx="43" cy="64" r="2" fill="#72E2D6" fillOpacity="0.7" />
    </svg>
  );
}

export function MoleculeNetworkSvg({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 140 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <polygon
        points="32,34 54,21 76,34 76,60 54,73 32,60"
        stroke="#2EC4B6"
        strokeOpacity="0.55"
        strokeWidth="1.2"
      />
      <polygon
        points="76,34 98,21 120,34 120,60 98,73 76,60"
        stroke="#72E2D6"
        strokeOpacity="0.38"
        strokeWidth="1.1"
      />
      <circle cx="32" cy="34" r="2.8" fill="#72E2D6" />
      <circle cx="54" cy="21" r="3" fill="#2EC4B6" />
      <circle cx="76" cy="34" r="3.4" fill="#9DF0E7" />
      <circle cx="76" cy="60" r="3" fill="#2EC4B6" />
      <circle cx="98" cy="73" r="2.8" fill="#72E2D6" />
      <circle cx="120" cy="34" r="2.5" fill="#2EC4B6" />
    </svg>
  );
}
