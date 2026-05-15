import { useEffect, useMemo } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { getLatLng, MAKATI_CENTER, neighborhoodCenter } from "../data/mapPositions.js";

const STOP_COLORS = ["#2dd4bf", "#38bdf8", "#a78bfa", "#f472b6"];

const DARK_TILES =
  "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png";

function numberedIcon(n, color) {
  return L.divIcon({
    className: "",
    html: `<div class="gala-marker" style="background:${color}">${n}</div>`,
    iconSize: [26, 26],
    iconAnchor: [13, 13],
  });
}

function MapController({ highlightedSpots, selectedNeighborhood, loading }) {
  const map = useMap();

  const positions = useMemo(
    () => highlightedSpots.map((s) => {
      const { lat, lng } = getLatLng(s);
      return [lat, lng];
    }),
    [highlightedSpots]
  );

  useEffect(() => {
    if (positions.length > 0) {
      const bounds = L.latLngBounds(positions);
      map.fitBounds(bounds, { padding: [56, 56], maxZoom: 15, animate: true });
      return;
    }
    if (selectedNeighborhood && selectedNeighborhood !== "Any") {
      const center = neighborhoodCenter(selectedNeighborhood);
      map.setView(center, 14, { animate: true });
      return;
    }
    map.setView(MAKATI_CENTER, 13, { animate: true });
  }, [map, positions, selectedNeighborhood, loading]);

  return null;
}

export default function MakatiMap({
  highlightedSpots = [],
  selectedNeighborhood = "Any",
  loading = false,
}) {
  const markers = highlightedSpots.map((spot, i) => ({
    ...spot,
    ...getLatLng(spot),
    color: STOP_COLORS[i % STOP_COLORS.length],
    num: i + 1,
  }));

  const route = markers.map((m) => [m.lat, m.lng]);

  return (
    <MapContainer
      center={MAKATI_CENTER}
      zoom={13}
      className="h-full w-full z-0"
      zoomControl={false}
      attributionControl={false}
    >
      <TileLayer url={DARK_TILES} />
      <MapController
        highlightedSpots={highlightedSpots}
        selectedNeighborhood={selectedNeighborhood}
        loading={loading}
      />

      {route.length > 1 && (
        <Polyline
          positions={route}
          pathOptions={{
            color: "#2dd4bf",
            weight: 2,
            opacity: 0.65,
            dashArray: "6 8",
          }}
        />
      )}

      {markers.map((m) => (
        <Marker
          key={m.id || m.num}
          position={[m.lat, m.lng]}
          icon={numberedIcon(m.num, m.color)}
        >
          <Popup>
            <strong>{m.name}</strong>
            {m.type && (
              <span style={{ display: "block", fontSize: 11, opacity: 0.7 }}>
                {m.type}
              </span>
            )}
          </Popup>
        </Marker>
      ))}

    </MapContainer>
  );
}
