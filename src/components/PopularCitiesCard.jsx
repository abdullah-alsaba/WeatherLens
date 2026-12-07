"use client";

import WeatherConditionIcon from "./WeatherConditionIcon";

export const DEFAULT_POPULAR_CITIES = [
  {
    id: "delhi",
    name: "Delhi",
    country: "IN",
    conditionLabel: "Partly Cloudy",
    conditionType: "partly-cloudy",
  },
  {
    id: "mumbai",
    name: "Mumbai",
    country: "IN",
    conditionLabel: "Heavy Rain",
    conditionType: "heavy-rain",
  },
  {
    id: "hyderabad",
    name: "Hyderabad",
    country: "IN",
    conditionLabel: "Clear Sky",
    conditionType: "clear",
  },
  {
    id: "bangalore",
    name: "Bangalore",
    country: "IN",
    conditionLabel: "Light Drizzle",
    conditionType: "cloudy",
  },
  {
    id: "kolkata",
    name: "Kolkata",
    country: "IN",
    conditionLabel: "Thunderstorm",
    conditionType: "thunderstorm",
  },
];

export default function PopularCitiesCard({
  cities = DEFAULT_POPULAR_CITIES,
  selectedCity = "Mumbai",
  regionLabel = "India",
  onSelectCity,
}) {
  return (
    <section
      aria-labelledby="popular-cities-heading"
      className="lg:col-span-4 flex-1 rounded-3xl glass-card p-5 sm:p-6 flex flex-col justify-between gap-4 min-h-[268px]"
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-3">
        <h2
          id="popular-cities-heading"
          className="text-base sm:text-lg font-semibold tracking-tight text-white"
        >
          Popular Cities
        </h2>
        {regionLabel && (
          <span className="hidden sm:inline text-xs font-medium text-slate-400">
            {regionLabel}
          </span>
        )}
      </div>

      {/* Cities List */}
      <ul className="divide-y divide-white/[0.08] mt-auto">
        {cities.map((city) => {
          const isSelected =
            selectedCity?.toLowerCase() === city.name.toLowerCase();

          return (
            <li key={city.id || city.name}>
              <button
                type="button"
                onClick={() => onSelectCity?.(city)}
                aria-pressed={isSelected}
                className={`w-full min-h-[44px] flex items-center justify-between gap-3 px-2.5 -mx-2.5 py-2.5 rounded-xl text-left transition-colors glass-focus cursor-pointer ${
                  isSelected
                    ? "bg-white/[0.06]"
                    : "hover:bg-white/[0.05]"
                }`}
              >
                <span className="flex items-center gap-3 min-w-0">
                  <WeatherConditionIcon
                    condition={city.conditionType}
                    className="h-4 w-4 shrink-0"
                  />
                  <span className="text-sm font-medium text-white truncate">
                    {city.name}
                  </span>
                </span>

                <span
                  className={`text-xs sm:text-[13px] font-medium whitespace-nowrap ${
                    isSelected ? "text-sky-400" : "text-slate-400"
                  }`}
                >
                  {city.conditionLabel}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
