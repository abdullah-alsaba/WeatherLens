"use client";

import { useId, useRef, useState } from "react";
import { Compass, Eye, Gauge, Thermometer, Wind, Cloud } from "lucide-react";
import WeatherConditionIcon from "./WeatherConditionIcon";

export const DEFAULT_HOURLY_SUMMARY = [
  {
    time: "09:00",
    rainChance: 88,
    temp: 23,
    conditionType: "heavy-rain",
    waveValue: 48,
  },
  {
    time: "12:00",
    rainChance: 92,
    temp: 24,
    conditionType: "heavy-rain",
    waveValue: 64,
  },
  {
    time: "15:00",
    rainChance: 94,
    temp: 24,
    conditionType: "heavy-rain",
    waveValue: 54,
  },
  {
    time: "18:00",
    rainChance: 40,
    temp: 27,
    conditionType: "partly-cloudy",
    waveValue: 82,
  },
  {
    time: "21:00",
    rainChance: 25,
    temp: 25,
    conditionType: "cloudy",
    waveValue: 68,
  },
  {
    time: "00:00",
    rainChance: 70,
    temp: 23,
    conditionType: "rain",
    waveValue: 50,
  },
  {
    time: "03:00",
    rainChance: 15,
    temp: 22,
    conditionType: "night",
    waveValue: 74,
  },
];

export const DEFAULT_ATMOSPHERE_DETAILS = [
  { id: "feels-like", label: "Feels Like", value: "26°C", icon: Thermometer },
  { id: "pressure", label: "Pressure", value: "1008 hPa", icon: Gauge },
  { id: "visibility", label: "Visibility", value: "6.5 km", icon: Eye },
  { id: "wind-dir", label: "Wind Gust", value: "14 km/h", icon: Wind },
  { id: "clouds", label: "Cloud Cover", value: "88%", icon: Cloud },
  { id: "direction", label: "Wind Dir", value: "SW (225°)", icon: Compass },
];

const DETAIL_ICON_MAP = {
  "feels-like": Thermometer,
  pressure: Gauge,
  visibility: Eye,
  "wind-dir": Wind,
  clouds: Cloud,
  direction: Compass,
};

const TABS = [
  { id: "summary", label: "Summary", mobileVisible: true },
  { id: "hourly", label: "Hourly", mobileVisible: true },
  { id: "details", label: "More Details", mobileVisible: false },
];

function buildSmoothCurve(points) {
  if (!points.length) return { linePath: "", areaPath: "" };
  if (points.length === 1) {
    const p = points[0];
    return {
      linePath: `M ${p.x} ${p.y}`,
      areaPath: `M ${p.x} ${p.y} L ${p.x} 165 Z`,
    };
  }

  let linePath = `M ${points[0].x.toFixed(2)} ${points[0].y.toFixed(2)}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i === 0 ? 0 : i - 1];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2 < points.length ? i + 2 : points.length - 1];

    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;

    linePath += ` C ${cp1x.toFixed(2)} ${cp1y.toFixed(2)}, ${cp2x.toFixed(2)} ${cp2y.toFixed(2)}, ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`;
  }

  const first = points[0];
  const last = points[points.length - 1];
  const areaPath = `${linePath} L ${last.x.toFixed(2)} 165 L ${first.x.toFixed(2)} 165 Z`;

  return { linePath, areaPath };
}

export default function SummaryChartCard({
  hourly = DEFAULT_HOURLY_SUMMARY,
  details = DEFAULT_ATMOSPHERE_DETAILS,
  unit = "C",
  markerLabel = "Today",
}) {
  const [activeTab, setActiveTab] = useState("summary");
  const [selectedSlot, setSelectedSlot] = useState(2);
  const tabRefs = useRef([]);
  const uid = useId().replace(/:/g, "");

  const strokeGradId = `wl-wave-stroke-${uid}`;
  const areaGradId = `wl-wave-area-${uid}`;
  const summaryTabId = `tab-summary-${uid}`;
  const hourlyTabId = `tab-hourly-${uid}`;
  const detailsTabId = `tab-details-${uid}`;

  const tabIdMap = {
    summary: summaryTabId,
    hourly: hourlyTabId,
    details: detailsTabId,
  };

  const safeSlots = hourly.slice(0, 7);
  const activeIndex = Math.min(selectedSlot, Math.max(safeSlots.length - 1, 0));

  // Map data points into SVG coordinate space (viewBox 700 x 170)
  const values = safeSlots.map((slot) =>
    activeTab === "hourly"
      ? typeof slot.temp === "number"
        ? slot.temp
        : 24
      : typeof slot.waveValue === "number"
        ? slot.waveValue
        : slot.rainChance
  );

  const minVal = Math.min(...values);
  const maxVal = Math.max(...values);
  const span = Math.max(maxVal - minVal, 1);

  const svgWidth = 700;
  const paddingX = 48;
  const usableWidth = svgWidth - paddingX * 2;
  const topY = 48;
  const bottomY = 132;

  const points = safeSlots.map((slot, idx) => {
    const x =
      safeSlots.length === 1
        ? svgWidth / 2
        : paddingX + (idx / (safeSlots.length - 1)) * usableWidth;
    const normalized = (values[idx] - minVal) / span;
    const y = bottomY - normalized * (bottomY - topY);
    return { x, y, slot };
  });

  const { linePath, areaPath } = buildSmoothCurve(points);
  const activePoint = points[activeIndex] || points[0];
  const markerLeftPercent = activePoint
    ? Math.min(Math.max((activePoint.x / svgWidth) * 100, 10), 90)
    : 50;

  const handleTabKeyDown = (event, index) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const visibleTabs = TABS;
    const nextIndex =
      event.key === "ArrowRight"
        ? (index + 1) % visibleTabs.length
        : (index - 1 + visibleTabs.length) % visibleTabs.length;
    setActiveTab(visibleTabs[nextIndex].id);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <section
      aria-labelledby="summary-chart-heading"
      className="lg:col-span-8 rounded-3xl glass-card p-5 sm:p-6 flex flex-col justify-between gap-4 min-h-[300px]"
    >
      {/* Header & Segmented Tab Bar */}
      <div className="flex items-center justify-between gap-3">
        <h2
          id="summary-chart-heading"
          className="text-base sm:text-lg font-semibold tracking-tight text-white"
        >
          Summary
        </h2>

        <div
          role="tablist"
          aria-label="Summary view options"
          className="inline-flex items-center rounded-full bg-white/[0.06] border border-white/15 p-1"
        >
          {TABS.map((tab, index) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                id={tabIdMap[tab.id]}
                type="button"
                role="tab"
                aria-selected={isSelected}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setActiveTab(tab.id)}
                onKeyDown={(e) => handleTabKeyDown(e, index)}
                className={`${
                  tab.mobileVisible ? "inline-flex" : "hidden sm:inline-flex"
                } items-center justify-center rounded-full px-3 sm:px-3.5 py-1 text-xs font-medium transition-all glass-focus cursor-pointer whitespace-nowrap ${
                  isSelected
                    ? "bg-white/15 text-white border border-white/20 shadow-sm"
                    : "border border-transparent text-slate-400 hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Panel: Summary / Hourly Wave Chart */}
      {activeTab !== "details" ? (
        <div
          role="tabpanel"
          aria-labelledby={tabIdMap[activeTab]}
          className="flex flex-col gap-3 flex-1 justify-end"
        >
          {/* Wave Chart Area */}
          <div className="relative w-full h-[155px] sm:h-[175px]">
            {/* Floating "Today" Pill Badge */}
            {activePoint && (
              <div
                style={{ left: `${markerLeftPercent}%` }}
                className="absolute top-1 -translate-x-1/2 z-10 pointer-events-none rounded-full bg-sky-500/20 backdrop-blur-md border border-sky-400/45 px-2.5 py-0.5 text-[11px] font-medium text-sky-300 shadow-[0_0_16px_rgba(56,189,248,0.25)] whitespace-nowrap transition-all duration-300"
              >
                {activeTab === "hourly"
                  ? `${Math.round(activePoint.slot.temp)}°${unit}`
                  : markerLabel}
              </div>
            )}

            <svg
              viewBox={`0 0 ${svgWidth} 170`}
              preserveAspectRatio="none"
              role="img"
              aria-label={
                activeTab === "hourly"
                  ? "Hourly temperature trend wave chart"
                  : "Weather summary and precipitation wave chart"
              }
              className="h-full w-full overflow-visible"
            >
              <defs>
                {/* Multi-stop gradient stroke matching cyan -> amber -> periwinkle */}
                <linearGradient id={strokeGradId} x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#38BDF8" />
                  <stop offset="38%" stopColor="#38BDF8" />
                  <stop offset="56%" stopColor="#FBBF24" />
                  <stop offset="76%" stopColor="#E2B07E" />
                  <stop offset="100%" stopColor="#818CF8" />
                </linearGradient>

                {/* Translucent area gradient fill underneath the curve */}
                <linearGradient id={areaGradId} x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.28" />
                  <stop offset="65%" stopColor="#38BDF8" stopOpacity="0.08" />
                  <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
                </linearGradient>
              </defs>

              {/* Subtle Horizontal Gridlines */}
              {[52, 92, 132].map((yPos) => (
                <line
                  key={yPos}
                  x1="12"
                  y1={yPos}
                  x2={svgWidth - 12}
                  y2={yPos}
                  stroke="rgba(255, 255, 255, 0.06)"
                  strokeWidth="1"
                />
              ))}

              {/* Vertical Dashed Guide Line at Active Slot */}
              {activePoint && (
                <line
                  x1={activePoint.x}
                  y1="26"
                  x2={activePoint.x}
                  y2="165"
                  stroke="#38BDF8"
                  strokeOpacity="0.65"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
              )}

              {/* Smooth Area Fill */}
              {areaPath && <path d={areaPath} fill={`url(#${areaGradId})`} />}

              {/* Smooth Multi-Color Wave Stroke */}
              {linePath && (
                <path
                  d={linePath}
                  fill="none"
                  stroke={`url(#${strokeGradId})`}
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              )}

              {/* Active Point Outer Glow + Inner White Dot */}
              {activePoint && (
                <g>
                  <circle
                    cx={activePoint.x}
                    cy={activePoint.y}
                    r="10"
                    fill="#38BDF8"
                    fillOpacity="0.22"
                  />
                  <circle
                    cx={activePoint.x}
                    cy={activePoint.y}
                    r="4.5"
                    fill="#FFFFFF"
                    stroke="#38BDF8"
                    strokeWidth="2.5"
                  />
                </g>
              )}
            </svg>
          </div>

          {/* Hourly Rain % & Time Selector Slots */}
          <div className="grid grid-cols-5 sm:grid-cols-7 gap-2 sm:gap-2.5 pt-1">
            {safeSlots.map((slot, index) => {
              const isSelected = activeIndex === index;
              return (
                <button
                  key={slot.time}
                  type="button"
                  onClick={() => setSelectedSlot(index)}
                  aria-pressed={isSelected}
                  className={`${
                    index >= 5 ? "hidden sm:flex" : "flex"
                  } flex-col items-center justify-center gap-1 rounded-2xl py-2.5 px-1.5 transition-all glass-focus cursor-pointer ${
                    isSelected
                      ? "bg-white/[0.08] border border-sky-400/45 shadow-[0_0_20px_rgba(56,189,248,0.14)]"
                      : "border border-transparent hover:bg-white/[0.05]"
                  }`}
                >
                  <WeatherConditionIcon
                    condition={slot.conditionType}
                    className="h-4 w-4"
                  />
                  <span className="text-xs sm:text-[13px] font-semibold text-white tabular-nums mt-0.5">
                    {activeTab === "hourly"
                      ? `${Math.round(slot.temp)}°${unit}`
                      : `${slot.rainChance}%`}
                  </span>
                  <span className="text-[11px] text-slate-400 tabular-nums">
                    {slot.time}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        /* Tab Panel: More Details (Atmospheric Metrics) */
        <div
          role="tabpanel"
          aria-labelledby={detailsTabId}
          className="grid grid-cols-2 sm:grid-cols-3 gap-3 flex-1 items-center py-2"
        >
          {details.map(({ id, label, value, icon }) => {
            const DetailIcon = icon || DETAIL_ICON_MAP[id] || Cloud;
            return (
              <div
                key={id}
                className="rounded-2xl bg-white/[0.05] border border-white/10 p-4 flex flex-col gap-1.5"
              >
                <div className="flex items-center gap-2 text-slate-400">
                  <DetailIcon className="h-4 w-4 text-sky-400" strokeWidth={1.75} aria-hidden="true" />
                  <span className="text-xs font-medium">{label}</span>
                </div>
                <span className="text-base sm:text-lg font-semibold text-white tabular-nums">
                  {value}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
