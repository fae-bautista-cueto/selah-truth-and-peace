import { useEffect, useState, type ReactNode } from "react";
import { ComposableMap, Geographies, Geography } from "react-simple-maps";
import { geoEqualEarth } from "d3-geo";

// Public-domain Natural Earth countries (50m for detail without bloat)
import worldData from "world-atlas/countries-50m.json";

const WIDTH = 980;
const HEIGHT = 500;

// Match the projection react-simple-maps uses internally so marker pixel
// coords line up with country borders.
const projection = geoEqualEarth()
  .scale(180)
  .translate([WIDTH / 2, HEIGHT / 2]);

export type Projector = (coords: [number, number]) => [number, number] | null;

export function WorldMap({
  className = "",
  markers,
}: {
  className?: string;
  markers?: (project: Projector) => ReactNode;
}) {
  // react-simple-maps + topojson-client touch DOM measurement APIs on mount;
  // gate behind mounted flag so SSR renders an empty shell.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const project: Projector = (coords) => {
    const p = projection(coords);
    return p ? [p[0], p[1]] : null;
  };

  return (
    <div className={`relative ${className}`}>
      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} className="h-full w-full" aria-hidden>
        {mounted && (
          <ComposableMap
            projection="geoEqualEarth"
            projectionConfig={{ scale: 180 }}
            width={WIDTH}
            height={HEIGHT}
            style={{ width: "100%", height: "100%" }}
          >
            <Geographies geography={worldData}>
              {({ geographies }) =>
                geographies.map((geo) => (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    style={{
                      default: {
                        fill: "currentColor",
                        fillOpacity: 0.18,
                        stroke: "currentColor",
                        strokeOpacity: 0.45,
                        strokeWidth: 0.4,
                        outline: "none",
                      },
                      hover: {
                        fill: "currentColor",
                        fillOpacity: 0.22,
                        outline: "none",
                      },
                      pressed: { outline: "none" },
                    }}
                  />
                ))
              }
            </Geographies>
          </ComposableMap>
        )}
      </svg>

      {/* Marker overlay — absolute-positioned with viewBox-mapped percentages */}
      {mounted && markers && (
        <div className="pointer-events-none absolute inset-0">
          <div
            className="relative h-full w-full"
            style={{ aspectRatio: `${WIDTH} / ${HEIGHT}` }}
          >
            {markers(project)}
          </div>
        </div>
      )}
    </div>
  );
}

export const WORLD_MAP_DIMENSIONS = { width: WIDTH, height: HEIGHT };
