// filepath: components/HomeButton.tsx

import Link from 'next/link';

/**
 * Home button component for the top-left corner of pattern pages.
 * Uses an SVG house icon with cyberpunk hover glow.
 */
export function HomeButton() {
  return (
    <Link href="/" className="home-btn" aria-label="Back to home page">
      <svg
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M2 8L8 2L14 8" />
        <path d="M4 7V13H6.5V10H9.5V13H12V7" />
      </svg>
      <span>Home</span>
    </Link>
  );
}
