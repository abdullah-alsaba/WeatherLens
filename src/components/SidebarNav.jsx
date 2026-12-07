"use client";

import { Cloud, LayoutGrid, Map, MapPin, Settings, User } from "lucide-react";

export const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard", icon: LayoutGrid },
  { id: "map", label: "Weather Map", icon: Map },
  { id: "locations", label: "Locations", icon: MapPin },
  { id: "settings", label: "Settings", icon: Settings },
];

export default function SidebarNav({
  activeNav = "dashboard",
  onSelectNav,
  onProfileClick,
}) {
  const handleSelect = (id) => {
    if (onSelectNav) {
      onSelectNav(id);
    }
  };

  return (
    <>
      {/* Desktop Left Glass Sidebar Rail */}
      <aside
        aria-label="Sidebar navigation"
        className="hidden lg:flex lg:w-[76px] shrink-0 flex-col items-center rounded-[28px] glass-rail py-5 px-3"
      >
        {/* Brand Icon */}
        <button
          type="button"
          onClick={() => handleSelect("dashboard")}
          aria-label="WeatherLens Home"
          className="h-11 w-11 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-sky-400 shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] hover:bg-white/15 transition-colors glass-focus cursor-pointer"
        >
          <Cloud
            className="h-5 w-5 fill-sky-400/85 text-sky-300"
            strokeWidth={1.75}
            aria-hidden="true"
          />
        </button>

        {/* Primary Vertical Navigation */}
        <nav aria-label="Primary" className="mt-8 w-full flex flex-col items-center">
          <ul className="flex flex-col items-center gap-3 w-full">
            {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
              const isActive = activeNav === id;
              return (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => handleSelect(id)}
                    aria-label={label}
                    aria-current={isActive ? "page" : undefined}
                    className={`h-11 w-11 rounded-2xl flex items-center justify-center transition-all duration-200 glass-focus cursor-pointer ${
                      isActive
                        ? "bg-sky-500/20 border border-sky-400/45 text-sky-300 shadow-[0_0_24px_rgba(56,189,248,0.24)]"
                        : "border border-transparent text-slate-400 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Bottom User Profile Button */}
        <div className="mt-auto pt-6">
          <button
            type="button"
            onClick={onProfileClick}
            aria-label="User account"
            className="h-11 w-11 rounded-2xl flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 border border-transparent transition-colors glass-focus cursor-pointer"
          >
            <User className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>
      </aside>

      {/* Mobile Bottom Glass Navigation Bar (<= 1023px) */}
      <nav
        aria-label="Mobile navigation"
        className="lg:hidden fixed inset-x-3 bottom-3 z-30 rounded-2xl glass-rail px-2 py-1.5 pb-[calc(0.375rem+env(safe-area-inset-bottom))]"
      >
        <ul className="grid grid-cols-4 gap-1">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
            const isActive = activeNav === id;
            return (
              <li key={id}>
                <button
                  type="button"
                  onClick={() => handleSelect(id)}
                  aria-current={isActive ? "page" : undefined}
                  className={`w-full min-h-[44px] rounded-xl flex flex-col items-center justify-center gap-0.5 px-1 py-1.5 text-[11px] font-medium transition-all duration-200 glass-focus cursor-pointer ${
                    isActive
                      ? "bg-sky-500/20 border border-sky-400/40 text-sky-300 shadow-[0_0_18px_rgba(56,189,248,0.18)]"
                      : "border border-transparent text-slate-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
                  <span className="truncate max-w-full">
                    {id === "locations" ? "Cities" : id === "map" ? "Map" : label}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
