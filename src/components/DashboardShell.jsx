"use client";

import { useRef, useState } from "react";
import { useWeatherDashboard } from "@/hooks/useWeatherDashboard";
import CurrentWeatherCard from "./CurrentWeatherCard";
import ErrorStateCard, { ErrorBanner } from "./ErrorStateCard";
import ForecastCard from "./ForecastCard";
import PopularCitiesCard from "./PopularCitiesCard";
import SidebarNav from "./SidebarNav";
import SummaryChartCard from "./SummaryChartCard";
import TopHeader from "./TopHeader";
import WeatherMapCard from "./WeatherMapCard";
import {
  CurrentWeatherSkeleton,
  ForecastSkeleton,
  PopularCitiesSkeleton,
  SummaryChartSkeleton,
  WeatherMapSkeleton,
} from "./WeatherSkeletons";

export default function DashboardShell() {
  const [activeNav, setActiveNav] = useState("dashboard");
  const [hasNotifications, setHasNotifications] = useState(true);
  const [selectedDayIndex, setSelectedDayIndex] = useState(0);

  const mapSectionRef = useRef(null);
  const citiesSectionRef = useRef(null);

  const {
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
    dismissError,
    searchQuery,
    setSearchQuery,
    suggestions,
    isSearchingSuggestions,
    clearSuggestions,
    loadByCity,
    loadByCoords,
    loadByCurrentLocation,
    retryLastRequest,
  } = useWeatherDashboard("Mumbai");

  const handleSelectNav = (navId) => {
    setActiveNav(navId);
    if (navId === "map") {
      mapSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    } else if (navId === "locations") {
      citiesSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  };

  const handleSearchSubmit = (query) => {
    setActiveNav("dashboard");
    setSelectedDayIndex(0);
    loadByCity(query);
  };

  const handleSelectSuggestion = (place) => {
    setActiveNav("dashboard");
    setSelectedDayIndex(0);
    setSearchQuery(place.name);
    loadByCoords(place.lat, place.lon);
  };

  const handleSelectPopularCity = (city) => {
    setActiveNav("dashboard");
    setSelectedDayIndex(0);
    if (typeof city.lat === "number" && typeof city.lon === "number") {
      loadByCoords(city.lat, city.lon);
    } else {
      loadByCity(city.name);
    }
  };

  const handleResetDefault = () => {
    setSearchQuery("");
    setActiveNav("dashboard");
    setSelectedDayIndex(0);
    loadByCity("Mumbai");
  };

  const selectedForecastDay = weatherBundle.forecast[selectedDayIndex];
  const chartMarkerLabel =
    selectedDayIndex === 0
      ? "Today"
      : selectedForecastDay?.dateLabel?.split(",")[0] || "Today";

  // Show full-page error card if initial load fails before any live weather has loaded
  const showFullErrorCard = Boolean(error && !hasLoadedOnce && !isLoading);

  return (
    <div className="mx-auto w-full max-w-[1440px] flex-1 px-4 pt-4 pb-24 sm:px-6 sm:py-6 lg:px-8 lg:py-7">
      <div className="flex flex-col lg:flex-row gap-5 lg:gap-6 min-h-[calc(100dvh-3.5rem)]">
        {/* Left Sidebar Navigation (Desktop) & Bottom Nav (Mobile) */}
        <SidebarNav
          activeNav={activeNav}
          onSelectNav={handleSelectNav}
          onProfileClick={() =>
            setActiveNav((prev) => (prev === "settings" ? "dashboard" : "settings"))
          }
        />

        {/* Main Workspace */}
        <div className="flex-1 min-w-0 flex flex-col gap-5">
          {/* Top Header (Search + Autocomplete, Notifications, Profile) */}
          <TopHeader
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onSearchSubmit={handleSearchSubmit}
            suggestions={suggestions}
            isSearchingSuggestions={isSearchingSuggestions}
            onSelectSuggestion={handleSelectSuggestion}
            onClearSuggestions={clearSuggestions}
            hasNotifications={hasNotifications}
            onNotificationClick={() => setHasNotifications(false)}
            onProfileClick={() =>
              setActiveNav((prev) => (prev === "settings" ? "dashboard" : "settings"))
            }
          />

          {/* Dismissible Error Banner when an error occurs with existing data on screen */}
          {error && hasLoadedOnce && !isLoading && (
            <ErrorBanner
              message={error}
              onRetry={retryLastRequest}
              onDismiss={dismissError}
            />
          )}

          {/* Settings Panel (Temperature & Wind Units) */}
          {activeNav === "settings" && (
            <section
              aria-labelledby="settings-heading"
              className="rounded-3xl glass-card p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div>
                <h2
                  id="settings-heading"
                  className="text-base sm:text-lg font-semibold text-white"
                >
                  Preferences &amp; Units
                </h2>
                <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                  Switch temperature and wind speed units across all dashboard widgets.
                </p>
              </div>

              <div
                role="group"
                aria-label="Temperature unit"
                className="inline-flex flex-wrap items-center gap-1 rounded-full bg-white/[0.06] border border-white/15 p-1 self-start sm:self-auto"
              >
                <button
                  type="button"
                  onClick={() => setUnits("metric")}
                  aria-pressed={units === "metric"}
                  className={`rounded-full px-3.5 sm:px-4 py-1.5 text-xs font-medium transition-all glass-focus cursor-pointer ${
                    units === "metric"
                      ? "bg-sky-500/25 text-sky-200 border border-sky-400/40"
                      : "text-slate-400 hover:text-white border border-transparent"
                  }`}
                >
                  Metric (°C, km/h)
                </button>
                <button
                  type="button"
                  onClick={() => setUnits("imperial")}
                  aria-pressed={units === "imperial"}
                  className={`rounded-full px-3.5 sm:px-4 py-1.5 text-xs font-medium transition-all glass-focus cursor-pointer ${
                    units === "imperial"
                      ? "bg-sky-500/25 text-sky-200 border border-sky-400/40"
                      : "text-slate-400 hover:text-white border border-transparent"
                  }`}
                >
                  Imperial (°F, mph)
                </button>
              </div>
            </section>
          )}

          {/* Main Dashboard Content Area */}
          {showFullErrorCard ? (
            <main className="flex-1">
              <ErrorStateCard
                message={error}
                onRetry={retryLastRequest}
                onResetDefault={handleResetDefault}
              />
            </main>
          ) : (
            <main
              aria-busy={isLoading}
              className="grid grid-cols-1 lg:grid-cols-12 gap-5 flex-1"
            >
              {isLoading && (
                <span className="sr-only" role="status">
                  Loading weather forecast...
                </span>
              )}

              {/* Section 3: Current Weather Card */}
              {isLoading ? (
                <CurrentWeatherSkeleton />
              ) : (
                <CurrentWeatherCard weather={weatherBundle.current} />
              )}

              {/* Section 5: Weather Map / GPS Card */}
              <div
                ref={mapSectionRef}
                className={`lg:col-span-4 flex flex-col rounded-3xl transition-shadow ${
                  activeNav === "map" ? "ring-1 ring-sky-400/45" : ""
                }`}
              >
                {isLoading ? (
                  <WeatherMapSkeleton />
                ) : (
                  <WeatherMapCard
                    city={weatherBundle.current.city}
                    lat={weatherBundle.current.lat}
                    lon={weatherBundle.current.lon}
                    isLocating={isLocating}
                    onUseCurrentLocation={loadByCurrentLocation}
                  />
                )}
              </div>

              {/* Section 4: Popular Cities List */}
              <div
                ref={citiesSectionRef}
                className={`lg:col-span-4 flex flex-col rounded-3xl transition-shadow ${
                  activeNav === "locations" ? "ring-1 ring-sky-400/45" : ""
                }`}
              >
                {isPopularLoading ? (
                  <PopularCitiesSkeleton />
                ) : (
                  <PopularCitiesCard
                    cities={popularCities}
                    selectedCity={weatherBundle.current.city}
                    regionLabel={popularRegionLabel}
                    onSelectCity={handleSelectPopularCity}
                  />
                )}
              </div>

              {/* Section 6: 7-Day Forecast Card */}
              {isLoading ? (
                <ForecastSkeleton />
              ) : (
                <ForecastCard
                  forecast={weatherBundle.forecast}
                  selectedIndex={selectedDayIndex}
                  onSelectDay={(index) => setSelectedDayIndex(index)}
                />
              )}

              {/* Section 7: Summary Chart Card */}
              {isLoading ? (
                <SummaryChartSkeleton />
              ) : (
                <SummaryChartCard
                  hourly={weatherBundle.hourly}
                  details={weatherBundle.details}
                  unit={weatherBundle.current.unit}
                  markerLabel={chartMarkerLabel}
                />
              )}
            </main>
          )}
        </div>
      </div>
    </div>
  );
}
