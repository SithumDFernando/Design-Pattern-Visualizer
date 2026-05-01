// filepath: components/CircuitDecoration.tsx

'use client';

/**
 * Decorative SVG circuit-board pattern for the cyberpunk aesthetic.
 * Positioned as a subtle background element in the top-right corner.
 */
export function CircuitDecoration() {
  return (
    <div
      className="absolute top-0 right-0 w-80 h-80 pointer-events-none overflow-hidden opacity-40"
      aria-hidden="true"
    >
      <svg
        width="320"
        height="320"
        viewBox="0 0 320 320"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Main circuit lines */}
        <path
          d="M320 20 L260 20 L260 60 L200 60 L200 100"
          stroke="#00d9b8"
          strokeWidth="1"
          strokeOpacity="0.3"
        />
        <path
          d="M320 80 L280 80 L280 120 L240 120 L240 160 L200 160"
          stroke="#00d9b8"
          strokeWidth="1"
          strokeOpacity="0.2"
        />
        <path
          d="M320 140 L300 140 L300 180 L260 180"
          stroke="#00d9b8"
          strokeWidth="1"
          strokeOpacity="0.25"
        />
        <path
          d="M260 60 L260 120"
          stroke="#00d9b8"
          strokeWidth="1"
          strokeOpacity="0.15"
        />
        <path
          d="M200 100 L160 100 L160 140 L120 140"
          stroke="#00d9b8"
          strokeWidth="1"
          strokeOpacity="0.2"
        />
        <path
          d="M240 160 L240 200 L200 200 L200 240"
          stroke="#00d9b8"
          strokeWidth="1"
          strokeOpacity="0.15"
        />
        <path
          d="M320 220 L280 220 L280 260 L240 260"
          stroke="#00d9b8"
          strokeWidth="1"
          strokeOpacity="0.1"
        />

        {/* Branch lines */}
        <path
          d="M260 20 L260 0"
          stroke="#00d9b8"
          strokeWidth="1"
          strokeOpacity="0.2"
        />
        <path
          d="M200 60 L160 60 L160 20"
          stroke="#00d9b8"
          strokeWidth="1"
          strokeOpacity="0.15"
        />
        <path
          d="M300 180 L300 220"
          stroke="#00d9b8"
          strokeWidth="1"
          strokeOpacity="0.1"
        />

        {/* Glowing junction nodes */}
        <circle className="circuit-node" cx="260" cy="20" r="3" fill="#00d9b8" />
        <circle className="circuit-node" cx="260" cy="60" r="3" fill="#00d9b8" />
        <circle className="circuit-node" cx="200" cy="60" r="2.5" fill="#00d9b8" />
        <circle className="circuit-node" cx="200" cy="100" r="3" fill="#00d9b8" />
        <circle className="circuit-node" cx="280" cy="80" r="2" fill="#00d9b8" />
        <circle className="circuit-node" cx="280" cy="120" r="2.5" fill="#00d9b8" />
        <circle className="circuit-node" cx="240" cy="120" r="2" fill="#00d9b8" />
        <circle className="circuit-node" cx="240" cy="160" r="3" fill="#00d9b8" />
        <circle className="circuit-node" cx="200" cy="160" r="2.5" fill="#00d9b8" />
        <circle className="circuit-node" cx="300" cy="140" r="2" fill="#00d9b8" />
        <circle className="circuit-node" cx="300" cy="180" r="3" fill="#00d9b8" />
        <circle className="circuit-node" cx="260" cy="180" r="2.5" fill="#00d9b8" />
        <circle className="circuit-node" cx="160" cy="100" r="2" fill="#00d9b8" />
        <circle className="circuit-node" cx="160" cy="140" r="2.5" fill="#00d9b8" />
        <circle className="circuit-node" cx="120" cy="140" r="2" fill="#00d9b8" />
        <circle className="circuit-node" cx="200" cy="200" r="2" fill="#00d9b8" />
        <circle className="circuit-node" cx="200" cy="240" r="2.5" fill="#00d9b8" />
        <circle className="circuit-node" cx="240" cy="260" r="2" fill="#00d9b8" />

        {/* Larger accent nodes */}
        <circle cx="260" cy="60" r="6" fill="none" stroke="#00d9b8" strokeWidth="1" strokeOpacity="0.2" />
        <circle cx="200" cy="100" r="6" fill="none" stroke="#00d9b8" strokeWidth="1" strokeOpacity="0.15" />
        <circle cx="300" cy="180" r="6" fill="none" stroke="#00d9b8" strokeWidth="1" strokeOpacity="0.2" />
      </svg>
    </div>
  );
}
