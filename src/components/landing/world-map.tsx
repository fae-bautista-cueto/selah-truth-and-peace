// Higher-fidelity simplified world map. Uses denser polygon outlines for each
// continent so it reads clearly as Earth in the prayer-map background.
// Single fill controlled by `text-*` on the parent.

export function WorldMap({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1000 500"
      preserveAspectRatio="xMidYMid meet"
      className={className}
      aria-hidden
    >
      <g fill="currentColor" fillRule="evenodd" stroke="currentColor" strokeWidth="0.5">
        {/* North America */}
        <path d="M120 90 L180 80 L240 85 L290 95 L320 110 L335 130 L325 155 L300 175 L275 185 L255 200 L240 220 L220 235 L200 245 L180 250 L165 240 L150 225 L135 205 L120 180 L110 155 L105 125 Z" />
        {/* Alaska */}
        <path d="M75 95 L110 90 L120 110 L100 120 L80 115 Z" />
        {/* Greenland */}
        <path d="M340 65 L390 60 L410 80 L405 110 L385 125 L360 120 L345 100 Z" />
        {/* Central America */}
        <path d="M220 245 L245 248 L260 260 L268 275 L255 285 L240 280 L228 265 Z" />
        {/* South America */}
        <path d="M270 285 L305 280 L330 295 L345 320 L350 350 L340 380 L325 410 L305 435 L285 445 L265 435 L250 410 L245 380 L250 350 L258 320 Z" />
        {/* Caribbean dots */}
        <circle cx="280" cy="252" r="3" />
        <circle cx="295" cy="258" r="3" />
        <circle cx="310" cy="262" r="2.5" />

        {/* Europe (mainland) */}
        <path d="M460 130 L505 122 L545 128 L575 140 L585 158 L570 175 L545 185 L515 188 L490 180 L470 168 L458 150 Z" />
        {/* UK / Ireland */}
        <path d="M440 130 L460 125 L465 145 L450 158 L438 152 Z" />
        {/* Scandinavia */}
        <path d="M495 90 L530 85 L545 105 L535 125 L515 128 L500 115 Z" />
        {/* Iceland */}
        <path d="M425 95 L445 92 L450 105 L435 110 Z" />

        {/* Africa */}
        <path d="M495 200 L540 195 L575 205 L600 225 L615 255 L620 290 L610 325 L590 355 L565 380 L540 390 L515 385 L495 370 L480 345 L470 315 L468 285 L475 255 L485 225 Z" />
        {/* Madagascar */}
        <path d="M625 340 L640 335 L645 360 L635 375 L625 365 Z" />

        {/* Middle East */}
        <path d="M600 200 L640 195 L660 215 L655 240 L635 250 L615 245 L600 225 Z" />

        {/* Asia (large landmass) */}
        <path d="M580 110 L640 100 L710 95 L780 100 L840 115 L880 135 L895 165 L880 195 L850 215 L815 220 L780 215 L745 205 L710 195 L680 185 L650 175 L620 165 L595 150 Z" />
        {/* India / South Asia */}
        <path d="M690 200 L720 195 L740 210 L745 240 L735 270 L720 285 L700 280 L688 260 L685 235 Z" />
        {/* SE Asia mainland */}
        <path d="M770 220 L795 215 L810 235 L800 255 L780 260 L765 245 Z" />
        {/* Indonesia / Philippines (archipelago dots) */}
        <ellipse cx="800" cy="285" rx="18" ry="6" />
        <ellipse cx="830" cy="295" rx="15" ry="5" />
        <ellipse cx="860" cy="280" rx="10" ry="4" />
        <ellipse cx="855" cy="305" rx="8" ry="3.5" />
        <circle cx="870" cy="265" r="4" />
        <circle cx="880" cy="275" r="3.5" />
        {/* Japan */}
        <path d="M885 160 L900 155 L905 175 L895 185 Z" />
        <path d="M880 185 L893 188 L895 200 L883 198 Z" />

        {/* Australia */}
        <path d="M820 360 L880 355 L910 370 L915 395 L895 415 L850 420 L820 410 L808 388 Z" />
        {/* New Zealand */}
        <path d="M935 425 L948 422 L950 438 L940 442 Z" />
        <path d="M945 442 L955 440 L958 455 L948 458 Z" />

        {/* Antarctic hint */}
        <path d="M150 470 L300 472 L500 475 L700 472 L850 470 L850 482 L150 482 Z" opacity="0.5" />
      </g>
    </svg>
  );
}
