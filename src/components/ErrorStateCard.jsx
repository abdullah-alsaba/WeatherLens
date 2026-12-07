"use client";

import { AlertTriangle, CloudOff, MapPin, RefreshCw, X } from "lucide-react";

export function ErrorBanner({ message, onRetry, onDismiss }) {
  if (!message) return null;

  return (
    <div
      role="alert"
      className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-rose-500/15 backdrop-blur-md border border-rose-400/35 px-4 py-3 text-sm text-rose-100 shadow-lg"
    >
      <div className="flex items-center gap-2.5 min-w-0">
        <AlertTriangle
          className="h-4 w-4 shrink-0 text-rose-300"
          strokeWidth={1.75}
          aria-hidden="true"
        />
        <span className="truncate sm:whitespace-normal">{message}</span>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex items-center gap-1.5 rounded-full bg-white/15 hover:bg-white/25 border border-white/20 px-3.5 py-1 text-xs font-medium text-white transition-colors glass-focus cursor-pointer"
        >
          <RefreshCw className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
          <span>Try Again</span>
        </button>

        {onDismiss && (
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Dismiss error"
            className="h-7 w-7 rounded-full flex items-center justify-center text-rose-200 hover:text-white hover:bg-white/10 transition-colors glass-focus cursor-pointer"
          >
            <X className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}

export default function ErrorStateCard({
  message = "We couldn't fetch the latest weather forecast.",
  onRetry,
  onResetDefault,
}) {
  return (
    <section
      role="alert"
      aria-labelledby="weather-error-heading"
      className="rounded-3xl glass-card p-6 sm:p-10 flex flex-col items-center justify-center text-center min-h-[360px] gap-4"
    >
      <div className="h-14 w-14 rounded-2xl bg-rose-500/15 border border-rose-400/35 flex items-center justify-center text-rose-300 shadow-[0_0_25px_rgba(244,63,94,0.2)]">
        <CloudOff className="h-7 w-7" strokeWidth={1.75} aria-hidden="true" />
      </div>

      <div className="max-w-md space-y-1.5">
        <h2
          id="weather-error-heading"
          className="text-lg sm:text-xl font-semibold text-white"
        >
          Unable to load weather data
        </h2>
        <p className="text-sm text-slate-300 leading-relaxed">{message}</p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex items-center gap-2 rounded-full bg-sky-500/25 hover:bg-sky-500/35 border border-sky-400/45 px-5 py-2.5 text-sm font-medium text-white shadow-[0_0_20px_rgba(56,189,248,0.2)] transition-all glass-focus cursor-pointer"
        >
          <RefreshCw className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          <span>Try Again</span>
        </button>

        {onResetDefault && (
          <button
            type="button"
            onClick={onResetDefault}
            className="inline-flex items-center gap-2 rounded-full bg-white/[0.08] hover:bg-white/15 border border-white/15 px-5 py-2.5 text-sm font-medium text-slate-200 transition-colors glass-focus cursor-pointer"
          >
            <MapPin className="h-4 w-4 text-sky-400" strokeWidth={1.75} aria-hidden="true" />
            <span>Back to Mumbai</span>
          </button>
        )}
      </div>
    </section>
  );
}
