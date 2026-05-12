// Simplified low-poly world map. Single muted fill; not geographically perfect
// but recognizable as continents for the prayer-map background.

export function WorldMap({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 60"
      preserveAspectRatio="xMidYMid meet"
      className={className}
      aria-hidden
    >
      <g fill="currentColor" fillRule="evenodd">
        {/* North America */}
        <path d="M8 14 L18 11 L26 12 L30 18 L28 24 L22 28 L18 32 L14 30 L10 26 L6 20 Z" />
        <path d="M14 32 L20 34 L22 38 L18 42 L14 40 Z" />
        {/* Central America */}
        <path d="M22 30 L26 32 L28 36 L26 40 L24 38 L22 34 Z" />
        {/* South America */}
        <path d="M28 40 L33 38 L36 44 L34 52 L30 58 L27 54 L26 48 Z" />
        {/* Greenland */}
        <path d="M36 8 L42 7 L44 12 L40 16 L36 14 Z" />
        {/* Europe */}
        <path d="M44 18 L50 16 L54 20 L52 24 L48 26 L44 24 Z" />
        {/* Africa */}
        <path d="M46 28 L54 28 L58 34 L56 44 L52 52 L48 50 L46 42 L44 34 Z" />
        {/* Middle East */}
        <path d="M56 24 L62 24 L64 30 L60 32 L56 30 Z" />
        {/* Asia */}
        <path d="M54 14 L66 12 L78 14 L84 18 L82 24 L74 26 L68 24 L62 22 L56 20 Z" />
        <path d="M66 24 L74 26 L72 32 L68 32 Z" />
        {/* India */}
        <path d="M66 30 L70 30 L70 38 L66 36 Z" />
        {/* Southeast Asia */}
        <path d="M74 32 L80 32 L82 36 L78 40 L74 36 Z" />
        {/* Indonesia / Philippines dots */}
        <path d="M78 42 L82 41 L84 44 L80 46 Z" />
        <path d="M76 38 L78 38 L79 40 L77 40 Z" />
        {/* Australia */}
        <path d="M80 50 L88 48 L92 52 L90 58 L84 60 L80 56 Z" />
        {/* NZ */}
        <path d="M92 58 L94 58 L94 60 L92 60 Z" />
        {/* UK */}
        <path d="M42 18 L44 18 L44 22 L42 22 Z" />
        {/* Japan */}
        <path d="M84 22 L86 22 L86 26 L84 26 Z" />
      </g>
    </svg>
  );
}
