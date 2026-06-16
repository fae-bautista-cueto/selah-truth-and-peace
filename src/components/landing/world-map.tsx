import { useEffect, useMemo, useState, type ReactNode } from "react";
import { ComposableMap, Geographies, Geography } from "react-simple-maps";
import { geoEqualEarth } from "d3-geo";
import { feature } from "topojson-client";
import type { FeatureCollection } from "geojson";
import type { Topology, GeometryCollection } from "topojson-specification";

// Public-domain Natural Earth countries (50m for detail without bloat)
import worldDataRaw from "world-atlas/countries-50m.json";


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
  // Convert topojson → geojson once. react-simple-maps v3 accepts geojson directly.
  const worldData = useMemo(() => {
    const topo = worldDataRaw as unknown as Topology<{ countries: GeometryCollection }>;
    return feature(topo, topo.objects.countries) as unknown as FeatureCollection;
  }, []);

  // Gate behind mounted flag to avoid SSR hydration mismatches.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);


  const project: Projector = (coords) => {
    const p = projection(coords);
    return p ? [p[0], p[1]] : null;
  };

  return (
    <div className={`relative ${className}`}>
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
                      fillOpacity: 0.22,
                      stroke: "currentColor",
                      strokeOpacity: 0.5,
                      strokeWidth: 0.4,
                      outline: "none",
                    },
                    hover: {
                      fill: "currentColor",
                      fillOpacity: 0.28,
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

      {/* Marker overlay */}
      {mounted && markers && (
        <div className="pointer-events-none absolute inset-0">{markers(project)}</div>
      )}
    </div>

  );
}

export const WORLD_MAP_DIMENSIONS = { width: WIDTH, height: HEIGHT };
