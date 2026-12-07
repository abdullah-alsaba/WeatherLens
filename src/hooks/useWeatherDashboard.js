"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  fetchPopularCitiesForLocation,
  fetchWeatherByCity,
  fetchWeatherByCoords,
  getCountryDisplayName,
  searchCitySuggestions,
} from "@/services/weatherService";
import { DEFAULT_POPULAR_CITIES } from "@/components/PopularCitiesCard";
import { DEFAULT_FORECAST } from "@/components/ForecastCard";
import {
  DEFAULT_ATMOSPHERE_DETAILS,
  DEFAULT_HOURLY_SUMMARY,
} from "@/components/SummaryChartCard";

const INITIAL_BUNDLE = {
  current: {
    city: "Mumbai",
    country: "IN",
    conditionLabel: "Heavy Rain",
    conditionType: "heavy-rain",
    temperature: 24,
    unit: "C",
    windUnit: "km/h",
    humidity: 73,
    rainChance: 92,
    windSpeed: 6,
    uvIndex: 3,
    lat: 19.07,
    lon: 72.88,
  },
  hourly: DEFAULT_HOURLY_SUMMARY,
  forecast: DEFAULT_FORECAST,
  details: DEFAULT_ATMOSPHERE_DETAILS,
};

export function useWeatherDashboard(initialCity = "Mumbai") {
  const [units, setUnits] = useState("metric");
  const [weatherBundle, setWeatherBundle] = useState(INITIAL_BUNDLE);
  const [popularCities, setPopularCities] = useState(DEFAULT_POPULAR_CITIES);
  const [isLoading, setIsLoading] = useState(true);
  const [isPopularLoading, setIsPopularLoading] = useState(true);
  const [hasLoadedOnce, setHasLoadedOnce] = useState(false);
  const [isLocating, setIsLocating] = useState(false);
  const [error, setError] = useState(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [isSearchingSuggestions, setIsSearchingSuggestions] = useState(false);

  const activeRequestRef = useRef(null);
  const popularRequestRef = useRef(null);
  const lastPopularKeyRef = useRef("");
  const lastTargetRef = useRef({ type: "city", city: initialCity });

  const loadPopularCities = useCallback(
    async ({ country, lat, lon }, targetUnits, force = false) => {
      const cacheKey = `${country || ""}:${targetUnits}`;
      if (!force && lastPopularKeyRef.current === cacheKey) {
        return;
      }

      popularRequestRef.current?.abort();
      const controller = new AbortController();
      popularRequestRef.current = controller;

      setIsPopularLoading(true);
      try {
        const list = await fetchPopularCitiesForLocation(
          { country, lat, lon },
          targetUnits,
          controller.signal
        );
        if (list.length > 0 && !controller.signal.aborted) {
          setPopularCities(list);
          lastPopularKeyRef.current = cacheKey;
        }
      } catch {
        // Keep existing popular cities list on background error
      } finally {
        if (!controller.signal.aborted) {
          setIsPopularLoading(false);
        }
      }
    },
    []
  );

  const executeFetch = useCallback(
    async (target, targetUnits, forcePopular = false) => {
      activeRequestRef.current?.abort();
      const controller = new AbortController();
      activeRequestRef.current = controller;

      lastTargetRef.current = target;
      setIsLoading(true);
      setError(null);

      try {
        const bundle =
          target.type === "coords"
            ? await fetchWeatherByCoords(
                target.lat,
                target.lon,
                targetUnits,
                controller.signal
              )
            : await fetchWeatherByCity(
                target.city,
                targetUnits,
                controller.signal
              );

        if (!controller.signal.aborted) {
          setWeatherBundle(bundle);
          setHasLoadedOnce(true);
          loadPopularCities(
            {
              country: bundle.current.country,
              lat: bundle.current.lat,
              lon: bundle.current.lon,
            },
            targetUnits,
            forcePopular
          );
        }
      } catch (err) {
        if (err?.name === "AbortError") return;
        setError(
          err?.message || "Unable to fetch weather data. Please try again."
        );
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    },
    [loadPopularCities]
  );

  // Initial load & unit preference changes
  useEffect(() => {
    executeFetch(lastTargetRef.current, units);

    return () => {
      activeRequestRef.current?.abort();
      popularRequestRef.current?.abort();
    };
  }, [units, executeFetch]);

  // Debounced search autocomplete suggestions
  useEffect(() => {
    const trimmed = searchQuery.trim();
    if (trimmed.length < 2) {
      return;
    }

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setIsSearchingSuggestions(true);
      try {
        const results = await searchCitySuggestions(trimmed, 5, controller.signal);
        if (!controller.signal.aborted) {
          setSuggestions(results);
        }
      } catch {
        if (!controller.signal.aborted) {
          setSuggestions([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsSearchingSuggestions(false);
        }
      }
    }, 300);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [searchQuery]);

  const visibleSuggestions =
    searchQuery.trim().length >= 2 ? suggestions : [];
  const visibleSearchingSuggestions =
    searchQuery.trim().length >= 2 ? isSearchingSuggestions : false;

  const loadByCity = useCallback(
    (cityName) => {
      const trimmed = cityName?.trim();
      if (!trimmed) return;
      setSuggestions([]);
      executeFetch({ type: "city", city: trimmed }, units);
    },
    [executeFetch, units]
  );

  const loadByCoords = useCallback(
    (lat, lon) => {
      setSuggestions([]);
      executeFetch({ type: "coords", lat, lon }, units);
    },
    [executeFetch, units]
  );

  const loadByCurrentLocation = useCallback(() => {
    if (typeof window === "undefined" || !navigator.geolocation) {
      setError("Geolocation is not supported by your browser.");
      return;
    }

    setIsLocating(true);
    setError(null);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setIsLocating(false);
        loadByCoords(position.coords.latitude, position.coords.longitude);
      },
      (geoError) => {
        setIsLocating(false);
        const msg =
          geoError.code === geoError.PERMISSION_DENIED
            ? "Location access denied. Please allow GPS permission in your browser site settings and try again."
            : "Unable to determine your current GPS location.";
        setError(msg);
      },
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 0 }
    );
  }, [loadByCoords]);

  const retryLastRequest = useCallback(() => {
    executeFetch(lastTargetRef.current, units, true);
  }, [executeFetch, units]);

  const popularRegionLabel =
    getCountryDisplayName(weatherBundle.current.country) || "India";

  return {
    units,
    setUnits,
    weatherBundle,
    popularCities,
    popularRegionLabel,
    isLoading,
    isPopularLoading,
    hasLoadedOnce,
    isLocating,
    error,
    dismissError: () => setError(null),
    searchQuery,
    setSearchQuery,
    suggestions: visibleSuggestions,
    isSearchingSuggestions: visibleSearchingSuggestions,
    clearSuggestions: () => setSuggestions([]),
    loadByCity,
    loadByCoords,
    loadByCurrentLocation,
    retryLastRequest,
  };
}
