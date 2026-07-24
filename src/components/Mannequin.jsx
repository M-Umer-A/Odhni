export default function Mannequin({ skin, hair }) {
  return (
    <svg
      viewBox="0 0 300 700"
      className="absolute inset-0 w-full h-full"
      preserveAspectRatio="xMidYMax meet"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="skinShade" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={skin} stopOpacity="1" />
          <stop offset="100%" stopColor={skin} stopOpacity="0.85" />
        </linearGradient>
        <radialGradient id="stageFloor" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#171512" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#171512" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="150" cy="672" rx="86" ry="14" fill="url(#stageFloor)" />

      {/* faceless, minimal — a fashion croquis silhouette, not a cartoon */}
      {/* hair (soft, low, colorable) */}
      <path
        d="M118 58 C118 28 182 28 182 58 C186 76 181 100 172 114 C174 86 168 66 150 64 C132 66 126 86 128 114 C119 100 114 76 118 58 Z"
        fill={hair}
      />

      {/* head — smooth, no facial features by design */}
      <ellipse cx="150" cy="72" rx="24" ry="29" fill="url(#skinShade)" />

      {/* neck */}
      <path d="M136 96 L136 118 Q150 128 164 118 L164 96 Z" fill="url(#skinShade)" />

      {/* shoulders + arms, hanging naturally at the sides */}
      <path
        d="M108 120 C 80 132, 62 170, 56 230 L 58 400 C 58 412, 74 412, 76 400 L 82 232 C 86 190, 96 156, 118 132 Z"
        fill="url(#skinShade)"
      />
      <path
        d="M192 120 C 220 132, 238 170, 244 230 L 242 400 C 242 412, 226 412, 224 400 L 218 232 C 214 190, 204 156, 182 132 Z"
        fill="url(#skinShade)"
      />

      {/* hands */}
      <ellipse cx="67" cy="410" rx="12" ry="16" fill="url(#skinShade)" />
      <ellipse cx="233" cy="410" rx="12" ry="16" fill="url(#skinShade)" />

      {/* legs/feet base, mostly hidden under garment length */}
      <path d="M124 560 L 124 660 Q 150 668 150 660 L 150 560 Z" fill="url(#skinShade)" opacity="0.9" />
      <path d="M176 560 L 176 660 Q 150 668 150 660 L 150 560 Z" fill="url(#skinShade)" opacity="0.9" />
    </svg>
  );
}
