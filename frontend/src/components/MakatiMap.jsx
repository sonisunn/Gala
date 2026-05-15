import { useEffect, useState, useMemo } from "react";
import { MapContainer, TileLayer, Marker, Popup, Polyline, Circle, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import {
  MAKATI_CENTER,
  DEFAULT_ZOOM,
  coordsForNeighborhood,
} from "../data/mapCoords.js";
import { getTransportMode } from "../data/transportModes.js";
import { fetchRouteLegs } from "../utils/fetchStreetRoute.js";

const LIGHT_TILES =
  "https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png";

function stopIcon(num, total) {
  const isStart = num === 1;
  const isEnd = num === total && total > 1;
  const cls = isStart ? "gala-map-pin--start" : isEnd ? "gala-map-pin--end" : "gala-map-pin--stop";

  return L.divIcon({
    className: "gala-marker-icon",
    html: `<div class="gala-map-pin ${cls}">${num}</div>`,
    iconSize: [40, 40],
    iconAnchor: [20, 20],
    popupAnchor: [0, -22],
  });
}

function userLocationIcon() {
  return L.divIcon({
    className: "gala-marker-icon",
    html: `<div class="gala-map-pin gala-map-pin--you"><span class="gala-map-pin-pulse"></span></div>`,
    iconSize: [44, 44],
    iconAnchor: [22, 22],
    popupAnchor: [0, -24],
  });
}

function areaIcon() {
  return L.divIcon({
    className: "gala-marker-icon",
    html: `<div class="gala-map-pin gala-map-pin--area"></div>`,
    iconSize: [28, 28],
    iconAnchor: [14, 14],
    popupAnchor: [0, -14],
  });
}

function FitBounds({ markers, allPositions, userLocation }) {
  const map = useMap();

  useEffect(() => {
    let points =
      allPositions?.length > 1
        ? allPositions
        : markers?.length
          ? markers.map((m) => [m.lat, m.lng])
          : [];

    if (userLocation) {
      points = [[userLocation.lat, userLocation.lng], ...points];
    }

    if (!points.length) {
      map.setView(MAKATI_CENTER, DEFAULT_ZOOM);
      return;
    }
    if (points.length === 1) {
      map.setView(points[0], 15);
      return;
    }
    map.fitBounds(points, { padding: [56, 56], maxZoom: 16 });
  }, [map, markers, allPositions, userLocation]);

  return null;
}

function UserLocationLayer({ userLocation }) {
  if (!userLocation) return null;

  const radius = Math.min(Math.max((userLocation.accuracy ?? 40) * 0.5, 20), 120);

  return (
    <>
      <Circle
        center={[userLocation.lat, userLocation.lng]}
        radius={radius}
        pathOptions={{
          color: "#2563eb",
          fillColor: "#3b82f6",
          fillOpacity: 0.15,
          weight: 2,
        }}
      />
      <Marker position={[userLocation.lat, userLocation.lng]} icon={userLocationIcon()}>
        <Popup>
          <div className="gala-popup-inner">
            <span className="gala-popup-stop">You are here</span>
            <p className="gala-popup-title">Live location</p>
            {userLocation.accuracy && (
              <p className="gala-popup-time">±{Math.round(userLocation.accuracy)} m accuracy</p>
            )}
          </div>
        </Popup>
      </Marker>
    </>
  );
}

function SakayRouteLegs({ markers, userLocation, transportMode, onLegsChange }) {
  const [legs, setLegs] = useState([]);
  const markerKey = [
    userLocation ? `${userLocation.lat},${userLocation.lng}` : "",
    transportMode,
    ...markers.map((m) => `${m.lat},${m.lng}`),
  ].join("|");

  const routeColor = getTransportMode(transportMode).color;

  useEffect(() => {
    if (!markers?.length) {
      setLegs([]);
      onLegsChange?.([]);
      return;
    }

    const needsRoute = markers.length > 1 || userLocation;
    if (!needsRoute) {
      setLegs([]);
      onLegsChange?.([]);
      return;
    }

    let cancelled = false;
    setLegs([]);
    onLegsChange?.([], true);

    fetchRouteLegs(markers, { userLocation, transportMode }).then((result) => {
      if (!cancelled) {
        setLegs(result);
        onLegsChange?.(result, false);
      }
    });

    return () => {
      cancelled = true;
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [markerKey]);

  const allPositions = legs.flatMap((leg) => leg.positions);

  return (
    <>
      {legs.map((leg) => (
        <SakayLegLine key={leg.legIndex} positions={leg.positions} color={routeColor} />
      ))}
      <FitBounds markers={markers} allPositions={allPositions} userLocation={userLocation} />
    </>
  );
}

function SakayLegLine({ positions, color = "#1E88E5" }) {
  if (!positions?.length) return null;

  return (
    <>
      <Polyline
        positions={positions}
        pathOptions={{
          color: "#ffffff",
          weight: 9,
          opacity: 0.95,
          lineCap: "round",
          lineJoin: "round",
        }}
      />
      <Polyline
        positions={positions}
        pathOptions={{
          color,
          weight: 6,
          opacity: 1,
          lineCap: "round",
          lineJoin: "round",
        }}
      />
    </>
  );
}

export default function MakatiMap({
  markers = [],
  route = false,
  neighborhood,
  compact = false,
  large = false,
  className = "",
  userLocation,
  transportMode = "walk",
  onLegsChange,
}) {
  const displayMarkers = useMemo(() => {
    if (markers.length) return markers;
    if (neighborhood) {
      const [lat, lng] = coordsForNeighborhood(neighborhood);
      return [{ lat, lng, label: neighborhood }];
    }
    return [];
  }, [markers, neighborhood]);

  const routeMarkers = route
    ? displayMarkers.filter((m) => m.index != null)
    : displayMarkers;

  const total = routeMarkers.length;
  const mode = getTransportMode(transportMode);

  const height = large
    ? "h-[420px] sm:h-[480px] lg:h-[min(520px,calc(100vh-7rem))]"
    : compact
      ? "h-[260px] sm:h-[300px]"
      : "h-[360px] sm:h-[400px]";

  const showRoute =
    route && (routeMarkers.length > 1 || (userLocation && routeMarkers.length >= 1));

  return (
    <div
      className={`relative ${height} rounded-2xl overflow-hidden border border-slate-200 shadow-lg bg-slate-100 ${className}`}
    >
      <MapContainer
        center={userLocation ? [userLocation.lat, userLocation.lng] : MAKATI_CENTER}
        zoom={DEFAULT_ZOOM}
        scrollWheelZoom={true}
        className="h-full w-full z-0"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> · CARTO'
          url={LIGHT_TILES}
        />

        <UserLocationLayer userLocation={userLocation} />

        {!showRoute && (
          <FitBounds
            markers={displayMarkers}
            allPositions={null}
            userLocation={userLocation}
          />
        )}

        {displayMarkers.map((m, i) => (
          <Marker
            key={`${m.label}-${m.index ?? i}`}
            position={[m.lat, m.lng]}
            icon={
              m.index != null && route
                ? stopIcon(m.index, total)
                : m.index != null
                  ? stopIcon(m.index, total || displayMarkers.length)
                  : areaIcon()
            }
          >
            <Popup>
              <div className="gala-popup-inner">
                {m.index != null && (
                  <span className="gala-popup-stop">
                    {m.index === 1 ? "Start" : m.index === total ? "End" : `Stop ${m.index}`}
                  </span>
                )}
                <p className="gala-popup-title">{m.label}</p>
                {m.time && <p className="gala-popup-time">{m.time}</p>}
              </div>
            </Popup>
          </Marker>
        ))}

        {showRoute && (
          <SakayRouteLegs
            markers={routeMarkers}
            userLocation={userLocation}
            transportMode={transportMode}
            onLegsChange={onLegsChange}
          />
        )}
      </MapContainer>

      {userLocation && (
        <div className="absolute bottom-3 left-3 z-[1000] flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/95 border border-slate-200 shadow text-[10px] font-medium text-slate-600">
          <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
          Live location on
          <span className="text-slate-400">·</span>
          <span>{mode.icon} {mode.label}</span>
        </div>
      )}
    </div>
  );
}
