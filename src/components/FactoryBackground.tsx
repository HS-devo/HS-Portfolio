import { motion, useReducedMotion } from 'motion/react';

/**
 * FactoryBackground Component
 * Renders an industrial-themed SVG background for the Data Pipeline section.
 * Respects prefers-reduced-motion.
 */
export function FactoryBackground() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      className="absolute inset-0 z-0 pointer-events-none overflow-hidden flex items-center justify-center opacity-40"
      aria-hidden="true"
    >
      <svg viewBox="0 0 1200 800" className="w-full h-full max-w-full" preserveAspectRatio="xMidYMid meet">
        {/* Voxel Grid Floor */}
        <g opacity="0.03">
          {Array.from({ length: 60 }).map((_, i) => (
            <path key={`v-grid-${i}`} d={`M ${i * 20} 0 L ${i * 20} 800`} stroke="white" strokeWidth="0.5" />
          ))}
          {Array.from({ length: 40 }).map((_, i) => (
            <path key={`h-grid-${i}`} d={`M 0 ${i * 20} L 1200 ${i * 20}`} stroke="white" strokeWidth="0.5" />
          ))}
        </g>

        {/* TOP ASSEMBLY LINE */}
        <g transform="translate(0, 50)">
          <rect width="1200" height="10" fill="#222" stroke="black" strokeWidth="2" />
          {[100, 300, 500, 700, 900, 1100].map((x, i) => (
            <g key={`station-top-${i}`} transform={`translate(${x}, 0)`}>
              <rect x="-40" y="0" width="80" height="40" fill="#2a2a3a" stroke="black" strokeWidth="2" />
              <g transform="translate(0, 40)">
                <rect x="-5" y="0" width="10" height="30" fill="#555" stroke="black" strokeWidth="1">
                  {!prefersReducedMotion && (
                    <animateTransform
                      attributeName="transform"
                      type="rotate"
                      values="-20;20;-20"
                      dur={`${3 + i}s`}
                      repeatCount="indefinite"
                    />
                  )}
                </rect>
                <rect x="-15" y="30" width="30" height="10" fill="var(--accent-blue)" stroke="black" strokeWidth="1" />
              </g>
              {!prefersReducedMotion && (
                <circle r="2" fill="white">
                  <animate attributeName="opacity" values="0;1;0" dur="0.2s" repeatCount="indefinite" begin={`${i * 0.5}s`} />
                  <animate attributeName="cy" values="70;75" dur="0.2s" repeatCount="indefinite" />
                  <animate attributeName="cx" values="-2;2" dur="0.1s" repeatCount="indefinite" />
                </circle>
              )}
            </g>
          ))}
        </g>

        {/* BOTTOM ASSEMBLY LINE */}
        <g transform="translate(0, 650)">
          <rect width="1200" height="15" fill="#1a1a1a" stroke="black" strokeWidth="2" />
          {Array.from({ length: 8 }).map((_, i) => (
            <motion.g
              key={`chassis-${i}`}
              initial={{ x: i * 160 }}
              animate={prefersReducedMotion ? undefined : { x: [-100, 1300] }}
              transition={
                prefersReducedMotion
                  ? undefined
                  : { duration: 25, repeat: Infinity, ease: 'linear', delay: i * 4 }
              }
            >
              <rect width="60" height="30" fill="#333" stroke="black" strokeWidth="2" />
              <rect x="10" y="-10" width="40" height="10" fill="var(--accent-orange)" opacity="0.6" />
              <circle cx="15" cy="30" r="5" fill="black" />
              <circle cx="45" cy="30" r="5" fill="black" />
            </motion.g>
          ))}
        </g>

        {/* SIDE CONSOLES */}
        <g transform="translate(40, 180)">
          <rect width="100" height="160" fill="#1e1e2a" stroke="black" strokeWidth="4" />
          <path d="M 0 0 L 20 -20 L 120 -20 L 100 0 Z" fill="#2e2e3a" stroke="black" strokeWidth="2" />
          <path d="M 100 0 L 120 -20 L 120 140 L 100 160 Z" fill="#0e0e1a" stroke="black" strokeWidth="2" />
          <rect x="10" y="10" width="80" height="40" fill="#000" stroke="#333" strokeWidth="2" />
          <rect x="15" y="15" width="70" height="30" fill="var(--accent-blue)" opacity="0.2">
            {!prefersReducedMotion && (
              <animate attributeName="opacity" values="0.1;0.3;0.1" dur="3s" repeatCount="indefinite" />
            )}
          </rect>
          {[0, 1, 2].map((i) => (
            <circle
              key={`light-l-${i}`}
              cx={20 + i * 30}
              cy="65"
              r="4"
              fill={i === 0 ? 'var(--accent-orange)' : 'var(--accent-blue)'}
            >
              {!prefersReducedMotion && (
                <animate attributeName="opacity" values="1;0.2;1" dur={`${1 + i * 0.5}s`} repeatCount="indefinite" />
              )}
            </circle>
          ))}
          <text x="10" y="145" fill="var(--accent-blue)" fontSize="8" fontFamily="monospace" fontWeight="bold">
            SYS_L_ACTIVE
          </text>
        </g>

        <g transform="translate(1060, 180)">
          <rect width="100" height="160" fill="#1e1e2a" stroke="black" strokeWidth="4" />
          <path d="M 0 0 L 20 -20 L 120 -20 L 100 0 Z" fill="#2e2e3a" stroke="black" strokeWidth="2" />
          <path d="M 100 0 L 120 -20 L 120 140 L 100 160 Z" fill="#0e0e1a" stroke="black" strokeWidth="2" />
          <circle cx="50" cy="40" r="25" fill="#111" stroke="#333" strokeWidth="2" />
          <line x1="50" y1="40" x2="50" y2="20" stroke="var(--accent-orange)" strokeWidth="2">
            {!prefersReducedMotion && (
              <animateTransform
                attributeName="transform"
                type="rotate"
                from="0 50 40"
                to="180 50 40"
                dur="5s"
                repeatCount="indefinite"
              />
            )}
          </line>
          <text x="10" y="145" fill="var(--accent-orange)" fontSize="8" fontFamily="monospace" fontWeight="bold">
            SYS_R_SYNC
          </text>
        </g>

        {/* DATA FLOW DECORATIONS */}
        {!prefersReducedMotion && (
          <g opacity="0.3">
            {[150, 400, 650, 900].map((x, i) => (
              <rect key={`v-data-${i}`} x={x} width="2" height="150" fill="var(--accent-blue)">
                <animate attributeName="y" values="-150; 800" dur={`${10 + i}s`} repeatCount="indefinite" />
              </rect>
            ))}
          </g>
        )}
      </svg>
    </div>
  );
}
