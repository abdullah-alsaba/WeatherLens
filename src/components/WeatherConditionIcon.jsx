import {
  Cloud,
  CloudDrizzle,
  CloudLightning,
  CloudRain,
  CloudSnow,
  CloudSun,
  Moon,
  Sun,
} from "lucide-react";

const ICON_MAP = {
  clear: { Icon: Sun, className: "text-amber-400" },
  "partly-cloudy": { Icon: CloudSun, className: "text-amber-400" },
  cloudy: { Icon: Cloud, className: "text-slate-400" },
  drizzle: { Icon: CloudDrizzle, className: "text-sky-400" },
  rain: { Icon: CloudRain, className: "text-sky-400" },
  "heavy-rain": { Icon: CloudRain, className: "text-sky-400" },
  thunderstorm: { Icon: CloudLightning, className: "text-indigo-400" },
  snow: { Icon: CloudSnow, className: "text-sky-200" },
  night: { Icon: Moon, className: "text-indigo-300" },
};

export default function WeatherConditionIcon({
  condition = "clear",
  className = "h-4 w-4 shrink-0",
}) {
  const entry = ICON_MAP[condition] || ICON_MAP.cloudy;
  const IconComponent = entry.Icon;

  return (
    <IconComponent
      className={`${className} ${entry.className}`}
      strokeWidth={1.75}
      aria-hidden="true"
    />
  );
}
