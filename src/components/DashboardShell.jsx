"use client";

import { useState } from "react";
import { useWeatherDashboard } from "@/hooks/useWeatherDashboard";
import CurrentWeatherCard from "./CurrentWeatherCard";
import ForecastCard from "./ForecastCard";
import PopularCitiesCard from "./PopularCitiesCard";
import SidebarNav from "./SidebarNav";
import SummaryChartCard from "./SummaryChartCard";
import TopHeader from "./TopHeader";
import WeatherMapCard from "./WeatherMapCard";

export default function DashboardShell() {
  const [activeNav, setActiveNav] = useState("dashboard");
  const [hasNotifications, setHasNotifications] = useState(true);
  const [selectedDayIndex, setSelectedDayIndex] = useState(0);

  const {
    units,
    setUnits,
    weatherBundle,
    popularCities,
    isLocating,
    error,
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

  const selectedForecastDay = weatherBundle.forecast[selectedDayIndex];
  const chartMarkerLabel =
    selectedDayIndex === 0
      ? "Today"
      : selectedForecastDay?.dateLabel?.split(",")[0] || "Today";

  return (
    <div className="mx-auto w-full max-w-[1440px] flex-1 px-4 pt-4 pb-24 sm:px-6 sm:py-6 lg:px-8 lg:py-7">
      <div className="flex flex-col lg:flex-row gap-5 lg:gap-6 min-h-[calc(100dvh-3.5rem)]">
        {/* Section 2: Left Sidebar Navigation (Desktop) & Bottom Nav (Mobile) */}
        <SidebarNav
          activeNav={activeNav}
          onSelectNav={setActiveNav}
          onProfileClick={() => setActiveNav("settings")}
        />

        {/* Main Workspace */}
        <div className="flex-1 min-w-0 flex flex-col gap-5">
          {/* Section 2 + 9: Top Header (Search + Autocomplete, Notifications, Profile) */}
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

          {/* Basic Error Feedback Strip (Enhanced with full skeletons/card in Section 10) */}
          {error && (
            <div
              role="alert"
              className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-rose-500/15 border border-rose-400/35 px-4 py-3 text-sm text-rose-100"
            >
              <span>{error}</span>
              <button
                type="button"
                onClick={retryLastRequest}
                className="rounded-full bg-white/15 hover:bg-white/25 border border-white/20 px-3.5 py-1 text-xs font-medium text-white transition-colors cursor-pointer"
              >
                Try Again
              </button>
            </div>
          )}

          {/* Settings Drawer / Panel when Settings Nav is active */}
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
                className="inline-flex items-center rounded-full bg-white/[0.06] border border-white/15 p-1 self-start sm:self-auto"
              >
                <button
                  type="button"
                  onClick={() => setUnits("metric")}
                  aria-pressed={units === "metric"}
                  className={`rounded-full px-4 py-1.5 text-xs font-medium transition-all cursor-pointer ${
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
                  className={`rounded-full px-4 py-1.5 text-xs font-medium transition-all cursor-pointer ${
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

          {/* Bento Grid Content Area */}
          <main className="grid grid-cols-1 lg:grid-cols-12 gap-5 flex-1">
            {/* Section 3: Current Weather Card */}
            <CurrentWeatherCard weather={weatherBundle.current} />

            {/* Section 5: Weather Map / GPS Card */}
            <WeatherMapCard
              city={weatherBundle.current.city}
              lat={weatherBundle.current.lat}
              lon={weatherBundle.current.lon}
              isLocating={isLocating}
              onUseCurrentLocation={loadByCurrentLocation}
            />

            {/* Section 4: Popular Cities List */}
            <PopularCitiesCard
              cities={popularCities}
              selectedCity={weatherBundle.current.city}
              onSelectCity={handleSelectPopularCity}
            />

            {/* Section 6: 7-Day Forecast Card */}
            <ForecastCard
              forecast={weatherBundle.forecast}
              selectedIndex={selectedDayIndex}
              onSelectDay={(index) => setSelectedDayIndex(index)}
            />

            {/* Section 7: Summary Chart Card */}
            <SummaryChartCard
              hourly={weatherBundle.hourly}
              details={weatherBundle.details}
              unit={weatherBundle.current.unit}
              markerLabel={chartMarkerLabel}
            />
          </main>
        </div>
      </div>
    </div>
  );
}
