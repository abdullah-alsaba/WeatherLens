"use client";

import { CloudRain, Droplet, Sun, Wind } from "lucide-react";
import Weather3DIcon from "./Weather3DIcon";

const DEFAULT_CURRENT_WEATHER = {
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
};

export default function CurrentWeatherCard({ weather = DEFAULT_CURRENT_WEATHER }) {
  const {
    city,
    country,
    conditionLabel,
    conditionType,
    temperature,
    unit = "C",
    windUnit = "km/h",
    humidity,
    rainChance,
    windSpeed,
    uvIndex,
  } = weather;

  const stats = [
    {
      id: "humidity",
      icon: Droplet,
      iconColor: "text-sky-400",
      value: `${humidity}%`,
      label: "Humidity",
    },
    {
      id: "rain",
      icon: CloudRain,
      iconColor: "text-sky-400",
      value: `${rainChance}%`,
      label: "Rain",
    },
    {
      id: "wind",
      icon: Wind,
      iconColor: "text-slate-300",
      value: `${windSpeed}${windUnit}`,
      label: "Wind",
    },
    {
      id: "uv",
      icon: Sun,
      iconColor: "text-amber-400",
      value: `${uvIndex}`,
      label: "UV Index",
      shortLabel: "UV",
    },
  ];

  return (
    <section
      aria-labelledby="current-weather-heading"
      className="lg:col-span-4 rounded-3xl glass-card p-5 sm:p-6 flex flex-col justify-between min-h-[268px]"
    >
      {/* Top Location & Condition Badge */}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p
            id="current-weather-heading"
            className="text-xs font-medium text-slate-400"
          >
            Current Weather
          </p>
          <h1 className="text-lg sm:text-xl font-semibold tracking-tight text-white mt-0.5 truncate">
            {city}
            {country ? `, ${country}` : ""}
          </h1>
        </div>

        <span className="shrink-0 inline-flex items-center rounded-full bg-sky-500/15 border border-sky-400/35 px-3 py-1 text-xs font-medium text-sky-300 whitespace-nowrap max-w-[140px] truncate">
          {conditionLabel}
        </span>
      </div>

      {/* Hero Temperature + 3D Weather Icon */}
      <div className="my-5 sm:my-6 flex items-center justify-between gap-2 sm:gap-3">
        <div className="text-[48px] min-[400px]:text-[54px] sm:text-[64px] font-light tracking-tight leading-none text-white tabular-nums">
          {Math.round(temperature)}°{unit}
        </div>

        <Weather3DIcon
          condition={conditionType}
          className="h-20 w-20 min-[400px]:h-24 min-[400px]:w-24 sm:h-28 sm:w-28 shrink-0"
        />
      </div>

      {/* 4 Mini-Stats Row */}
      <div className="border-t border-white/10 pt-4 mt-auto grid grid-cols-4 divide-x divide-white/10">
        {stats.map(({ id, icon: Icon, iconColor, value, label, shortLabel }) => (
          <div
            key={id}
            className="flex flex-col items-center justify-center gap-1 px-1 text-center"
          >
            <Icon
              className={`h-4 w-4 ${iconColor}`}
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <span className="text-sm sm:text-[15px] font-semibold text-white tabular-nums leading-tight mt-0.5">
              {value}
            </span>
            <span className="text-[11px] text-slate-400 leading-tight">
              {shortLabel ? (
                <>
                  <span className="sm:hidden">{shortLabel}</span>
                  <span className="hidden sm:inline">{label}</span>
                </>
              ) : (
                label
              )}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
