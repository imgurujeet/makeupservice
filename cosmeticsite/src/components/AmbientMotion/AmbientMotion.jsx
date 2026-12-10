import './AmbientMotion.css';

/**
 * Subtle, luxury animated SVG botanical & orbital shimmer background
 * positioned at the perimeter so the center portrait stays completely clear.
 */
export default function AmbientMotion() {
  return (
    <div className="ambient-motion" aria-hidden="true">
      <svg
        className="ambient-motion__svg"
        viewBox="0 0 1200 800"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="champagneGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#B89B72" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#B89B72" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Soft Ambient Corner Glow */}
        <circle
          cx="1060"
          cy="160"
          r="240"
          fill="url(#champagneGlow)"
          className="ambient-motion__glow"
        />

        {/* Minimal Rotating Orbital Ring on Far Right Edge */}
        <g className="ambient-motion__orbit">
          <circle
            cx="1060"
            cy="240"
            r="190"
            stroke="#DFC399"
            strokeOpacity="0.16"
            strokeWidth="1"
            strokeDasharray="6 10"
          />
        </g>

        {/* Delicate Botanical Line Art on Far Bottom-Left */}
        <g className="ambient-motion__petal" stroke="#DFC399" strokeWidth="1" strokeOpacity="0.2">
          <path d="M40 720 C80 620, 170 600, 220 690 C160 745, 90 750, 40 720 Z" />
        </g>

        {/* Subtle Shimmer Star in Upper-Right Corner */}
        <path
          className="ambient-motion__spark"
          d="M1110 120 L1113 132 L1125 135 L1113 138 L1110 150 L1107 138 L1095 135 L1107 132 Z"
          fill="#DFC399"
          fillOpacity="0.5"
        />
      </svg>
    </div>
  );
}
