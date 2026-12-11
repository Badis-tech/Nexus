import type { Zone } from "./zones";

// Wikimedia's own static-map renderer: free, no API key, the same service
// that draws the little maps on Wikipedia articles. It does not draw
// markers itself, so pins below are placed with plain CSS instead.
export function zoneMapUrl(zone: Zone, width: number, height: number) {
  return `https://maps.wikimedia.org/img/osm-intl,${zone.zoom},${zone.lat},${zone.lng},${width}x${height}.png`;
}

// Standard Web Mercator pixel projection (the same one every OSM-style tile
// map uses), so a job's lat/lng lands at the right spot on the capture.
function project(lat: number, lng: number, zoom: number) {
  const scale = 256 * 2 ** zoom;
  const x = ((lng + 180) / 360) * scale;
  const sinLat = Math.sin((lat * Math.PI) / 180);
  const y = (0.5 - Math.log((1 + sinLat) / (1 - sinLat)) / (4 * Math.PI)) * scale;
  return { x, y };
}

// Where a job's pin sits on the capture, as a percentage of its width/height
// (so it still lines up if the image is scaled by CSS).
export function pinPosition(zone: Zone, job: { lat: number; lng: number }, width: number, height: number) {
  const center = project(zone.lat, zone.lng, zone.zoom);
  const point = project(job.lat, job.lng, zone.zoom);
  return {
    left: ((width / 2 + (point.x - center.x)) / width) * 100,
    top: ((height / 2 + (point.y - center.y)) / height) * 100,
  };
}
