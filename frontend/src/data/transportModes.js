export const TRANSPORT_MODES = [
  { id: "walk", label: "Walk", icon: "🚶", osrm: "foot", speedMps: 1.35, color: "#1E88E5" },
  { id: "jeepney", label: "Jeepney", icon: "🚌", osrm: "driving", speedMps: 7, color: "#F57C00" },
  { id: "grab", label: "Grab / Taxi", icon: "🚗", osrm: "driving", speedMps: 6.5, color: "#43A047" },
  { id: "mrt", label: "MRT / Metro", icon: "🚇", osrm: "foot", speedMps: 2.2, color: "#7B1FA2" },
  { id: "tricycle", label: "Tricycle", icon: "🛺", osrm: "driving", speedMps: 5, color: "#00897B" },
];

export function getTransportMode(id) {
  return TRANSPORT_MODES.find((m) => m.id === id) ?? TRANSPORT_MODES[0];
}
