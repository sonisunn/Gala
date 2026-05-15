import { useState, useCallback } from "react";
import axios from "axios";
import LandingPage from "./components/landing/LandingPage.jsx";
import { useUserLocation } from "./hooks/useUserLocation.js";

export default function App() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [activePlan, setActivePlan] = useState(null);

  const {
    location: userLocation,
    error: locationError,
    loading: locationLoading,
    refresh: refreshLocation,
  } = useUserLocation({ watch: true });

  const handleSubmit = useCallback(async (form) => {
    setActivePlan(form);
    setLoading(true);
    setError(null);
    setResult(null);

    requestAnimationFrame(() => {
      document.getElementById("results")?.scrollIntoView({ behavior: "smooth" });
    });

    try {
      const { data } = await axios.post("/api/itinerary", form, { timeout: 60000 });
      setResult(data);
    } catch (e) {
      const detail = e?.response?.data?.detail || e.message;
      setError(`Something went wrong: ${detail}`);
    } finally {
      setLoading(false);
    }
  }, []);

  const handleReset = useCallback(() => {
    setResult(null);
    setError(null);
    setActivePlan(null);
    document.getElementById("planner")?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <LandingPage
      onSubmit={handleSubmit}
      loading={loading}
      result={result}
      error={error}
      activePlan={activePlan}
      onReset={handleReset}
      userLocation={userLocation}
      locationError={locationError}
      locationLoading={locationLoading}
      onRefreshLocation={refreshLocation}
    />
  );
}
