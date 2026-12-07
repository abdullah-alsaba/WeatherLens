"use client";

import { useId } from "react";
import { Bell, Cloud, Search, X } from "lucide-react";

export default function TopHeader({
  searchQuery = "",
  onSearchChange,
  onSearchSubmit,
  hasNotifications = true,
  onNotificationClick,
  onProfileClick,
}) {
  const searchInputId = useId();

  const handleSubmit = (event) => {
    event.preventDefault();
    if (onSearchSubmit) {
      onSearchSubmit(searchQuery.trim());
    }
  };

  const handleClear = () => {
    if (onSearchChange) {
      onSearchChange("");
    }
  };

  return (
    <header className="flex flex-col gap-3.5">
      {/* Mobile Brand & Quick Actions Row */}
      <div className="flex lg:hidden items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="h-9 w-9 shrink-0 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]">
            <Cloud
              className="h-4 w-4 fill-sky-400/85 text-sky-300"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </div>
          <span className="text-lg font-semibold tracking-tight text-white truncate">
            WeatherLens
          </span>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onNotificationClick}
            aria-label="Notifications"
            className="relative h-10 w-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-slate-200 hover:bg-white/15 transition-colors glass-focus cursor-pointer"
          >
            <Bell className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
            {hasNotifications && (
              <span
                aria-hidden="true"
                className="absolute top-2.5 right-2.5 h-2 w-2 rounded-full bg-sky-400 ring-2 ring-[#0a1834]"
              />
            )}
          </button>

          <button
            type="button"
            onClick={onProfileClick}
            aria-label="User profile AR"
            className="h-10 w-10 rounded-full bg-gradient-to-br from-sky-300 to-blue-500 text-[#071124] font-semibold text-xs flex items-center justify-center shadow-[0_6px_18px_rgba(56,189,248,0.28)] hover:brightness-105 transition-all glass-focus cursor-pointer"
          >
            AR
          </button>
        </div>
      </div>

      {/* Search Bar & Desktop Actions Row */}
      <div className="flex items-center justify-between gap-4">
        <form
          role="search"
          onSubmit={handleSubmit}
          className="w-full lg:max-w-[380px]"
        >
          <label htmlFor={searchInputId} className="sr-only">
            Search for location
          </label>
          <div className="flex items-center gap-2.5 h-11 w-full rounded-full bg-white/[0.07] backdrop-blur-md border border-white/15 px-4 transition-colors focus-within:border-sky-400/55 focus-within:bg-white/10">
            <Search
              className="h-4 w-4 shrink-0 text-slate-400"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <input
              id={searchInputId}
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange?.(e.target.value)}
              placeholder="Search for location"
              autoComplete="off"
              className="w-full min-w-0 bg-transparent text-sm text-white placeholder:text-slate-400 focus:outline-none [&::-webkit-search-cancel-button]:appearance-none"
            />
            {searchQuery.length > 0 && (
              <button
                type="button"
                onClick={handleClear}
                aria-label="Clear search"
                className="h-6 w-6 rounded-full flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
              </button>
            )}
          </div>
        </form>

        {/* Desktop Notifications & Avatar */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onNotificationClick}
            aria-label="Notifications"
            className="relative h-11 w-11 rounded-full bg-white/[0.08] backdrop-blur-md border border-white/15 flex items-center justify-center text-slate-200 hover:bg-white/15 transition-colors glass-focus cursor-pointer"
          >
            <Bell className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
            {hasNotifications && (
              <span
                aria-hidden="true"
                className="absolute top-2.5 right-2.5 h-2 w-2 rounded-full bg-sky-400 ring-2 ring-[#0a1834]"
              />
            )}
          </button>

          <button
            type="button"
            onClick={onProfileClick}
            aria-label="User profile AR"
            className="h-11 w-11 rounded-full bg-gradient-to-br from-sky-300 to-blue-500 text-[#071124] font-semibold text-sm flex items-center justify-center shadow-[0_6px_18px_rgba(56,189,248,0.28)] hover:brightness-105 transition-all glass-focus cursor-pointer"
          >
            AR
          </button>
        </div>
      </div>
    </header>
  );
}
