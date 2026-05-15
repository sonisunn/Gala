import { getTransportMode } from "../data/transportModes.js";

function haversineM(from, to) {
  const R = 6371000;
  const toRad = (d) => (d * Math.PI) / 180;
  const dLat = toRad(to.lat - from.lat);
  const dLng = toRad(to.lng - from.lng);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(from.lat)) * Math.cos(toRad(to.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}

function normalizeLeg(durationSec, distanceM, speedMps, maxSpeedKmh = 6) {
  if (distanceM <= 0) {
    return { duration: durationSec, distance: distanceM };
  }

  const fromDistance = distanceM / speedMps;

  if (durationSec <= 0) {
    return { duration: fromDistance, distance: distanceM };
  }

  const speedKmh = distanceM / 1000 / (durationSec / 3600);
  if (speedKmh > maxSpeedKmh) {
    return { duration: fromDistance, distance: distanceM };
  }

  return { duration: Math.max(durationSec, fromDistance * 0.9), distance: distanceM };
}

async function osrmLeg(from, to, transportId) {
  const mode = getTransportMode(transportId);
  const profile = mode.osrm;
  const url = `https://router.project-osrm.org/route/v1/${profile}/${from.lng},${from.lat};${to.lng},${to.lat}?overview=full&geometries=geojson`;

  const maxSpeedKmh = profile === "driving" ? 60 : 6;

  try {
    const res = await fetch(url);
    const data = await res.json();
    if (data.code !== "Ok" || !data.routes?.[0]) {
      return fallbackLeg(from, to, mode.speedMps);
    }
    const route = data.routes[0];
    const leg = route.legs?.[0];
    const positions =
      route.geometry?.coordinates?.map(([lng, lat]) => [lat, lng]) ?? [
        [from.lat, from.lng],
        [to.lat, to.lng],
      ];

    const rawDistance = leg?.distance ?? route.distance ?? 0;
    const rawDuration = leg?.duration ?? route.duration ?? 0;
    const { duration, distance } = normalizeLeg(
      rawDuration,
      rawDistance,
      mode.speedMps,
      maxSpeedKmh
    );

    return { positions, duration, distance, mode };
  } catch {
    return fallbackLeg(from, to, mode.speedMps);
  }
}

function fallbackLeg(from, to, speedMps) {
  const straight = haversineM(from, to);
  const distance = straight * (speedMps > 3 ? 1.25 : 1.35);
  const duration = distance / speedMps;
  return { positions: [[from.lat, from.lng], [to.lat, to.lng]], duration, distance };
}

/** Leg-by-leg routes; optionally starts from user's live location */
export async function fetchRouteLegs(markers, { userLocation, transportMode = "walk" } = {}) {
  if (!markers?.length) return [];

  const chain = userLocation
    ? [
        { lat: userLocation.lat, lng: userLocation.lng, label: "Your location", isUser: true },
        ...markers,
      ]
    : [...markers];

  if (chain.length < 2) return [];

  const legs = [];
  for (let i = 0; i < chain.length - 1; i++) {
    const from = chain[i];
    const to = chain[i + 1];
    const result = await osrmLeg(from, to, transportMode);
    legs.push({
      legIndex: i + 1,
      from,
      to,
      transportMode,
      ...result,
    });
  }
  return legs;
}

export function formatLeg(durationSec, distanceM, transportMode = "walk") {
  const mode = getTransportMode(transportMode);
  const metersPerMin = mode.speedMps * 60;

  let mins;
  if (distanceM > 0) {
    mins = Math.max(1, Math.round(distanceM / metersPerMin));
  } else {
    mins = Math.max(1, Math.round(durationSec / 60));
  }

  const km =
    distanceM >= 1000
      ? `${(distanceM / 1000).toFixed(1)} km`
      : distanceM > 0
        ? `${Math.round(distanceM)} m`
        : "";

  const verb =
    transportMode === "walk"
      ? "walk"
      : transportMode === "grab"
        ? "ride"
        : transportMode === "jeepney"
          ? "jeep"
          : transportMode === "mrt"
            ? "metro"
            : transportMode === "tricycle"
              ? "trike"
              : "go";

  if (km) return `${mins} min ${verb} · ${km}`;
  return `${mins} min ${verb}`;
}
