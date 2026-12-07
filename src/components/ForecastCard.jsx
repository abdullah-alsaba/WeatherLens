"use client";

import { useState } from "react";
import WeatherConditionIcon from "./WeatherConditionIcon";

export const DEFAULT_FORECAST = [
  {
    id: "day-0",
    dateLabel: "25 Jul, Thu",
    conditionType: "heavy-rain",
    high: 24,
    low: 22,
  },
  {
    id: "day-1",
    dateLabel: "26 Jul, Fri",
    conditionType: "partly-cloudy",
    high: 27,
    low: 23,
  },
  {
    id: "day-2",
    dateLabel: "27 Jul, Sat",
    conditionType: "clear",
    high: 29,
    low: 24,
  },
  {
    id: "day-3",
    dateLabel: "28 Jul, Sun",
    conditionType: "cloudy",
    high: 26,
    low: 22,
  },
  {
    id: "day-4",
    dateLabel: "29 Jul, Mon",
    conditionType: "rain",
    high: 23,
    low: 20,
  },
  {
    id: "day-5",
    dateLabel: "30 Jul, Tue",
    conditionType: "thunderstorm",
    high: 22,
    low: 19,
  },
  {
    id: "day-6",
    dateLabel: "31 Jul, Wed",
    conditionType: "partly-cloudy",
    high: 25,
    low: 21,
  },
];

export default function ForecastCard({
  forecast = DEFAULT_FORECAST,
  selectedIndex: controlledIndex,
  onSelectDay,
}) {
  const [internalIndex, setInternalIndex] = useState(0);
  const activeIndex =
    typeof controlledIndex === "number" ? controlledIndex : internalIndex;

  const handleSelect = (index, day) => {
    setInternalIndex(index);
    onSelectDay?.(index, day);
  };

  return (
    <section
      aria-labelledby="seven-day-forecast-heading"
      className="lg:col-span-4 rounded-3xl glass-card p-5 sm:p-6 flex flex-col gap-3.5 min-h-[300px]"
    >
      <h2
        id="seven-day-forecast-heading"
        className="text-base sm:text-lg font-semibold tracking-tight text-white"
      >
        7-Day Forecast
      </h2>

      <ul className="flex flex-col gap-1 flex-1 justify-between">
        {forecast.map((day, index) => {
          const isSelected = activeIndex === index;

          return (
            <li key={day.id || day.dateLabel}>
              <button
                type="button"
                onClick={() => handleSelect(index, day)}
                aria-pressed={isSelected}
                className={`w-full min-h-[40px] flex items-center justify-between gap-3 px-3 py-2 rounded-xl text-left transition-all glass-focus cursor-pointer ${
                  isSelected
                    ? "bg-gradient-to-r from-sky-400/20 to-white/10 border border-sky-300/35 shadow-[inset_0_1px_0_rgba(255,255,255,0.14)]"
                    : "border border-transparent hover:bg-white/[0.05]"
                }`}
              >
                <span className="flex items-center gap-3 min-w-0">
                  <WeatherConditionIcon
                    condition={day.conditionType}
                    className="h-4 w-4 shrink-0"
                  />
                  <span
                    className={`text-sm truncate ${
                      isSelected
                        ? "font-semibold text-white"
                        : "font-medium text-slate-300"
                    }`}
                  >
                    {day.dateLabel}
                  </span>
                </span>

                <span
                  className={`text-sm tabular-nums whitespace-nowrap ${
                    isSelected
                      ? "font-semibold text-white"
                      : "font-medium text-slate-200"
                  }`}
                >
                  {Math.round(day.high)}°/{Math.round(day.low)}°
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
