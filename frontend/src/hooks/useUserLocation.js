import { useState, useEffect, useCallback } from "react";

export function useUserLocation({ watch = true } = {}) {
  const [location, setLocation] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  const onSuccess = useCallback((pos) => {
    setLocation({
      lat: pos.coords.latitude,
      lng: pos.coords.longitude,
      accuracy: pos.coords.accuracy,
      updatedAt: Date.now(),
    });
    setError(null);
    setLoading(false);
  }, []);

  const onError = useCallback((err) => {
    setError(err.message || "Could not get your location");
    setLoading(false);
  }, []);

  const refresh = useCallback(() => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported on this device");
      setLoading(false);
      return;
    }
    setLoading(true);
    navigator.geolocation.getCurrentPosition(onSuccess, onError, {
      enableHighAccuracy: true,
      timeout: 12000,
      maximumAge: 0,
    });
  }, [onSuccess, onError]);

  useEffect(() => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported on this device");
      setLoading(false);
      return;
    }

    if (watch) {
      const watchId = navigator.geolocation.watchPosition(onSuccess, onError, {
        enableHighAccuracy: true,
        maximumAge: 5000,
        timeout: 15000,
      });
      return () => navigator.geolocation.clearWatch(watchId);
    }

    refresh();
  }, [watch, onSuccess, onError, refresh]);

  return { location, error, loading, refresh };
}
