import { MAKATI_SPOTS } from "./spots.js";

/** Makati center — default map view */
export const MAKATI_CENTER = [14.5547, 121.0244];
export const DEFAULT_ZOOM = 14;

/** Approximate neighborhood centroids for map pins */
export const NEIGHBORHOOD_COORDS = {
  Poblacion: [14.5647, 121.031],
  "Ayala Center": [14.5547, 121.0244],
  "Salcedo Village": [14.5598, 121.0265],
  Rockwell: [14.5652, 121.0376],
  "Legazpi Village": [14.5533, 121.0177],
  "Makati CBD": [14.5565, 121.022],
  "Ayala Triangle": [14.5578, 121.0255],
  Guadalupe: [14.5665, 121.0445],
  Circuit: [14.5735, 121.0185],
  "Century City": [14.5705, 121.053],
  Makati: [14.5547, 121.0244],
  "Bel-Air / Poblacion": [14.562, 121.029],
  "Bel-Air": [14.5519, 121.0302],
};

function jitter([lat, lng], index) {
  const n = index + 1;
  return [lat + n * 0.0012, lng + n * 0.0018];
}

export function coordsForNeighborhood(name) {
  if (!name || name === "Any") return MAKATI_CENTER;
  return NEIGHBORHOOD_COORDS[name] ?? MAKATI_CENTER;
}

export function findSpotByName(name) {
  if (!name) return null;
  const lower = name.toLowerCase();
  return (
    MAKATI_SPOTS.find((s) => s.name.toLowerCase() === lower) ??
    MAKATI_SPOTS.find(
      (s) => lower.includes(s.name.toLowerCase()) || s.name.toLowerCase().includes(lower)
    )
  );
}

/** Resolve lat/lng for a spot name (neighborhood centroid + small offset) */
export function coordsForSpotName(name, index = 0) {
  const spot = findSpotByName(name);
  const base = coordsForNeighborhood(spot?.neighborhood ?? "Makati");
  return jitter(base, index);
}

/** All neighborhood markers for explore view */
export function neighborhoodMarkers() {
  return Object.entries(NEIGHBORHOOD_COORDS)
    .filter(([name]) => !["Makati", "Bel-Air"].includes(name))
    .map(([name, coords]) => ({ name, lat: coords[0], lng: coords[1] }));
}

/** Build numbered markers from itinerary stops */
export function markersFromItinerary(itinerary = []) {
  return itinerary.map((stop, i) => {
    const [lat, lng] = coordsForSpotName(stop.spot, i);
    return {
      lat,
      lng,
      label: stop.spot,
      index: i + 1,
      type: stop.type,
      time: stop.time,
    };
  });
}
