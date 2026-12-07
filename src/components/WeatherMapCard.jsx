"use client";

import { LocateFixed, MapPin } from "lucide-react";

function formatLatitude(lat) {
  if (typeof lat !== "number" || Number.isNaN(lat)) return null;
  const hemisphere = lat >= 0 ? "N" : "S";
  return `${Math.abs(lat).toFixed(2)}° ${hemisphere}`;
}

export default function WeatherMapCard({
  city = "Mumbai",
  lat = 19.07,
  lon = 72.88,
  isLocating = false,
  onUseCurrentLocation,
}) {
  const latLabel = formatLatitude(lat);
  const coordsLabel = latLabel ? `${city} · ${latLabel}` : `${city} · Current Location`;

  return (
    <section
      aria-labelledby="weather-map-heading"
      className="lg:col-span-4 flex-1 rounded-3xl glass-card p-5 sm:p-6 flex flex-col gap-3.5 min-h-[268px]"
    >
      {/* Header Row */}
      <div className="flex items-center justify-between gap-3">
        <h2
          id="weather-map-heading"
          className="text-base sm:text-lg font-semibold tracking-tight text-white"
        >
          <span className="sm:hidden">Precipitation Map</span>
          <span className="hidden sm:inline">Weather Map</span>
        </h2>

        <button
          type="button"
          onClick={onUseCurrentLocation}
          disabled={isLocating}
          aria-label="Use current GPS location"
          className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 -mr-2 text-xs font-medium text-slate-300 hover:text-white hover:bg-white/10 transition-colors glass-focus cursor-pointer disabled:opacity-60"
        >
          <LocateFixed
            className={`h-3.5 w-3.5 text-sky-400 ${isLocating ? "animate-spin" : ""}`}
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <span className="sm:hidden">GPS</span>
          <span className="hidden sm:inline">
            {isLocating ? "Locating..." : "Current Location"}
          </span>
        </button>
      </div>

      {/* Stylized Map Canvas with GPS Radar Pin */}
      <div
        role="img"
        aria-label={`Location map centered on ${city}${
          typeof lat === "number" && typeof lon === "number"
            ? ` at ${lat.toFixed(2)}, ${lon.toFixed(2)}`
            : ""
        }`}
        className="relative flex-1 min-h-[168px] sm:min-h-[192px] w-full rounded-2xl bg-[#071124]/65 border border-white/10 overflow-hidden flex items-center justify-center"
      >
        {/* Subtle topographic / isobar map contour lines */}
        <svg
          viewBox="0 0 360 220"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full pointer-events-none"
        >
          <path
            d="M-20 75C65 45 140 120 225 88C290 64 335 72 385 95"
            stroke="rgba(148, 163, 184, 0.16)"
            strokeWidth="1.25"
          />
          <path
            d="M-20 132C55 155 130 98 210 112C275 123 320 158 385 135"
            stroke="rgba(56, 189, 248, 0.18)"
            strokeWidth="1.25"
          />
          <path
            d="M115 -10C132 58 102 138 148 230"
            stroke="rgba(148, 163, 184, 0.11)"
            strokeWidth="1"
          />
          <path
            d="M252 -10C220 62 275 135 245 230"
            stroke="rgba(148, 163, 184, 0.1)"
            strokeWidth="1"
          />
        </svg>

        {/* Soft ambient blue glow behind pin */}
        <div
          aria-hidden="true"
          className="absolute h-36 w-36 rounded-full bg-sky-500/10 blur-2xl"
        />

        {/* Radar Rings + Interactive GPS Pin + Coordinate Pill */}
        <div className="relative z-10 flex flex-col items-center">
          <div className="relative flex items-center justify-center h-28 w-28 sm:h-32 sm:w-32 rounded-full border border-dashed border-sky-400/25 bg-sky-500/[0.04]">
            <button
              type="button"
              onClick={onUseCurrentLocation}
              disabled={isLocating}
              aria-label="Detect my current GPS location"
              className="group flex items-center justify-center h-14 w-14 rounded-full bg-sky-500/15 hover:bg-sky-500/25 border border-sky-400/35 shadow-[0_0_25px_rgba(56,189,248,0.28)] transition-all hover:scale-105 active:scale-95 glass-focus cursor-pointer disabled:opacity-65"
            >
              <span className="flex items-center justify-center h-9 w-9 rounded-full bg-sky-400/90 group-hover:bg-sky-300 text-[#071124] shadow-md transition-colors">
                <MapPin
                  className={`h-4 w-4 fill-current ${isLocating ? "animate-pulse" : ""}`}
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </span>
            </button>
          </div>

          <div className="-mt-3 rounded-full bg-[#09152E]/90 backdrop-blur-md border border-white/15 px-3.5 py-1 text-[11px] sm:text-xs font-medium text-slate-100 shadow-lg whitespace-nowrap pointer-events-none">
            {coordsLabel}
          </div>
        </div>
      </div>
    </section>
  );
}
