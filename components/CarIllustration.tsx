import type { CSSProperties } from "react";

export function CarIllustration({
  accent,
  className = "",
  style,
}: {
  gradient?: string;
  accent: string;
  className?: string;
  style?: CSSProperties;
}) {
  const stopA = "url(#carGradA)";
  const stopB = "url(#carGradB)";
  return (
    <svg
      viewBox="0 0 400 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={style}
      role="img"
      aria-label="Car illustration"
    >
      <defs>
        <linearGradient id="carGradA" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="white" stopOpacity="0.9" />
          <stop offset="1" stopColor={accent} />
        </linearGradient>
        <linearGradient id="carGradB" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={accent} />
          <stop offset="1" stopColor="#000" stopOpacity="0.65" />
        </linearGradient>
      </defs>

      {/* ground shadow */}
      <ellipse cx="200" cy="195" rx="160" ry="14" fill="black" opacity="0.35" />

      {/* car body */}
      <path
        d="M28 168 C28 158 36 150 46 150 L64 150 L92 96 C102 78 122 70 142 70 L262 70 C280 70 296 80 306 96 L344 150 L356 150 C366 150 374 158 374 168 L374 172 C374 182 366 190 356 190 L48 190 C40 190 34 184 32 176 L28 168 Z"
        fill={stopA}
      />
      {/* body shading */}
      <path
        d="M92 96 C102 78 122 70 142 70 L262 70 C280 70 296 80 306 96 L344 150 L152 150 L92 96 Z"
        fill={stopB}
      />

      {/* roof glass */}
      <path
        d="M118 80 L136 82 L128 96 L104 96 Z"
        fill="#0b1020"
        opacity="0.85"
      />
      <path
        d="M150 76 L252 76 L244 96 L142 96 Z"
        fill="#0b1020"
        opacity="0.85"
      />
      {/* glass shine */}
      <path d="M158 82 L236 82 L232 90 L164 90 Z" fill="white" opacity="0.16" />

      {/* window divider */}
      <rect x="148" y="76" width="3" height="20" fill="#05060f" opacity="0.7" />

      {/* headlight */}
      <ellipse cx="354" cy="152" rx="12" ry="6" fill="white" opacity="0.85" />
      <ellipse cx="354" cy="152" rx="7" ry="3.5" fill="#22d3ee" opacity="0.9" />

      {/* taillight */}
      <ellipse cx="36" cy="156" rx="8" ry="5" fill="#f43f5e" opacity="0.9" />

      {/* door line */}
      <path d="M196 96 L196 186" stroke="#05060f" strokeWidth="2" opacity="0.18" />
      <path d="M228 96 L228 186" stroke="#05060f" strokeWidth="2" opacity="0.18" />

      {/* door handles */}
      <rect x="178" y="146" width="14" height="4" rx="2" fill="white" opacity="0.4" />
      <rect x="232" y="146" width="14" height="4" rx="2" fill="white" opacity="0.4" />

      {/* side skirt */}
      <path d="M60 188 L340 188 L340 190 L60 190 Z" fill="#05060f" opacity="0.4" />

      {/* front wheel */}
      <circle cx="300" cy="186" r="34" fill="#0b1020" />
      <circle cx="300" cy="186" r="20" fill={accent} />
      <circle cx="300" cy="186" r="8" fill="#0b1020" />

      {/* rear wheel */}
      <circle cx="98" cy="186" r="34" fill="#0b1020" />
      <circle cx="98" cy="186" r="20" fill={accent} />
      <circle cx="98" cy="186" r="8" fill="#0b1020" />
    </svg>
  );
}