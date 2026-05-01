// filepath: components/ComingSoon.tsx

'use client';

/**
 * "Coming Soon" placeholder component for the Before/After tab.
 * Shows a centered card with a construction icon and pulsing border.
 */
export function ComingSoon() {
  return (
    <div className="flex items-center justify-center min-h-[300px] p-6">
      <div className="coming-soon-card text-center p-8 rounded-xl border-2 border-[#2a2d3e] bg-[#1a1d27]/50 max-w-md">
        {/* Construction icon */}
        <div className="mb-4 flex justify-center">
          <svg
            width="48"
            height="48"
            viewBox="0 0 48 48"
            fill="none"
            stroke="#00d9b8"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="opacity-60"
          >
            {/* Wrench */}
            <path d="M14 34L28 20" />
            <path d="M32 8C29 5 24 5 21 8L28 15L32 8Z" />
            <path d="M14 34C12 36 12 39 14 41C16 43 19 43 21 41L14 34Z" />
            {/* Gear */}
            <circle cx="34" cy="30" r="5" />
            <circle cx="34" cy="30" r="2" />
            <path d="M34 23V25" />
            <path d="M34 35V37" />
            <path d="M27 30H29" />
            <path d="M39 30H41" />
            <path d="M29 25L30.5 26.5" />
            <path d="M37.5 33.5L39 35" />
            <path d="M39 25L37.5 26.5" />
            <path d="M30.5 33.5L29 35" />
          </svg>
        </div>
        
        <h3 className="text-lg font-semibold text-[#e2e8f0] mb-2">
          Coming Soon
        </h3>
        <p className="text-[#8892a4] text-sm leading-relaxed">
          The Before / After comparison view is currently under development. 
          Stay tuned for an interactive side-by-side view showing how this 
          pattern transforms code architecture.
        </p>
        
        {/* Decorative dots */}
        <div className="flex justify-center gap-2 mt-6">
          <span className="w-1.5 h-1.5 rounded-full bg-[#00d9b8] opacity-40" />
          <span className="w-1.5 h-1.5 rounded-full bg-[#00d9b8] opacity-60" />
          <span className="w-1.5 h-1.5 rounded-full bg-[#00d9b8] opacity-40" />
        </div>
      </div>
    </div>
  );
}
