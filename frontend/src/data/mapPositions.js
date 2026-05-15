import { MAKATI_SPOTS } from "./spots.js";

/** Approximate lat/lng anchors for Makati neighborhoods. */
export const NEIGHBORHOOD_ZONES = {
  "Ayala Center": { lat: 14.5512, lng: 121.0268, label: "Ayala Center" },
  "Makati CBD": { lat: 14.5568, lng: 121.0212, label: "CBD" },
  "Ayala Triangle": { lat: 14.5572, lng: 121.0258, label: "Ayala Triangle" },
  Rockwell: { lat: 14.5642, lng: 121.0375, label: "Rockwell" },
  "Salcedo Village": { lat: 14.5595, lng: 121.0242, label: "Salcedo" },
  "Legazpi Village": { lat: 14.5538, lng: 121.0188, label: "Legazpi" },
  Poblacion: { lat: 14.5648, lng: 121.0302, label: "Poblacion" },
  "Bel-Air / Poblacion": { lat: 14.5625, lng: 121.0285, label: "Bel-Air" },
  "Salcedo Village / Poblacion": { lat: 14.561, lng: 121.0265, label: "Salcedo" },
  Guadalupe: { lat: 14.5668, lng: 121.0445, label: "Guadalupe" },
  Circuit: { lat: 14.5755, lng: 121.0145, label: "Circuit" },
  "Century City": { lat: 14.5708, lng: 121.0278, label: "Century City" },
  Makati: { lat: 14.5547, lng: 121.0244, label: "Makati" },
};

export const MAKATI_CENTER = [14.5547, 121.0244];

const ZONE_FALLBACK_ORDER = [
  "Poblacion",
  "Salcedo Village",
  "Ayala Center",
  "Makati CBD",
  "Makati",
];

function zoneForNeighborhood(neighborhood) {
  if (!neighborhood) return NEIGHBORHOOD_ZONES.Makati;
  if (NEIGHBORHOOD_ZONES[neighborhood]) return NEIGHBORHOOD_ZONES[neighborhood];

  const key = Object.keys(NEIGHBORHOOD_ZONES).find((z) =>
    neighborhood.toLowerCase().includes(z.toLowerCase().split(" / ")[0])
  );
  if (key) return NEIGHBORHOOD_ZONES[key];

  for (const fallback of ZONE_FALLBACK_ORDER) {
    if (neighborhood.toLowerCase().includes(fallback.toLowerCase())) {
      return NEIGHBORHOOD_ZONES[fallback];
    }
  }
  return NEIGHBORHOOD_ZONES.Makati;
}

function hashOffset(id) {
  const hash = [...id].reduce((a, c) => a + c.charCodeAt(0), 0);
  const angle = ((hash % 360) * Math.PI) / 180;
  const r = 0.002 + (hash % 3) * 0.0008;
  return {
    dlat: Math.cos(angle) * r,
    dlng: Math.sin(angle) * r,
  };
}

export function getLatLng(spot) {
  const zone = zoneForNeighborhood(spot?.neighborhood);
  const { dlat, dlng } = hashOffset(spot?.id || spot?.name || "default");
  return {
    lat: zone.lat + dlat,
    lng: zone.lng + dlng,
    zone: zone.label,
  };
}

export function matchSpotByName(name) {
  if (!name) return null;
  const lower = name.toLowerCase().trim();
  return (
    MAKATI_SPOTS.find((s) => s.name.toLowerCase() === lower) ||
    MAKATI_SPOTS.find(
      (s) =>
        lower.includes(s.name.toLowerCase()) ||
        s.name.toLowerCase().includes(lower)
    ) ||
    null
  );
}

export function spotsFromItinerary(itinerary = []) {
  return itinerary.map((stop, order) => {
    const spot = matchSpotByName(stop.spot);
    if (!spot) {
      return {
        id: `stop-${order}`,
        name: stop.spot,
        neighborhood: "Makati",
        type: stop.type,
        order,
      };
    }
    return { ...spot, order, type: stop.type || spot.type };
  });
}

export function neighborhoodCenter(neighborhood) {
  const zone = zoneForNeighborhood(neighborhood);
  return [zone.lat, zone.lng];
}
